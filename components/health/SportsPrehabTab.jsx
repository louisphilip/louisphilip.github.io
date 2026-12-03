import { sportsPrehab } from "@/data/healthPlan";
import styles from "./Health.module.scss";

export default function SportsPrehabTab() {
  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "#fff", marginBottom: "6px" }}>
          5-10 Min Pre-Sport Activation Drills
        </h3>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: 0 }}>
          Perform these quick, targeted prehab drills immediately before participating in your favorite sports.
        </p>
      </div>

      <div className={styles.sportsGrid}>
        {sportsPrehab.map((sport) => (
          <div key={sport.id} className={styles.sportsCard}>
            <div className={styles.sportsHeader}>
              <span aria-hidden="true">{sport.emoji}</span>
              <h4>{sport.title}</h4>
            </div>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: "1.5", marginBottom: "16px" }}>
              <strong>Goal:</strong> {sport.goal}
            </p>
            <ul style={{ paddingLeft: "16px", margin: 0, fontSize: "13px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "8px" }}>
              {sport.drills.map((drill) => (
                <li key={drill.name}>
                  • <strong>{drill.name}:</strong> {drill.detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
