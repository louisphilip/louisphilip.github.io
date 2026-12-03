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
          A concise, sustainable blueprint to protect your lower back, lower LDL cholesterol,
          and keep heartburn away—built to keep you strong and flexible for Golf, Padel, Cycling, and Skiing.
        </p>
      </header>

      <div className={styles.safetyBanner}>
        <div className={styles.safetyIcon} aria-hidden="true">
          <FaExclamationTriangle />
        </div>
        <div className={styles.safetyContent}>
          <h4>Active Clinical Constraints &amp; Rules</h4>
          <p>
            • <strong>Spine Hygiene:</strong> Neutral lumbar spine under load—rotate from hips and thoracic spine, skip heavy back squats, crunches, and weighted twists.<br />
            • <strong>Heartburn Rule:</strong> Moderate portions, no food within 2.5–3 hours of bed, and limit heavy fats, tomato sauces, citrus, fried food, mint, and spice.<br />
            • <strong>Cholesterol Focus:</strong> Hit 10g+ soluble fiber daily (oats, flax/chia, beans, apples) and swap saturated fats for olive oil, walnuts, avocado, and salmon.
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
