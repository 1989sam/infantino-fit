// Programme 2027 : haut / bas du corps, 4 séances par semaine + mercredi facultatif
// Chaque muscle travaillé 2 fois par semaine, accent sur les épaules.
// rot: false = séance hors rotation (facultative)
window.PROGRAM_VERSION = 2027;
window.DEFAULT_PROGRAM = [
  { name: "Lundi — Haut du corps A", color: "#e3242f",
    notes: "Échauffement avant de commencer. 15 min de cardio léger en fin de séance.",
    ex: [
      { id: "Barbell_Bench_Press_-_Medium_Grip", rest: 120, sets: 4, r: "6-8" },
      { id: "Incline_Dumbbell_Press", rest: 90, sets: 3, w: 22, r: "8-10" },
      { id: "Wide-Grip_Lat_Pulldown", rest: 90, sets: 4, w: 52, r: "8-10" },
      { id: "Seated_Dumbbell_Press", rest: 90, sets: 3, w: 26, r: "8-10", notes: "Assis" },
      { id: "Bent_Over_Barbell_Row", rest: 90, sets: 3, r: "8-10", notes: "Prise pronation, dos droit, tirer vers le bas du ventre" },
      { id: "Side_Lateral_Raise", rest: 60, sets: 4, w: 10, r: "12-15" },
      { id: "EZ-Bar_Curl", rest: 90, sets: 3, r: "10" },
      { id: "Cable_Rope_Overhead_Triceps_Extension", rest: 90, sets: 3, r: "10-12", notes: "Corde, au-dessus de la tête" },
      { id: "Walking_Treadmill", mode: "td", rest: 0, sets: 1, t: 900, notes: "Cardio léger : tapis en pente ou vélo, à un rythme où tu peux parler" }
    ] },
  { name: "Jeudi — Bas du corps A", color: "#2f8cff",
    notes: "Séance du matin. Échauffement avant de commencer. 15 min de cardio léger en fin de séance.",
    ex: [
      { id: "Hack_Squat", rest: 120, sets: 4, r: "8-10" },
      { id: "Romanian_Deadlift", rest: 120, sets: 3, w: 100, r: "6-8", notes: "À la barre, avec sangles de tirage" },
      { id: "Leg_Press", rest: 120, sets: 3, r: "10-12" },
      { id: "Seated_Leg_Curl", rest: 90, sets: 3, w: 41, r: "10-12" },
      { id: "Standing_Calf_Raises", rest: 60, sets: 4, w: 40, r: "12-15", notes: "À la machine" },
      { id: "Knee_Hip_Raise_On_Parallel_Bars", mode: "r", rest: 60, sets: 3, r: "12-15" },
      { id: "Walking_Treadmill", mode: "td", rest: 0, sets: 1, t: 900, notes: "Cardio léger : tapis en pente ou vélo" }
    ] },
  { name: "Samedi — Haut du corps B (épaules)", color: "#f5a623",
    notes: "Épaules en début de séance (point faible). 15 min de cardio léger en fin de séance.",
    ex: [
      { id: "Barbell_Incline_Bench_Press_-_Medium_Grip", rest: 120, sets: 4, r: "8-10" },
      { id: "Cable_Seated_Lateral_Raise", rest: 60, sets: 4, r: "12-15" },
      { id: "Reverse_Machine_Flyes", rest: 60, sets: 4, r: "12-15", notes: "Assis face au dossier, ouvrir les bras vers l'arrière" },
      { id: "Cable_Crossover", rest: 60, sets: 3, r: "12-15" },
      { id: "Pullups", mode: "r", rest: 120, sets: 4, r: "6-10", notes: "Ou tractions assistées" },
      { id: "Seated_Cable_Rows", rest: 90, sets: 3, r: "10-12", notes: "Prise large" },
      { id: "Incline_Dumbbell_Curl", rest: 90, sets: 3, r: "10-12" },
      { id: "Dip_Machine", mode: "ar", rest: 90, sets: 3, w: 23, r: "10-12", notes: "Dips classiques, assistés si besoin" },
      { id: "Walking_Treadmill", mode: "td", rest: 0, sets: 1, t: 900, notes: "Cardio léger : tapis en pente ou vélo" }
    ] },
  { name: "Dimanche — Bas du corps B", color: "#19b36b",
    notes: "Échauffement avant de commencer. 15 min de cardio léger en fin de séance.",
    ex: [
      { id: "Leg_Press", rest: 120, sets: 4, r: "10-12", notes: "Pieds hauts sur la plateforme" },
      { id: "Bodyweight_Walking_Lunge", mode: "wr", rest: 90, sets: 3, w: 10, r: "10", notes: "10 pas par jambe, haltères" },
      { id: "Split_Squat_with_Dumbbells", rest: 90, sets: 3, r: "8-10", notes: "Fentes bulgares : 8 à 10 par jambe" },
      { id: "Leg_Extensions", rest: 90, sets: 3, w: 73, r: "12-15" },
      { id: "Lying_Leg_Curls", rest: 90, sets: 3, r: "10-12" },
      { id: "Thigh_Adductor", rest: 60, sets: 3, r: "12-15" },
      { id: "Cable_Crunch", rest: 60, sets: 3, r: "12-15" },
      { id: "Walking_Treadmill", mode: "td", rest: 0, sets: 1, t: 900, notes: "Cardio léger : tapis en pente ou vélo" }
    ] },
  { name: "Mercredi — Cardio (facultatif)", color: "#9aa3b2", rot: false,
    notes: "Séance bonus : si tu viens, tant mieux, sinon pas grave.",
    ex: [
      { id: "Walking_Treadmill", mode: "td", rest: 0, sets: 1, t: 2100, notes: "30 à 40 min : tapis en pente ou vélo" },
      { id: "Side_Lateral_Raise", rest: 60, sets: 3, w: 10, r: "12-15", notes: "Bonus épaules" },
      { id: "Cable_Crunch", rest: 60, sets: 3, r: "15", notes: "Si tu as envie" }
    ] }
];
