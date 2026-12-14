import {
  useEffect,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { ProgressRail } from "@/components/ProgressRail";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSectionReveals } from "@/hooks/useSectionReveals";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { whenInteractive } from "@/motion/whenInteractive";
import { detectWebGL } from "@/webgl/detectWebGL";
import { WebGLProvider } from "@/webgl/WebGLContext";

/** Boots Lenis, reveals, progress rail and lazy shared WebGL. */
export function MotionRoot({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  useSmoothScroll(reducedMotion);
  useSectionReveals(reducedMotion);

  const [webgl, setWebgl] = useState(false);
  const [Canvas3d, setCanvas3d] = useState<ComponentType | null>(null);

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  useEffect(() => {
    if (reducedMotion || !webgl) return;
    let cancelled = false;

    // Gate Three behind first interaction (same gate as GSAP) so LCP/TBT stay clean.
    whenInteractive(12000)
      .then(() => import("@/scenes/SharedCanvas"))
      .then((scene) => {
        if (!cancelled) setCanvas3d(() => scene.default);
      })
      .catch(() => {
        // The file did not load (weak connection, or a new version went live
        // while the page was open): show the page without 3D.
        if (!cancelled) setWebgl(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reducedMotion, webgl]);

  const enabled = webgl && !reducedMotion;

  return (
    <WebGLProvider enabled={enabled}>
      <ProgressRail reducedMotion={reducedMotion} />
      {children}
      {enabled && Canvas3d ? <Canvas3d /> : null}
    </WebGLProvider>
  );
}
