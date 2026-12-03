"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaDumbbell,
  FaRunning,
  FaAppleAlt,
  FaExclamationTriangle,
  FaClipboardList
} from "react-icons/fa";
import {
  DAILY_CHECKLIST_KEY,
  PROTEIN_SELECTION_KEY,
  defaultProteins
} from "@/data/healthPlan";
import { parseStoredRecord } from "@/lib/healthStorage";
import DailyChecklistTab from "./DailyChecklistTab";
import WorkoutSplitTab from "./WorkoutSplitTab";
import NutritionTab from "./NutritionTab";
import SportsPrehabTab from "./SportsPrehabTab";
import styles from "./Health.module.scss";

const STORAGE_EVENT = "lp-health-storage-change";

function subscribeToStorage(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readRawStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch (e) {
    console.error(`Failed to update ${key}`, e);
  }
}

function useStoredRecord(key, fallback) {
  const raw = useSyncExternalStore(
    subscribeToStorage,
    () => readRawStorage(key),
    () => null
  );
  return parseStoredRecord(raw, fallback);
}

const TABS = [
  { id: "daily", label: "Daily Posture & Recovery", icon: FaClipboardList },
  { id: "workout", label: "Weekly Workout Split", icon: FaDumbbell },
  { id: "nutrition", label: "Nutrition & Eating Plan", icon: FaAppleAlt },
  { id: "sports", label: "Sports Prehab & Recovery", icon: FaRunning },
];

export default function HealthDashboard() {
  const [activeTab, setActiveTab] = useState("daily");
  const completedTasks = useStoredRecord(DAILY_CHECKLIST_KEY, {});
  const selectedProteins = useStoredRecord(PROTEIN_SELECTION_KEY, defaultProteins);

  const toggleTask = (id) => {
    writeStorage(DAILY_CHECKLIST_KEY, {
      ...completedTasks,
      [id]: !completedTasks[id],
    });
  };

  const resetDailyChecklist = () => {
    writeStorage(DAILY_CHECKLIST_KEY, null);
  };

  const handleProteinChange = (id, value) => {
    writeStorage(PROTEIN_SELECTION_KEY, {
      ...selectedProteins,
      [id]: value,
    });
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>LP&apos;s Performance &amp; Health Dashboard</h1>
        <p>
          A private, optimized blueprint designed to eliminate lower back pain, stabilize your winged scapula,
          lower cholesterol, and cure heartburn—so you can safely return to Running, Cycling, Padel, and Golf.
        </p>
      </header>

      <div className={styles.safetyBanner}>
        <div className={styles.safetyIcon} aria-hidden="true">
          <FaExclamationTriangle />
        </div>
        <div className={styles.safetyContent}>
          <h4>Active Clinical Constraints &amp; Rules</h4>
          <p>
            • <strong>Spine Hygiene:</strong> Zero lumbar flexion under load (no traditional sit-ups/crunches; no rounding the back during lifts).<br />
            • <strong>Heartburn Rule:</strong> Strict curfew—absolutely no food within 3 hours of sleep. No coffee on an empty stomach.<br />
            • <strong>Cardiovascular Focus:</strong> Keep saturated fats under 7% of daily calories. Focus on soluble fiber &amp; omega-3 fats.
          </p>
        </div>
      </div>

      <nav className={styles.tabs} aria-label="Health dashboard sections">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={`${styles.tabBtn} ${activeTab === id ? styles.active : ""}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon aria-hidden="true" /> {label}
          </button>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "daily" && (
            <DailyChecklistTab
              completedTasks={completedTasks}
              onToggleTask={toggleTask}
              onReset={resetDailyChecklist}
            />
          )}
          {activeTab === "workout" && <WorkoutSplitTab />}
          {activeTab === "nutrition" && (
            <NutritionTab
              selectedProteins={selectedProteins}
              onProteinChange={handleProteinChange}
            />
          )}
          {activeTab === "sports" && <SportsPrehabTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
