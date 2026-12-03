"use client";

import { useState } from "react";
import { FaClock } from "react-icons/fa";
import { nutritionDays, proteinGroups } from "@/data/healthPlan";
import styles from "./Health.module.scss";

export default function NutritionTab({ selectedProteins, onProteinChange }) {
  const [activeNutritionDay, setActiveNutritionDay] = useState(0);
  const currentDay = nutritionDays[activeNutritionDay];

  return (
    <div className={styles.nutritionPanel}>
      <div>
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "#fff", marginBottom: "20px" }}>
          Weekly Structured Eating Routine
        </h3>

        <div className={styles.daySelector}>
          {nutritionDays.map((dayPlan, index) => (
            <button
              type="button"
              key={dayPlan.day}
              className={`${styles.dayBtn} ${activeNutritionDay === index ? styles.active : ""}`}
              onClick={() => setActiveNutritionDay(index)}
            >
              {dayPlan.day}
            </button>
          ))}
        </div>

        <div className={styles.curfewNote}>
          <FaClock aria-hidden="true" />
          <span>
            <strong>Heartburn Curfew Reminder:</strong> No foods or liquids within 3 hours of sleep. Stay fully upright for at least 30 mins after every meal to support digestion.
          </span>
        </div>

        <div className={styles.mealCard}>
          <h4>Structured Meals — {currentDay.day}</h4>

          {currentDay.meals.map((meal, idx) => {
            const hasProteinSwap = Boolean(meal.proteinCategory);

            return (
              <div key={meal.id ?? idx} className={styles.mealRow}>
                <strong>{meal.name}</strong>
                <span>
                  {hasProteinSwap ? (
                    meal.text.split("{$protein}").map((part, pIdx, arr) => (
                      <span key={pIdx}>
                        {part}
                        {pIdx < arr.length - 1 && (
                          <span className={styles.swapContainer}>
                            <select
                              aria-label={`Protein choice for ${currentDay.day} ${meal.name}`}
                              className={styles.proteinSelector}
                              value={selectedProteins[meal.id] || ""}
                              onChange={(e) => onProteinChange(meal.id, e.target.value)}
                            >
                              {proteinGroups[meal.proteinCategory].map((prot) => (
                                <option key={prot} value={prot}>
                                  {prot}
                                </option>
                              ))}
                            </select>
                          </span>
                        )}
                      </span>
                    ))
                  ) : (
                    meal.text
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.guideCard}>
        <h4>Cholesterol &amp; GERD Guidelines</h4>
        <ul>
          <li>
            <strong>Saturated Fats Limit:</strong> No butter, heavy cream, ghee, fatty red meat, or coconut oil. Replace with extra virgin olive oil or avocado oil.
          </li>
          <li>
            <strong>Focus on Soluble Fiber:</strong> Oats, ground flaxseeds, chia seeds, apples, pears, and legumes draw cholesterol out of the blood stream.
          </li>
          <li>
            <strong>Smaller/Spaced Meals:</strong> Eat slowly, do not overfill the stomach (which triggers acid reflux).
          </li>
          <li>
            <strong>Omega-3 Fish:</strong> Eat wild salmon, mackerel, or cod 2-3 times per week to naturally improve LDL/HDL ratios.
          </li>
        </ul>

        <div className={styles.avoidList}>
          <h5>🚫 Reflux Triggers (Omit Completely)</h5>
          <ul style={{ paddingLeft: "18px" }}>
            <li>Excessive caffeine / coffee</li>
            <li>Citrus fruits (oranges, grapefruits, lemons)</li>
            <li>Tomatoes and tomato-based sauces</li>
            <li>Spicy spices and chili peppers</li>
            <li>Heavy garlic and onions (cooked/raw)</li>
            <li>Peppermint and chocolate</li>
            <li>Deep-fried or greasy food</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
