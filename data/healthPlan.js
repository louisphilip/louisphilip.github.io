export const DAILY_CHECKLIST_KEY = "lp-health-daily-checklist";
export const PROTEIN_SELECTION_KEY = "lp-health-protein-selections";

export const dailyTaskCategories = [
  {
    key: "spine",
    badge: "McGill Big 3 (3 min)",
    badgeVariant: "default",
    title: "Spinal Stabilization",
    description:
      "Isometric core bracing that locks your lumbar spine in neutral to protect your herniated disc before sport or lifting."
  },
  {
    key: "mobility",
    badge: "Golf, Padel & Skiing (3 min)",
    badgeVariant: "blue",
    title: "Thoracic & Hip Rotation",
    description:
      "Builds clean rotation in your upper back and hips so golf swings and padel volleys never torque your lower back."
  },
  {
    key: "posture",
    badge: "Cycling & Desk Reset (2 min)",
    badgeVariant: "orange",
    title: "Hip Flexor & Posture",
    description:
      "Reverses hunched cycling and desk posture by opening tight hip flexors and stabilizing the shoulder blades."
  }
];

export const dailyTasks = [
  { id: "mcgill-curl", label: "Modified McGill Curl-Up", sub: "2 sets x 5 reps (10s hold, neutral low back)", category: "spine" },
  { id: "mcgill-side", label: "McGill Side Plank", sub: "2 sets x 20-30s per side (knees or feet)", category: "spine" },
  { id: "mcgill-bird", label: "McGill Bird-Dog", sub: "2 sets x 6 reps per side (slow, zero lumbar sway)", category: "spine" },
  { id: "thoracic-open", label: "Thoracic Open-Book Rotations", sub: "8 slow reps per side (golf/padel rotation)", category: "mobility" },
  { id: "hip-9090", label: "90/90 Hip Switches", sub: "8 controlled reps per side (hip rotation & ski prep)", category: "mobility" },
  { id: "hip-flexor", label: "Half-Kneeling Hip Flexor Stretch", sub: "30s hold per side (undoes cycling tightness)", category: "posture" },
  { id: "band-pulls", label: "Band Pull-Aparts & Desk Reset", sub: "2 sets x 15 reps + stand/stretch every hour", category: "posture" }
];

export const workoutSplit = {
  monday: {
    title: "Monday: Lower Body & Ski / Cycle Power",
    focus: "Single-Leg Control, Posterior Chain & Anti-Rotation (35-40 min)",
    exercises: [
      {
        name: "Trap-Bar Deadlift (High Handles) or Dumbbell RDL",
        reps: "3 sets x 8 reps",
        desc: "Hinge strictly from the hips with a flat, braced lumbar spine. Builds cycling and skiing posterior-chain drive safely."
      },
      {
        name: "Bulgarian Split Squat or Reverse Lunge",
        reps: "3 sets x 8 reps per leg",
        desc: "Lower with control (2-3s eccentric). Directly builds skiing downhill control and single-leg cycling power without heavy spinal loading."
      },
      {
        name: "Weighted Glute Bridge or Hip Thrust",
        reps: "3 sets x 10 reps",
        desc: "Full glute lockout with ribs tucked. Takes load off the lower back during all rotational and endurance sports."
      },
      {
        name: "Cable or Band Pallof Press",
        reps: "3 sets x 10 reps per side",
        desc: "Press straight out and resist twisting. Trains the exact anti-rotation stiffness needed for powerful, pain-free golf and padel."
      }
    ]
  },
  wednesday: {
    title: "Wednesday: Upper Body, Posture & Rotational Power",
    focus: "Thoracic Power, Scapular Stability & Shoulder Health (35-40 min)",
    exercises: [
      {
        name: "Incline Dumbbell Press or Push-Ups",
        reps: "3 sets x 8-10 reps",
        desc: "Moderate 30-degree incline with shoulder blades packed into the bench."
      },
      {
        name: "Chest-Supported Dumbbell Row",
        reps: "3 sets x 10 reps",
        desc: "Zero lower-back fatigue while building upper-back strength to counteract cycling and desk posture."
      },
      {
        name: "Half-Kneeling Cable/Band Woodchop",
        reps: "3 sets x 8 reps per side (high-to-low & low-to-high)",
        desc: "Drive rotation from the hips and ribcage while keeping the pelvis and lumbar spine locked."
      },
      {
        name: "Cable Face Pulls or Band Pull-Aparts",
        reps: "3 sets x 12-15 reps",
        desc: "Protects the rotator cuff and stabilizes shoulder blades for padel smashes and golf follow-through."
      }
    ]
  },
  friday: {
    title: "Friday: Athletic Conditioning & Durability",
    focus: "Ski Quads, Grip Strength & Spinal Decompression (35-40 min)",
    exercises: [
      {
        name: "Goblet Squat (3-Second Lower)",
        reps: "3 sets x 10 reps",
        desc: "Upright torso with front-loaded counterweight. Builds deep ski quad endurance and ankle mobility safely."
      },
      {
        name: "Controlled Single-Leg Step-Downs",
        reps: "3 sets x 8 reps per leg",
        desc: "Slow eccentric descent from a low box or step. Bulletproofs knees for skiing and sharp padel cutting."
      },
      {
        name: "Heavy Farmer's Carry or Suitcase Carry",
        reps: "3 sets x 30-40s",
        desc: "Tall posture, braced core, zero leaning. Builds padel/golf grip strength and real-world spinal resilience."
      },
      {
        name: "Dead Hang (Bar)",
        reps: "2-3 sets x 20-30s",
        desc: "Gentle spinal decompression and overhead shoulder mobility to finish the week."
      }
    ]
  }
};

export const proteinGroups = {
  lean: [
    "150g grilled skinless chicken breast",
    "160g sliced roasted turkey breast",
    "180g pan-seared firm tofu",
    "160g baked cod or sea bass fillet",
    "150g canned wild pink salmon"
  ],
  omega3: [
    "150g sheet-pan wild salmon",
    "150g grilled rainbow trout",
    "160g baked sea bass fillet",
    "150g canned wild pink salmon",
    "180g pan-seared firm tofu"
  ],
  dairy_egg: [
    "1 cup plain low-fat Greek yogurt",
    "1 cup low-fat cottage cheese",
    "3 hard-boiled egg whites + 1 whole egg",
    "100g pan-seared tempeh strips"
  ],
  breakfast_egg: [
    "3 egg whites + 1 whole egg scrambled",
    "1 cup plain low-fat Greek yogurt",
    "120g scrambled organic firm tofu",
    "4 hard-boiled egg whites"
  ]
};

export const defaultProteins = {
  d1_snack1: "1 cup plain low-fat Greek yogurt",
  d1_lunch: "150g grilled skinless chicken breast",
  d1_dinner: "150g sheet-pan wild salmon",
  d2_breakfast: "3 egg whites + 1 whole egg scrambled",
  d2_lunch: "160g sliced roasted turkey breast",
  d2_dinner: "150g grilled skinless chicken breast",
  d3_snack1: "1 cup low-fat cottage cheese",
  d3_lunch: "180g pan-seared firm tofu",
  d3_dinner: "160g baked sea bass fillet",
  d7_snack1: "1 cup plain low-fat Greek yogurt",
  d7_lunch: "150g canned wild pink salmon",
  d7_dinner: "150g sheet-pan wild salmon"
};

export const nutritionDays = [
  {
    day: "Days 1 & 4 (Quick Bowls & Sheet-Pan)",
    meals: [
      {
        name: "Breakfast (5 min)",
        text: "Oatmeal bowl: 1/2 cup rolled oats in almond milk with 1 tbsp ground flax/chia, sliced banana or blueberries, and a dash of cinnamon (top-tier for lowering LDL and soothing reflux)."
      },
      {
        name: "AM Snack",
        text: "{$protein} with 1 tbsp chia seeds or a handful of berries.",
        proteinCategory: "dairy_egg",
        id: "d1_snack1"
      },
      {
        name: "Lunch (10 min)",
        text: "Mediterranean grain bowl: {$protein} over pre-cooked quinoa or brown rice with cucumber, roasted zucchini, 1/4 avocado, olive oil, and mild herbs (skip heavy vinegar/citrus).",
        proteinCategory: "lean",
        id: "d1_lunch"
      },
      {
        name: "PM Snack",
        text: "1 sliced apple with 1 tbsp almond butter (soluble pectin fiber)."
      },
      {
        name: "Dinner (15 min)",
        text: "Sheet-pan dinner: {$protein} roasted with sweet potato cubes and broccoli/asparagus tossed in extra virgin olive oil and mild herbs.",
        proteinCategory: "omega3",
        id: "d1_dinner"
      }
    ]
  },
  {
    day: "Days 2 & 5 (Wraps & Ginger Stir-Fry)",
    meals: [
      {
        name: "Breakfast (10 min)",
        text: "{$protein} with fresh spinach in a touch of olive oil, served on 1 slice whole-grain sourdough with 1/4 sliced avocado.",
        proteinCategory: "breakfast_egg",
        id: "d2_breakfast"
      },
      {
        name: "AM Snack",
        text: "Small handful of raw walnuts or almonds (10-12) and a banana or pear."
      },
      {
        name: "Lunch (5 min)",
        text: "Turkey & avocado wrap: {$protein} in a high-fiber whole-wheat tortilla with cucumber, crisp lettuce, avocado, and light hummus (reflux-safe).",
        proteinCategory: "lean",
        id: "d2_lunch"
      },
      {
        name: "PM Snack",
        text: "Crunchy baby carrots with hummus or air-popped popcorn."
      },
      {
        name: "Dinner (15 min)",
        text: "Ginger stir-fry: {$protein} with fresh ginger, low-sodium tamari, bok choy, snap peas, and carrots over brown rice (ginger soothes heartburn; skip chili and heavy oils).",
        proteinCategory: "lean",
        id: "d2_dinner"
      }
    ]
  },
  {
    day: "Days 3 & 6 (Overnight Oats & Mild Soup)",
    meals: [
      {
        name: "Breakfast (2 min)",
        text: "Overnight oats: rolled oats, 1 tbsp chia seeds, almond milk, half a mashed banana, and cinnamon prepped the night before."
      },
      {
        name: "AM Snack",
        text: "{$protein} with fresh strawberries or melon.",
        proteinCategory: "dairy_egg",
        id: "d3_snack1"
      },
      {
        name: "Lunch (10 min)",
        text: "Mild lentil or white-bean soup (heartburn-safe herbs, no tomato/garlic/onion overload) with whole-grain sourdough and {$protein}.",
        proteinCategory: "lean",
        id: "d3_lunch"
      },
      {
        name: "PM Snack",
        text: "Apple slices or banana with a small handful of walnuts."
      },
      {
        name: "Dinner (15 min)",
        text: "{$protein} with baked sweet potato (olive oil, no butter/cream) and steamed green beans.",
        proteinCategory: "omega3",
        id: "d3_dinner"
      }
    ]
  },
  {
    day: "Day 7 (Simple Recovery & Flex)",
    meals: [
      {
        name: "Breakfast (5 min)",
        text: "Warm oatmeal topped with 1 tbsp walnuts, 1 tbsp ground flaxseeds, and blueberries."
      },
      {
        name: "AM Snack",
        text: "{$protein} with fresh raspberries or banana.",
        proteinCategory: "dairy_egg",
        id: "d7_snack1"
      },
      {
        name: "Lunch (10 min)",
        text: "Warm quinoa salad with {$protein}, baby spinach, cucumber, pumpkin seeds, and extra virgin olive oil.",
        proteinCategory: "omega3",
        id: "d7_lunch"
      },
      {
        name: "PM Snack",
        text: "1 sliced apple with 1 tbsp raw almond butter."
      },
      {
        name: "Dinner (15 min)",
        text: "{$protein} over whole-wheat pasta and sautéed zucchini ribbons tossed in extra virgin olive oil and fresh parsley (no tomato or cream sauce).",
        proteinCategory: "omega3",
        id: "d7_dinner"
      }
    ]
  }
];

export const sportsPrehab = [
  {
    id: "golf",
    emoji: "🏌️",
    title: "Golf Prehab",
    goal: "Unlock clean hip and upper-back rotation so your swing generates power without twisting your lumbar spine.",
    drills: [
      { name: "Half-Kneeling Thoracic Rotations", detail: "8-10 reps per side (hips locked forward)." },
      { name: "Band Pallof Press", detail: "10 presses per side (anti-rotation core brace)." },
      { name: "90/90 Hip Switches", detail: "8 controlled switches per side." }
    ]
  },
  {
    id: "padel",
    emoji: "🎾",
    title: "Padel Prehab",
    goal: "Stabilize shoulders for overhead smashes and fire lateral glutes for sharp side-to-side court cuts.",
    drills: [
      { name: "Band Pull-Aparts / External Rotations", detail: "15 slow reps (rotator cuff & scapular prep)." },
      { name: "Lateral Band Walks", detail: "12 steps left/right (lateral hip stability)." },
      { name: "Half-Kneeling Band Woodchop", detail: "8 smooth reps per side (controlled torso turn)." }
    ]
  },
  {
    id: "cycling",
    emoji: "🚴",
    title: "Cycling Prehab",
    goal: "Counteract hours of flexed bike posture by opening tight hip flexors, chest, and mid-back.",
    drills: [
      { name: "Half-Kneeling Hip Flexor Stretch", detail: "45-60s hold per side (glute gently squeezed)." },
      { name: "Thoracic Open-Book Rotations", detail: "8 slow reps per side." },
      { name: "Glute Bridges", detail: "12 controlled reps to wake up glutes after riding." }
    ]
  },
  {
    id: "skiing",
    emoji: "⛷️",
    title: "Skiing Prehab",
    goal: "Build eccentric single-leg quad/glute control and ankle mobility to absorb bumps and protect knees and low back.",
    drills: [
      { name: "Slow-Eccentric Reverse Lunges", detail: "8 reps per leg (3s lower, tall braced torso)." },
      { name: "Single-Leg Step-Downs", detail: "8 controlled reps per leg (knee tracking over toes)." },
      { name: "Ankle Knee-to-Wall Mobilizations", detail: "10 slow rocks per side (boot flex mobility)." }
    ]
  }
];
