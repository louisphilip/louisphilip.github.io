export const DAILY_CHECKLIST_KEY = "lp-health-daily-checklist";
export const PROTEIN_SELECTION_KEY = "lp-health-protein-selections";

export const dailyTaskCategories = [
  {
    key: "spine",
    badge: "McGill Big 3 (Spine)",
    badgeVariant: "default",
    title: "Spinal Stabilization",
    description:
      "Perform these exercises as isometric holds. Bracing your core protects your herniated disc by locking the spine in neutral."
  },
  {
    key: "scapula",
    badge: "Serratus & Lower Traps",
    badgeVariant: "blue",
    title: "Winged Scapula Fix",
    description:
      "Strengthens the serratus anterior to pull the shoulder blades flat against your rib cage, reducing the winging effect."
  },
  {
    key: "posture",
    badge: "Programmer Recovery",
    badgeVariant: "orange",
    title: "Chest Opening & Breaks",
    description:
      "Counteracts the hunched desk posture. Elongates the tight pectoralis minor and opens up restricted thoracic extension."
  }
];

export const dailyTasks = [
  { id: "mcgill-curl", label: "McGill Curl-up", sub: "3 sets of 8-10 reps (hold for 10s)", category: "spine" },
  { id: "mcgill-side", label: "McGill Side Plank", sub: "3 sets of 8-10 reps (hold for 10s per side)", category: "spine" },
  { id: "mcgill-bird", label: "McGill Bird-Dog", sub: "3 sets of 8-10 reps (hold for 10s per side)", category: "spine" },
  { id: "serratus-plus", label: "Serratus Push-Up Plus", sub: "3 sets of 12 reps (spread shoulder blades)", category: "scapula" },
  { id: "ytwl-raises", label: "Prone YTWL Raises", sub: "3 sets of 10 reps per letter (no shrugging)", category: "scapula" },
  { id: "band-pulls", label: "Band Pull-Aparts", sub: "3 sets of 15-20 reps (chest open)", category: "posture" },
  { id: "foam-roller", label: "Foam Roller Thoracic Extension", sub: "2 mins rolling (keep lumbar static)", category: "posture" },
  { id: "pec-stretch", label: "Standing Pec Minor Stretch", sub: "3 sets of 45s holds (reverses desk-hunch)", category: "posture" },
  { id: "desk-breaks", label: "Programmer Micro-breaks", sub: "Stand up, squeeze glutes, and stretch chest every 50 mins", category: "posture" }
];

export const workoutSplit = {
  monday: {
    title: "Monday: Gym A (Posterior Chain & Upper Pull)",
    focus: "Glutes, Hamstrings, Scapular Retraction & Core Stability",
    exercises: [
      { name: "Weighted Glute Bridges", reps: "4 sets x 10-12 reps", desc: "Bench or floor. Squeeze glutes and rotate pelvis backward at the top to lock out spinal flexion." },
      { name: "Lying or Seated Leg Curls", reps: "3 sets x 12 reps", desc: "Concentrates purely on hamstring contraction. Keep your lower back pressed firm against the pad." },
      { name: "Chest-Supported Dumbbell Rows", reps: "3 sets x 10-12 reps", desc: "Incline bench. Keeps spinal muscles completely unloaded while building mid-back pull strength." },
      { name: "Cable Face Pulls with Hold", reps: "3 sets x 15 reps", desc: "Pull to nose, rotators outward. Activates lower traps and rear delts to combat winged scapula." },
      { name: "Serratus Dumbbell Pullovers", reps: "3 sets x 12 reps", desc: "Lie flat on bench, reach dumbbell back. Push upwards at the top to engage the serratus anterior." }
    ]
  },
  tuesday: {
    title: "Tuesday: Home A (Thoracic Mobility & Core)",
    focus: "Spinal Decompression, Chest Opening & Core Stabilization",
    exercises: [
      { name: "McGill Big 3 Routine", reps: "3 sets x 8-10 reps (10s hold)", desc: "Perfect spinal hygiene core builders. Do not skip or rush through these holds." },
      { name: "Doorframe Pec Stretch", reps: "3 sets x 45-second holds", desc: "Elbow at 90 degrees. Lean forward to open up tight pectoralis minor from coding desk slumping." },
      { name: "Serratus Wall Slides", reps: "3 sets x 12 reps", desc: "Forearms on wall with light band around wrists. Slide up and out to activate serratus anterior." },
      { name: "Cat-Cow (Prone / Controlled)", reps: "2 sets x 10 gentle reps", desc: "Avoid deep end-ranges. Move slowly through a comfortable, mid-range motion." }
    ]
  },
  wednesday: {
    title: "Wednesday: Gym B (Glute-Dominant & Anti-Rotation)",
    focus: "Hamstring Hinge, Scapular Pull & Core Bracing",
    exercises: [
      { name: "Dumbbell Romanian Deadlifts (RDL)", reps: "4 sets x 10 reps", desc: "Hinge from hips, push glutes back. Dumbbells close to legs. ABSOLUTE neutral lower back. Do not flex lumbar." },
      { name: "Scapular Pull-Ups", reps: "3 sets x 10 reps", desc: "Hang from pull-up bar, draw shoulder blades down and back to lift body 2-3 inches without bending arms." },
      { name: "Incline Dumbbell Chest Press", reps: "3 sets x 10 reps", desc: "Kept at a moderate 30-degree incline. Squeeze shoulder blades into the bench to stabilize scapula." },
      { name: "Cable Pallof Press", reps: "3 sets x 12 reps per side", desc: "Press handle straight out from chest and resist rotation. High anti-rotational core force (Golf / Padel prep)." },
      { name: "Single-Arm Dumbbell Row", reps: "3 sets x 10 reps per side", desc: "One hand supported on bench. Prevent lower back twist by bracing core." }
    ]
  },
  thursday: {
    title: "Thursday: Home B (Hamstring Recovery & Rotator Cuff)",
    focus: "Hamstring Strength, Lateral Shoulder Stability & Posture",
    exercises: [
      { name: "Sliding Hamstring Curls", reps: "3 sets x 12 reps", desc: "Lie on back, lift hips slightly, slide heels in on towels/sliders. Exceptional glute-hamstring transition." },
      { name: "Single-Leg Glute Bridges", reps: "3 sets x 10 reps per leg", desc: "Keep opposite knee tucked close to chest to completely prevent lower back arching." },
      { name: "No-Money Band Drills", reps: "3 sets x 15 reps", desc: "Elbows tucked to ribs, hands pull band apart outwards. Great for external rotator cuffs and posture." },
      { name: "Prone YTWL Raises", reps: "3 sets x 10 reps per shape", desc: "Hold each raise for 2 seconds. Reinforces lower trap support." }
    ]
  },
  friday: {
    title: "Friday: Gym C (Functional Base & Loaded Carry)",
    focus: "Unilateral Leg Strength, Upper Back Pull & Anti-Lateral Flexion",
    exercises: [
      { name: "Dumbbell Bulgarian Split Squats", reps: "3 sets x 10 reps per leg", desc: "Lean torso slightly forward to bias the glute/hamstrings. Relieves spine compression compared to back squats." },
      { name: "Lat Pulldowns (Wide / Neutral)", reps: "3 sets x 10 reps", desc: "Focus on pulling with your elbows and sliding your shoulder blades down, not shrugging." },
      { name: "Dumbbell Suitcase Carry", reps: "3 sets x 40 meters per side", desc: "Hold heavy dumbbell in one hand only. Walk slowly, bracing core to stay perfectly upright (no leaning)." },
      { name: "Serratus Push-Up Plus", reps: "3 sets x 12 reps", desc: "In high plank, protract shoulder blades at the top. Vital winged scapula correction." }
    ]
  }
};

export const proteinGroups = {
  lean: [
    "150g grilled skinless chicken breast",
    "160g roasted turkey breast",
    "180g pan-seared organic firm tofu",
    "160g baked cod/sea bass fillet",
    "150g canned wild pink salmon"
  ],
  omega3: [
    "150g baked wild-caught salmon",
    "150g grilled fresh rainbow trout",
    "160g baked sea bass fillet",
    "150g canned wild pink salmon",
    "180g pan-seared organic firm tofu"
  ],
  dairy_egg: [
    "1 cup low-fat Greek yogurt",
    "1 cup low-fat cottage cheese",
    "4 hard-boiled egg whites",
    "100g grilled organic tempeh strips"
  ],
  breakfast_egg: [
    "3 scrambled egg whites",
    "1 cup low-fat Greek yogurt",
    "120g pan-seared organic firm tofu (scrambled)",
    "4 hard-boiled egg whites"
  ]
};

export const defaultProteins = {
  d1_snack1: "1 cup low-fat Greek yogurt",
  d1_lunch: "150g grilled skinless chicken breast",
  d1_dinner: "150g baked wild-caught salmon",
  d2_breakfast: "3 scrambled egg whites",
  d2_lunch: "160g roasted turkey breast",
  d2_dinner: "160g baked cod/sea bass fillet",
  d3_snack1: "1 cup low-fat cottage cheese",
  d3_lunch: "180g pan-seared organic firm tofu",
  d3_dinner: "160g roasted turkey breast",
  d7_snack1: "1 cup low-fat Greek yogurt",
  d7_lunch: "150g canned wild pink salmon",
  d7_dinner: "150g grilled skinless chicken breast"
};

export const nutritionDays = [
  {
    day: "Days 1 & 4",
    meals: [
      {
        name: "Breakfast",
        text: "1/2 cup rolled oats cooked in almond milk, topped with 1 tbsp ground flaxseeds & 1/2 cup fresh blueberries (Soluble Fiber Powerhouse)."
      },
      {
        name: "AM Snack",
        text: "{$protein} topped with 1 tbsp chia seeds (Rich in protein and healthy fats).",
        proteinCategory: "dairy_egg",
        id: "d1_snack1"
      },
      {
        name: "Lunch",
        text: "{$protein}, served with 1/2 cup cooked quinoa, steamed broccoli & carrots drizzled with 1 tsp extra virgin olive oil.",
        proteinCategory: "lean",
        id: "d1_lunch"
      },
      {
        name: "PM Snack",
        text: "1 medium apple (sliced) with 1 tbsp raw almond butter (Pectin soluble fiber)."
      },
      {
        name: "Dinner",
        text: "{$protein}, roasted sweet potato, sautéed zucchini (cooked in olive oil, no garlic/onion).",
        proteinCategory: "omega3",
        id: "d1_dinner"
      }
    ]
  },
  {
    day: "Days 2 & 5",
    meals: [
      {
        name: "Breakfast",
        text: "{$protein}, handful of fresh spinach cooked in a dash of olive oil, served with 1 slice of whole-grain toast and 1/4 avocado.",
        proteinCategory: "breakfast_egg",
        id: "d2_breakfast"
      },
      {
        name: "AM Snack",
        text: "A small handful of raw almonds (10-12) and 1 sweet pear."
      },
      {
        name: "Lunch",
        text: "{$protein} wrapped in a whole-wheat tortilla with sliced cucumber, shredded lettuce, and light hummus (Heartburn friendly).",
        proteinCategory: "lean",
        id: "d2_lunch"
      },
      {
        name: "PM Snack",
        text: "Fresh celery sticks with 1 tbsp organic peanut butter."
      },
      {
        name: "Dinner",
        text: "{$protein}, warm quinoa salad with diced cucumber and bell peppers, dressed with olive oil and fresh parsley.",
        proteinCategory: "omega3",
        id: "d2_dinner"
      }
    ]
  },
  {
    day: "Days 3 & 6",
    meals: [
      {
        name: "Breakfast",
        text: "Overnight oats (rolled oats, 1 tbsp chia seeds, almond milk, half a mashed banana). Let sit overnight."
      },
      {
        name: "AM Snack",
        text: "{$protein} with a handful of fresh strawberries.",
        proteinCategory: "dairy_egg",
        id: "d3_snack1"
      },
      {
        name: "Lunch",
        text: "Mild lentil soup (cooked with safe herbs, no heavy garlic/onions/spices) served with a small side green salad. Boost protein with: {$protein}.",
        proteinCategory: "lean",
        id: "d3_lunch"
      },
      {
        name: "PM Snack",
        text: "1 hard-boiled egg and organic baby carrots."
      },
      {
        name: "Dinner",
        text: "{$protein}, baked sweet potato (no butter/cream), steamed green beans.",
        proteinCategory: "lean",
        id: "d3_dinner"
      }
    ]
  },
  {
    day: "Day 7",
    meals: [
      {
        name: "Breakfast",
        text: "1/2 cup oatmeal topped with 1 tbsp walnuts, 1 tbsp ground flaxseeds, and warm blueberries."
      },
      {
        name: "AM Snack",
        text: "{$protein} with fresh red raspberries.",
        proteinCategory: "dairy_egg",
        id: "d7_snack1"
      },
      {
        name: "Lunch",
        text: "Warm salad with quinoa, {$protein}, baby spinach, roasted pumpkin seeds, dressed with olive oil and lemon zest.",
        proteinCategory: "omega3",
        id: "d7_lunch"
      },
      {
        name: "PM Snack",
        text: "1 sliced organic apple with 1 tbsp almond butter."
      },
      {
        name: "Dinner",
        text: "{$protein} served over zucchini noodles and a small portion of whole-wheat pasta dressed in extra virgin olive oil.",
        proteinCategory: "lean",
        id: "d7_dinner"
      }
    ]
  }
];

export const sportsPrehab = [
  {
    id: "running",
    emoji: "🏃",
    title: "Running Prehab",
    goal: "Fire up the glutes and hamstrings to absorb high impact shock, relieving pressure on your herniated disc.",
    drills: [
      { name: "Single-Leg Glute Bridges", detail: "10-12 reps per leg (focus on hip extension)." },
      { name: "Hamstring Walkouts", detail: "6 controlled reps from bridge position." },
      { name: "Dynamic Walking Lunges", detail: "10 steps per side (stretches tight hips)." }
    ]
  },
  {
    id: "cycling",
    emoji: "🚴",
    title: "Cycling Prehab",
    goal: "Open up the chest and stretch out hips to counteract the hunched, flexed spine on the bike.",
    drills: [
      { name: "Couch/Hip Flexor Stretch", detail: "1-minute hold per side (lengthens hip flexor)." },
      { name: "Doorframe Chest Opener", detail: "45-second chest and front shoulder release." },
      { name: "Thoracic extension", detail: "8-10 slow rolls across mid-back on a foam roller." }
    ]
  },
  {
    id: "padel",
    emoji: "🎾",
    title: "Padel Prehab",
    goal: "Activate shoulder blades for overhead smash safety and stabilize lateral hips for sharp cutting.",
    drills: [
      { name: "Serratus Wall Slides", detail: "12 reps with resistance band around wrists." },
      { name: "Lateral Band Walks", detail: "12 steps left/right (stabilizes side glutes)." },
      { name: "Rotator Cuff external pull", detail: "15 slow controlled pulls with a band." }
    ]
  },
  {
    id: "golf",
    emoji: "🏌️",
    title: "Golf Prehab",
    goal: "Develop pure, safe thoracic rotation while keeping your lower/lumbar spine locked and braced.",
    drills: [
      { name: "Half-Kneeling Thoracic Rotations", detail: "10 rotations per side (lumbar stays forward)." },
      { name: "Band Pallof Press", detail: "12 presses per side (isometric anti-rotational brace)." },
      { name: "Dynamic Glute Kickbacks", detail: "12 reps per leg (activates powerful hip extension)." }
    ]
  }
];
