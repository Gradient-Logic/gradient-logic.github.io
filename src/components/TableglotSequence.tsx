import { useCallback, useEffect, useRef, useState } from "react";
import { useWebGLOptional } from "@/webgl/WebGLContext";
import { ViewSlot } from "@/webgl/ViewSlot";

const DEMO_URL = "https://cafe.example.com";

const CHAT = [
  { lang: "el", q: "Τι ώρα ανοίγετε σήμερα;", a: "Ανοίγουμε 09:00-22:00." },
  {
    lang: "en",
    q: "Do you have oat milk?",
    a: "Yes, oat milk is available.",
  },
] as const;

/** Time for one step of the picture. */
const STEP_MS = 2400;

type Step = { label: string; desc: string };

type TableglotSequenceProps = {
  title: string;
  hint: string;
  steps: readonly Step[];
};

/**
 * How Tableglot works: four steps next to a picture of them.
 *
 * The picture plays once by itself when it is on screen, and a click on a step
 * plays that step. Nothing depends on scrolling. Without 3D (no WebGL or
 * reduced motion) the steps are plain text and the picture shows the chat.
 */
export function TableglotSequence({ title, hint, steps }: TableglotSequenceProps) {
  const webgl = useWebGLOptional();
  const progressRef = webgl?.tableglotProgress;
  const animated = webgl?.enabled ?? false;
  const canvasReady = webgl?.ready ?? false;

  const stageRef = useRef<HTMLDivElement>(null);
  const urlRef = useRef<HTMLParagraphElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  /** Playback position and where it stops, both 0-1 over the four steps. */
  const play = useRef({ at: 0, until: 1 });
  const [active, setActive] = useState(0);

  const show = useCallback(
    (p: number) => {
      if (progressRef) progressRef.current = p;
      const idx = Math.min(3, Math.floor(p * 4));
      setActive(idx);
      railRef.current?.style.setProperty(
        "--step-progress",
        String(Math.min(1, p * 4 - idx))
      );

      if (urlRef.current) {
        const t = Math.min(1, p / 0.2);
        const n = Math.floor(t * DEMO_URL.length);
        urlRef.current.textContent =
          DEMO_URL.slice(0, n) + (t > 0 && t < 1 ? "▍" : "");
        urlRef.current.dataset.visible = p < 0.35 && p > 0.02 ? "1" : "0";
      }

      if (chatRef.current) {
        const t = Math.min(1, Math.max(0, (p - 0.75) / 0.25));
        chatRef.current.dataset.visible = t > 0.05 ? "1" : "0";
        const bubbles =
          chatRef.current.querySelectorAll<HTMLElement>("[data-bubble]");
        bubbles.forEach((el, i) => {
          el.dataset.show = t >= (i + 1) / (bubbles.length + 0.5) ? "1" : "0";
        });
      }
    },
    [progressRef]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!animated) {
      show(1);
      return;
    }
    show(play.current.at);
    if (!canvasReady) return;

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const s = play.current;
      // A slow frame or a hidden tab must not skip a step.
      const dt = Math.min(now - last, 100);
      last = now;
      if (s.at < s.until) {
        s.at = Math.min(s.until, s.at + dt / (STEP_MS * 4));
        show(s.at);
      }
      frame = requestAnimationFrame(tick);
    };

    // Runs only while most of the picture is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry?.isIntersecting) return;
        last = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(stage);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animated, canvasReady, show]);

  const playStep = (i: number) => {
    // Stops just before the next step starts.
    play.current = { at: i / 4, until: i === 3 ? 1 : (i + 1) / 4 - 0.001 };
    show(play.current.at);
    stageRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  return (
    <div className="sm-sequence">
      <div className="sm-sequence__head">
        <h3 className="sm-rail__title">{title}</h3>
        {animated ? <p className="sm-rail__hint">{hint}</p> : null}
      </div>

      <div className="sm-sequence__body">
        <div className="sm-stage" ref={stageRef}>
          <ViewSlot id="tableglot" className="sm-view" />
          <div className="sm-overlay" aria-hidden="true">
            <p className="sm-url mono" ref={urlRef} data-visible="0" />
            <p className="sm-active-step mono">
              0{active + 1} · {steps[active]?.label}
            </p>
            <div className="sm-chat" ref={chatRef} data-visible="0">
              {CHAT.map((c, i) => (
                <div key={c.q} className="sm-chat__pair">
                  <div
                    className="sm-bubble sm-bubble--q"
                    data-bubble
                    data-show="0"
                    data-i={i}
                  >
                    <span className="mono">{c.lang.toUpperCase()}</span> {c.q}
                  </div>
                  <div
                    className="sm-bubble sm-bubble--a"
                    data-bubble
                    data-show="0"
                    data-i={i}
                  >
                    {c.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ol className="sm-rail__steps" ref={railRef}>
          {steps.map((s, i) => {
            const content = (
              <>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <strong>{s.label}</strong>
                  <span className="sm-rail__desc">{s.desc}</span>
                </span>
              </>
            );
            return (
              <li key={s.label}>
                {animated ? (
                  <button
                    type="button"
                    className="sm-rail__step"
                    aria-current={active === i ? "step" : undefined}
                    onClick={() => playStep(i)}
                  >
                    {content}
                  </button>
                ) : (
                  <div className="sm-rail__step">{content}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
