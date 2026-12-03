"use client";

import { useState } from "react";
import { FaInfoCircle } from "react-icons/fa";
import { workoutSplit } from "@/data/healthPlan";
import styles from "./Health.module.scss";

export default function WorkoutSplitTab() {
  const [activeWorkoutDay, setActiveWorkoutDay] = useState("monday");
  const currentWorkout = workoutSplit[activeWorkoutDay];

  return (
    <div>
      <div className={styles.splitHeader}>
        <div>
          <h3 style={{ marginBottom: "6px" }}>3-Day Sustainable Strength Split (35–40 min)</h3>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: 0 }}>
            Neutral-spine strength for Golf, Padel, Cycling, and Skiing—leave 1–2 reps in reserve and drop to 2 sets on heavy sport days.
          </p>
        </div>
      </div>

      <div className={styles.daySelector}>
        {Object.keys(workoutSplit).map((day) => (
          <button
            type="button"
            key={day}
            className={`${styles.dayBtn} ${activeWorkoutDay === day ? styles.active : ""}`}
            onClick={() => setActiveWorkoutDay(day)}
          >
            {day.charAt(0).toUpperCase() + day.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.card} style={{ width: "100%", padding: "30px" }}>
        <span className={styles.badge}>Focus: {currentWorkout.focus}</span>
        <h4 style={{ fontSize: "22px", fontFamily: "var(--font-heading)", color: "#fff", marginBottom: "20px" }}>
          {currentWorkout.title}
        </h4>

        <div className={styles.exerciseList}>
          {currentWorkout.exercises.map((ex, idx) => (
            <div key={idx} className={styles.exerciseItem}>
              <h5>
                {ex.name}
                <span>{ex.reps}</span>
              </h5>
              <p>{ex.desc}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "24px",
            background: "rgba(0, 171, 108, 0.05)",
            border: "1px dashed rgba(0, 171, 108, 0.2)",
            padding: "16px",
            borderRadius: "8px",
            display: "flex",
            gap: "12px",
            alignItems: "flex-start"
          }}
        >
          <FaInfoCircle style={{ color: "var(--primary-color)", fontSize: "18px", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
          <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.4" }}>
            <strong>Execution Guidance:</strong> Keep your lumbar spine neutral on every lift, drive rotation from your hips and thoracic spine, and aim for 2–3 sport or Zone 2 cycling sessions per week alongside this 3-day split.
          </p>
        </div>
      </div>
    </div>
  );
}
