"use client";

import { motion } from "framer-motion";
import { dailyTaskCategories, dailyTasks } from "@/data/healthPlan";
import { calculateProgressPercent, countCompletedTasks } from "@/lib/healthStorage";
import styles from "./Health.module.scss";

const BADGE_CLASSES = {
  default: styles.badge,
  blue: `${styles.badge} ${styles.blue}`,
  orange: `${styles.badge} ${styles.orange}`,
};

export default function DailyChecklistTab({ completedTasks, onToggleTask, onReset }) {
  const completedCount = countCompletedTasks(completedTasks, dailyTasks);
  const progressPercent = calculateProgressPercent(completedCount, dailyTasks.length);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "#fff" }}>
          Daily Programmer Posture Checklist
        </h3>
        {completedCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            style={{
              background: "rgba(255, 0, 0, 0.1)",
              border: "1px solid rgba(255, 0, 0, 0.3)",
              color: "#ff6b6b",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "12px",
              cursor: "pointer"
            }}
          >
            Reset Progress
          </button>
        )}
      </div>

      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: "8px", padding: "16px", marginBottom: "30px", border: "1px solid var(--border-color)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px", color: "var(--text-secondary)" }}>
          <span>Daily Routine Progress</span>
          <span>{completedCount} / {dailyTasks.length} Completed ({progressPercent}%)</span>
        </div>
        <div style={{ height: "10px", background: "rgba(0,0,0,0.2)", borderRadius: "5px", overflow: "hidden" }}>
          <motion.div
            style={{ height: "100%", background: "var(--primary-color)", width: `${progressPercent}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className={styles.cardGrid}>
        {dailyTaskCategories.map((category) => (
          <div key={category.key} className={styles.card}>
            <span className={BADGE_CLASSES[category.badgeVariant]}>{category.badge}</span>
            <h4 className={styles.cardTitle}>{category.title}</h4>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px", lineHeight: "1.5" }}>
              {category.description}
            </p>
            <div className={styles.checklist}>
              {dailyTasks
                .filter((task) => task.category === category.key)
                .map((task) => (
                  <label key={task.id} className={styles.checkItem}>
                    <input
                      type="checkbox"
                      checked={Boolean(completedTasks[task.id])}
                      onChange={() => onToggleTask(task.id)}
                    />
                    <span className={`${styles.checkText} ${completedTasks[task.id] ? styles.completed : ""}`}>
                      {task.label}
                      <small>{task.sub}</small>
                    </span>
                  </label>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
