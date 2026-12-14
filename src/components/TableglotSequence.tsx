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

/** Time for each step of the picture. Steps 3 and 4 need the most reading. */
const STEP_MS = [2400, 2400, 4000, 4200, 3000];

type Step = { label: string; desc: string };

type Report = {
  title: string;
  example: string;
  topics: readonly { label: string; percent: number }[];
  busyLabel: string;
  busyValue: string;
  missingLabel: string;
  missingValue: string;
  missingExample: string;
};

type TableglotSequenceProps = {
  title: string;
  hint: string;
  draftLabel: string;
  publishedLabel: string;
  steps: readonly Step[];
  report: Report;
};

/**
 * How Tableglot works: five steps next to a picture of them.
 *
 * The picture plays once by itself when it is on screen, and a click on a step
 * plays that step. Nothing depends on scrolling. Without 3D (no WebGL or
 * reduced motion) the steps are plain text and the picture shows the report.
 */
export function TableglotSequence({
  title,
  hint,
  draftLabel,
  publishedLabel,
  steps,
  report,
}: TableglotSequenceProps) {
  const webgl = useWebGLOptional();
  const progressRef = webgl?.tableglotProgress;
  const animated = webgl?.enabled ?? false;
  const canvasReady = webgl?.ready ?? false;

  const stageRef = useRef<HTMLDivElement>(null);
  const urlRef = useRef<HTMLParagraphElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const end = steps.length;
  /** Playback position and where it stops, in steps: 2.5 is half of step 3. */
  const play = useRef({ at: 0, until: end });
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<"draft" | "published" | null>(null);
  const [reportOpen, setReportOpen] = useState(false);

  const show = useCallback(
    (p: number) => {
      if (progressRef) progressRef.current = p;
      const idx = Math.min(end - 1, Math.floor(p));
      setActive(idx);
      // The draft is ready late in step 2 and is published after the last tick.
      setStatus(
        p < 1.8 || p >= 3 ? null : p < 2.7 ? "draft" : "published"
      );
      setReportOpen(p >= 4);
      railRef.current?.style.setProperty(
        "--step-progress",
        String(Math.min(1, p - idx))
      );

      if (urlRef.current) {
        const t = Math.min(1, p / 0.8);
        const n = Math.floor(t * DEMO_URL.length);
        urlRef.current.textContent =
          DEMO_URL.slice(0, n) + (t > 0 && t < 1 ? "▍" : "");
        urlRef.current.dataset.visible = p < 1.4 && p > 0.08 ? "1" : "0";
      }

      if (chatRef.current) {
        const t = p - 3;
        chatRef.current.dataset.visible = t > 0.05 && t < 1 ? "1" : "0";
        const bubbles =
          chatRef.current.querySelectorAll<HTMLElement>("[data-bubble]");
        bubbles.forEach((el, i) => {
          // The last third of the step is time to read.
          el.dataset.show = t >= (0.65 * (i + 1)) / bubbles.length ? "1" : "0";
        });
      }
    },
    [progressRef, end]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!animated) {
      show(end);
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
        const stepMs = STEP_MS[Math.floor(s.at)] ?? 3000;
        s.at = Math.min(s.until, s.at + dt / stepMs);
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
  }, [animated, canvasReady, show, end]);

  const playStep = (i: number) => {
    // Stops just before the next step starts.
    play.current = { at: i, until: i === end - 1 ? end : i + 0.996 };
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
            {status ? (
              <p className="sm-status" data-status={status}>
                {status === "draft" ? draftLabel : `✓ ${publishedLabel}`}
              </p>
            ) : null}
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
            <div className="sm-report" data-visible={reportOpen ? "1" : "0"}>
              <div className="sm-report__head">
                <strong>{report.title}</strong>
                <span>{report.example}</span>
              </div>
              <ul className="sm-report__topics">
                {report.topics.map((topic) => (
                  <li key={topic.label}>
                    <span>{topic.label}</span>
                    <span className="sm-report__track">
                      <span
                        className="sm-report__bar"
                        style={{
                          // The longest bar fills the track.
                          width: `${(100 * topic.percent) / report.topics[0].percent}%`,
                        }}
                      />
                    </span>
                    <span className="sm-report__value">{topic.percent}%</span>
                  </li>
                ))}
              </ul>
              <p className="sm-report__note">
                <span>{report.busyLabel}</span>
                <strong>{report.busyValue}</strong>
              </p>
              <p className="sm-report__note sm-report__note--missing">
                <span>{report.missingLabel}</span>
                <strong>{report.missingValue}</strong>
                <em>{report.missingExample}</em>
              </p>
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
