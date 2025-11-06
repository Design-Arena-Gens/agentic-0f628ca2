/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useMemo, useState } from "react";

type Scene = {
  id: string;
  duration: number;
  heading: string;
  quote: string;
  wifeLine?: string;
  backgroundClass: string;
  descriptor: string;
};

const scenes: Scene[] = [
  {
    id: "porch-intro",
    duration: 5000,
    heading: "Porch Reflections",
    quote: "Going with wife on vacation... is just a change of location.",
    backgroundClass: "bg-porch",
    descriptor: "The old man's gaze is steady, bemused by the thought."
  },
  {
    id: "beach",
    duration: 4500,
    heading: "Beach Day",
    quote: "I packed three kinds of sunscreen, don't ruin the schedule.",
    wifeLine: "Did you double-knot those sandals? We're late already!",
    backgroundClass: "bg-beach",
    descriptor: "A postcard-perfect shore, yet he's on task detail duty."
  },
  {
    id: "mountain",
    duration: 4500,
    heading: "Mountain Chalet",
    quote: "Hold the camera higher. No, tilt left. No, my other left!",
    wifeLine:
      "If you wander off the trail again, I'm drafting an itinerary for you.",
    backgroundClass: "bg-mountain",
    descriptor: "Majestic peaks, zero personal freedom."
  },
  {
    id: "city",
    duration: 4500,
    heading: "City Escape",
    quote: "Walk faster. The tour starts in three minutes.",
    wifeLine:
      "Did you reserve the restaurant—no, the other restaurant I mentioned.",
    backgroundClass: "bg-city",
    descriptor: "The skyline dazzles, but he's chasing reservations."
  },
  {
    id: "porch-outro",
    duration: 6000,
    heading: "Home Sweet Home",
    quote: "Home sweet home.",
    backgroundClass: "bg-porch-night",
    descriptor: "Back to the rocking chair, peace reclaimed."
  }
];

const totalDuration = scenes.reduce((sum, scene) => sum + scene.duration, 0);

export default function Page() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let accumulated = 0;

    scenes.forEach((scene, index) => {
      if (index === 0) return;
      accumulated += scenes[index - 1].duration;
      const timer = setTimeout(() => {
        if (!isCancelled) {
          setSceneIndex(index);
        }
      }, accumulated);
      timers.push(timer);
    });

    const start = performance.now();
    let animationFrame: number;

    const tick = () => {
      const now = performance.now();
      const nextElapsed = Math.min(now - start, totalDuration);
      setElapsed(nextElapsed);
      if (nextElapsed < totalDuration) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);

    return () => {
      isCancelled = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const progressPercent = useMemo(() => {
    return Math.min(100, (elapsed / totalDuration) * 100);
  }, [elapsed]);

  const activeScene = scenes[sceneIndex] ?? scenes[0];

  return (
    <main className="page">
      <div className="frame">
        <div className="viewport">
          {scenes.map((scene, index) => (
            <article
              key={scene.id}
              className={[
                "scene",
                scene.backgroundClass,
                index === sceneIndex ? "scene--active" : "scene--inactive"
              ].join(" ")}
            >
              <div className="scene__overlay">
                <header className="scene__header">
                  <span className="badge">{scene.heading}</span>
                </header>
                <p className="scene__descriptor">{scene.descriptor}</p>
                <blockquote className="scene__quote">“{scene.quote}”</blockquote>
                {scene.wifeLine ? (
                  <aside className="wife-callout">
                    <span className="wife-callout__label">Her:</span>
                    <span className="wife-callout__line">{scene.wifeLine}</span>
                  </aside>
                ) : null}
              </div>
              <div className="scene__characters">
                <div className="old-man">
                  <div className="old-man__hat" />
                  <div className="old-man__face">
                    <div className="old-man__brow" />
                    <div className="old-man__eyes">
                      <span className="old-man__eye" />
                      <span className="old-man__eye" />
                    </div>
                    <div className="old-man__mustache" />
                    <div className="old-man__smirk" />
                  </div>
                  <div className="old-man__body">
                    <div className="old-man__arms" />
                    <div className="old-man__torso" />
                    <div className="old-man__rocker" />
                  </div>
                </div>
                {scene.wifeLine ? (
                  <div className="wife-silhouette">
                    <div className="wife-silhouette__hair" />
                    <div className="wife-silhouette__body" />
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <footer className="timeline">
          <div className="timeline__track">
            <div
              className="timeline__progress"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="timeline__labels">
            {scenes.map((scene, index) => (
              <div
                key={scene.id}
                className={[
                  "timeline__marker",
                  index === sceneIndex ? "timeline__marker--active" : undefined
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  left: `${
                    (scenes
                      .slice(0, index)
                      .reduce((sum, current) => sum + current.duration, 0) /
                      totalDuration) *
                    100
                  }%`
                }}
              >
                <span className="timeline__marker-label">{scene.heading}</span>
              </div>
            ))}
          </div>
        </footer>
      </div>
      <div className="background-ambience">
        <div className="background-ambience__glow" />
        <div className="background-ambience__grain" />
      </div>
      <section className="script">
        <h2>Script</h2>
        <ol>
          {scenes.map((scene) => (
            <li key={scene.id}>
              <strong>{scene.heading}:</strong> {scene.descriptor}{" "}
              <em>{scene.quote}</em>
              {scene.wifeLine ? (
                <>
                  {" "}
                  <span className="script__wife">Her:</span>{" "}
                  <q>{scene.wifeLine}</q>
                </>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
      <section className="production-notes">
        <h2>Production Notes</h2>
        <ul>
          <li>
            Camera begins on the porch with a slow push-in as the opening line is
            delivered.
          </li>
          <li>
            Each montage cut uses a swift cross-dissolve and a gentle parallax to
            keep the pacing lively while underscoring his exhaustion.
          </li>
          <li>
            Sound design contrasts ambient vacation noise with an undercurrent of
            comedic percussion.
          </li>
          <li>
            Final shot mirrors the opener, but the lighting shifts warmer to sell
            the relief of being home.
          </li>
        </ul>
      </section>
    </main>
  );
}
