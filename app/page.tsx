"use client";

import { useMemo, useState } from "react";

type Mood = "happy" | "curious" | "sleepy" | "excited";

const moodConfig: Record<Mood, { label: string; message: string; accent: string }> = {
  happy: {
    label: "Happy",
    message: "Hello! I am ready to play and explore with you.",
    accent: "#7cf7c2"
  },
  curious: {
    label: "Curious",
    message: "I am scanning the room and learning about your choices.",
    accent: "#7cc7ff"
  },
  sleepy: {
    label: "Sleepy",
    message: "I could use a recharge, but I am still here for a chat.",
    accent: "#ffd27c"
  },
  excited: {
    label: "Excited",
    message: "Amazing! Let us try something new together.",
    accent: "#ff8bd4"
  }
};

export default function HomePage() {
  const [mood, setMood] = useState<Mood>("happy");
  const [power, setPower] = useState(84);
  const [friendliness, setFriendliness] = useState(72);
  const [wave, setWave] = useState(false);
  const [lights, setLights] = useState(true);

  const status = useMemo(() => moodConfig[mood], [mood]);

  const interact = (nextMood: Mood) => {
    setMood(nextMood);
    setWave(true);
    setPower((value) => Math.max(10, value - 4));
    setFriendliness((value) => Math.min(100, value + 6));
    window.setTimeout(() => setWave(false), 900);
  };

  return (
    <main className="shell">
      <section className="hero panel">
        <div className="hero-copy">
          <div className="badge">Robot Avatar Playground</div>
          <h1>Meet R0-B1, your interactive robot avatar</h1>
          <p className="lede">
            Play, chat, and switch moods to see the robot respond in real time.
            This little companion is designed to feel alive, friendly, and fun.
          </p>

          <div className="status-row" aria-label="Robot status">
            <div className="status-card">
              <span>Current mood</span>
              <strong style={{ color: status.accent }}>{status.label}</strong>
            </div>
            <div className="status-card">
              <span>Power</span>
              <strong>{power}%</strong>
            </div>
            <div className="status-card">
              <span>Friendliness</span>
              <strong>{friendliness}%</strong>
            </div>
          </div>

          <p className="robot-message" style={{ borderColor: status.accent }}>
            {status.message}
          </p>

          <div className="controls" aria-label="Robot controls">
            <button type="button" onClick={() => interact("happy")}>
              Cheer up
            </button>
            <button type="button" onClick={() => interact("curious")}>
              Make curious
            </button>
            <button type="button" onClick={() => interact("sleepy")}>
              Calm down
            </button>
            <button type="button" onClick={() => interact("excited")}>
              Spark joy
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() => setLights((value) => !value)}
            >
              {lights ? "Dim lights" : "Brighten lights"}
            </button>
          </div>
        </div>

        <div className={`robot-stage ${lights ? "lights-on" : "lights-off"}`}>
          <div className={`robot ${wave ? "wave" : ""}`} aria-label="Robot avatar" role="img">
            <div className="antenna antenna-left" />
            <div className="antenna antenna-right" />
            <div className="head">
              <div className="eye eye-left" />
              <div className="eye eye-right" />
              <div className="visor" />
              <div className="mouth" />
            </div>
            <div className="body">
              <div className="chest-light" />
              <div className="arm arm-left" />
              <div className="arm arm-right" />
              <div className="core" />
            </div>
            <div className="legs">
              <div className="leg" />
              <div className="leg" />
            </div>
          </div>
        </div>
      </section>

      <section className="panel features">
        <h2>What you can do</h2>
        <div className="feature-grid">
          <article>
            <h3>Interact</h3>
            <p>Use the buttons to change the robot&apos;s mood and watch it react instantly.</p>
          </article>
          <article>
            <h3>Play</h3>
            <p>Toggle the lights and create a more playful or relaxed atmosphere.</p>
          </article>
          <article>
            <h3>Explore</h3>
            <p>Imagine adding voice, chat, animations, and custom accessories next.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
