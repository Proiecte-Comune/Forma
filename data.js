const STORAGE_KEY = 'forma_mobile_state_v1';

const MUSCLE_GROUPS = ['Toate', 'Piept', 'Spate', 'Picioare', 'Umeri', 'Brațe'];

const INITIAL_EXERCISES = [
  { id: 'bench', name: 'Împins cu bara', group: 'Piept', equipment: 'Bară', defaultRest: 120, series: [70, 72.5, 75, 77.5, 80, 82.5, 85], dates: ['14 Oct', '28 Oct', '11 Nov', '25 Nov', '09 Dec', '19 Dec', '26 Dec'], bestSet: '85 kg × 6', est1RM: 102 },
  { id: 'incline_db', name: 'Împins înclinat gantere', group: 'Piept', equipment: 'Gantere', defaultRest: 90, series: [22, 24, 24, 26, 26, 28, 30], dates: ['16 Oct', '30 Oct', '13 Nov', '27 Nov', '11 Dec', '20 Dec', '26 Dec'], bestSet: '30 kg × 8', est1RM: 38 },
  { id: 'dips', name: 'Flotări la paralele', group: 'Piept', equipment: 'Corp + Disc', defaultRest: 90, series: [10, 12.5, 15, 15, 17.5, 20, 22.5], dates: ['15 Oct', '29 Oct', '12 Nov', '26 Nov', '10 Dec', '18 Dec', '25 Dec'], bestSet: '+22.5 kg × 8', est1RM: 28 },
  { id: 'cable_fly', name: 'Fluturări la cablu', group: 'Piept', equipment: 'Cablu', defaultRest: 60, series: [12.5, 12.5, 15, 15, 17.5, 17.5, 20], dates: ['17 Oct', '31 Oct', '14 Nov', '28 Nov', '12 Dec', '19 Dec', '26 Dec'], bestSet: '20 kg × 12', est1RM: 28 },

  { id: 'lat_pulldown', name: 'Tracțiuni la helcometru', group: 'Spate', equipment: 'Aparat', defaultRest: 90, series: [55, 57.5, 60, 62.5, 65, 65, 67.5], dates: ['14 Oct', '28 Oct', '11 Nov', '25 Nov', '09 Dec', '18 Dec', '24 Dec'], bestSet: '67.5 kg × 10', est1RM: 90 },
  { id: 'barbell_row', name: 'Ramat cu bara', group: 'Spate', equipment: 'Bară', defaultRest: 120, series: [60, 62.5, 65, 67.5, 70, 72.5, 75], dates: ['15 Oct', '29 Oct', '12 Nov', '26 Nov', '10 Dec', '19 Dec', '24 Dec'], bestSet: '75 kg × 8', est1RM: 95 },
  { id: 'db_row', name: 'Ramat cu gantera', group: 'Spate', equipment: 'Gantere', defaultRest: 90, series: [26, 28, 30, 30, 32, 34, 36], dates: ['16 Oct', '30 Oct', '13 Nov', '27 Nov', '11 Dec', '18 Dec', '24 Dec'], bestSet: '36 kg × 10', est1RM: 48 },
  { id: 'pullups', name: 'Tracțiuni libere', group: 'Spate', equipment: 'Corp + Disc', defaultRest: 120, series: [0, 5, 5, 7.5, 10, 10, 12.5], dates: ['17 Oct', '31 Oct', '14 Nov', '28 Nov', '12 Dec', '20 Dec', '25 Dec'], bestSet: '+12.5 kg × 7', est1RM: 15 },

  { id: 'squat', name: 'Genuflexiuni', group: 'Picioare', equipment: 'Bară', defaultRest: 150, series: [95, 100, 102.5, 105, 110, 115, 120], dates: ['13 Oct', '27 Oct', '10 Nov', '24 Nov', '08 Dec', '17 Dec', '23 Dec'], bestSet: '120 kg × 5', est1RM: 140 },
  { id: 'rdl', name: 'Îndreptări românești', group: 'Picioare', equipment: 'Bară', defaultRest: 120, series: [85, 90, 95, 95, 100, 105, 110], dates: ['14 Oct', '28 Oct', '11 Nov', '25 Nov', '09 Dec', '17 Dec', '23 Dec'], bestSet: '110 kg × 8', est1RM: 139 },
  { id: 'leg_press', name: 'Presă pentru picioare', group: 'Picioare', equipment: 'Aparat', defaultRest: 120, series: [160, 170, 180, 190, 200, 210, 220], dates: ['15 Oct', '29 Oct', '12 Nov', '26 Nov', '10 Dec', '17 Dec', '23 Dec'], bestSet: '220 kg × 10', est1RM: 293 },
  { id: 'leg_ext', name: 'Extensii cvadriceps', group: 'Picioare', equipment: 'Aparat', defaultRest: 60, series: [45, 50, 52.5, 55, 57.5, 60, 62.5], dates: ['16 Oct', '30 Oct', '13 Nov', '27 Nov', '11 Dec', '17 Dec', '23 Dec'], bestSet: '62.5 kg × 12', est1RM: 87 },

  { id: 'ohp', name: 'Împins umeri', group: 'Umeri', equipment: 'Bară', defaultRest: 120, series: [42.5, 45, 47.5, 47.5, 50, 52.5, 55], dates: ['14 Oct', '28 Oct', '11 Nov', '25 Nov', '09 Dec', '19 Dec', '26 Dec'], bestSet: '55 kg × 6', est1RM: 66 },
  { id: 'lat_raise', name: 'Ridicări laterale', group: 'Umeri', equipment: 'Gantere', defaultRest: 60, series: [10, 10, 12, 12, 12, 14, 14], dates: ['15 Oct', '29 Oct', '12 Nov', '26 Nov', '10 Dec', '19 Dec', '26 Dec'], bestSet: '14 kg × 12', est1RM: 20 },

  { id: 'bicep_curl', name: 'Flexii biceps bară', group: 'Brațe', equipment: 'Bară EZ', defaultRest: 60, series: [27.5, 30, 30, 32.5, 35, 35, 37.5], dates: ['16 Oct', '30 Oct', '13 Nov', '27 Nov', '11 Dec', '18 Dec', '24 Dec'], bestSet: '37.5 kg × 10', est1RM: 50 },
  { id: 'tricep_push', name: 'Extensii triceps funie', group: 'Brațe', equipment: 'Cablu', defaultRest: 60, series: [22.5, 25, 25, 27.5, 27.5, 30, 32.5], dates: ['17 Oct', '31 Oct', '14 Nov', '28 Nov', '12 Dec', '19 Dec', '26 Dec'], bestSet: '32.5 kg × 12', est1RM: 46 }
];

const INITIAL_ROUTINES = [
  {
    id: 'r1', tag: 'ZIUA 1 · PUSH', name: 'Împins · Piept & Triceps', duration: 55,
    exercises: [
      { exId: 'bench', sets: 4, kg: 80, reps: 6, rest: 120 },
      { exId: 'incline_db', sets: 4, kg: 28, reps: 8, rest: 90 },
      { exId: 'ohp', sets: 3, kg: 50, reps: 8, rest: 90 },
      { exId: 'cable_fly', sets: 3, kg: 17.5, reps: 12, rest: 60 },
      { exId: 'tricep_push', sets: 3, kg: 30, reps: 12, rest: 60 }
    ]
  },
  {
    id: 'r2', tag: 'ZIUA 2 · PULL', name: 'Tracțiuni · Spate & Biceps', duration: 50,
    exercises: [
      { exId: 'barbell_row', sets: 4, kg: 72.5, reps: 8, rest: 120 },
      { exId: 'pullups', sets: 4, kg: 10, reps: 8, rest: 120 },
      { exId: 'lat_pulldown', sets: 3, kg: 65, reps: 10, rest: 90 },
      { exId: 'db_row', sets: 3, kg: 34, reps: 10, rest: 90 },
      { exId: 'bicep_curl', sets: 3, kg: 35, reps: 10, rest: 60 }
    ]
  },
  {
    id: 'r3', tag: 'ZIUA 3 · LEGS', name: 'Picioare · Quads & Glutes', duration: 60,
    exercises: [
      { exId: 'squat', sets: 4, kg: 115, reps: 5, rest: 150 },
      { exId: 'rdl', sets: 4, kg: 105, reps: 8, rest: 120 },
      { exId: 'leg_press', sets: 3, kg: 210, reps: 10, rest: 120 },
      { exId: 'leg_ext', sets: 3, kg: 60, reps: 12, rest: 60 }
    ]
  },
  {
    id: 'r4', tag: 'ZIUA 4 · UPPER', name: 'Upper Body · Detalii', duration: 50,
    exercises: [
      { exId: 'incline_db', sets: 4, kg: 30, reps: 8, rest: 90 },
      { exId: 'dips', sets: 3, kg: 20, reps: 10, rest: 90 },
      { exId: 'lat_raise', sets: 4, kg: 14, reps: 12, rest: 60 },
      { exId: 'bicep_curl', sets: 3, kg: 37.5, reps: 10, rest: 60 },
      { exId: 'tricep_push', sets: 3, kg: 32.5, reps: 12, rest: 60 }
    ]
  }
];

const INITIAL_MEASUREMENTS = {
  weight: { label: 'Greutate', short: 'Greutate', unit: 'kg', note: 'Dimineața, pe nemâncate', entries: [
    { date: '18 Oct', value: 80.2 }, { date: '01 Nov', value: 79.8 }, { date: '15 Nov', value: 79.4 },
    { date: '29 Nov', value: 79.1 }, { date: '13 Dec', value: 78.7 }, { date: '26 Dec', value: 78.4 }
  ]},
  bodyfat: { label: 'Grăsime corporală', short: 'Grăsime', unit: '%', note: 'Estimare pliometru', entries: [
    { date: '18 Oct', value: 15.8 }, { date: '01 Nov', value: 15.4 }, { date: '15 Nov', value: 15.0 },
    { date: '29 Nov', value: 14.8 }, { date: '13 Dec', value: 14.5 }, { date: '26 Dec', value: 14.2 }
  ]},
  arms: { label: 'Brațe', short: 'Brațe', unit: 'cm', note: 'Flexat la cald', entries: [
    { date: '18 Oct', value: 37.6 }, { date: '01 Nov', value: 37.8 }, { date: '15 Nov', value: 38.0 },
    { date: '29 Nov', value: 38.1 }, { date: '13 Dec', value: 38.3 }, { date: '26 Dec', value: 38.5 }
  ]},
  waist: { label: 'Talie', short: 'Talie', unit: 'cm', note: 'Nivelul ombilicului', entries: [
    { date: '18 Oct', value: 82.8 }, { date: '01 Nov', value: 82.4 }, { date: '15 Nov', value: 82.0 },
    { date: '29 Nov', value: 81.7 }, { date: '13 Dec', value: 81.3 }, { date: '26 Dec', value: 81.0 }
  ]},
  chest: { label: 'Piept', short: 'Piept', unit: 'cm', note: 'Inspirare normală', entries: [
    { date: '18 Oct', value: 102.5 }, { date: '01 Nov', value: 102.8 }, { date: '15 Nov', value: 103.2 },
    { date: '29 Nov', value: 103.4 }, { date: '13 Dec', value: 103.7 }, { date: '26 Dec', value: 104.0 }
  ]},
  thighs: { label: 'Coapse', short: 'Coapse', unit: 'cm', note: 'Circumferință mediană', entries: [
    { date: '18 Oct', value: 58.2 }, { date: '01 Nov', value: 58.4 }, { date: '15 Nov', value: 58.6 },
    { date: '29 Nov', value: 58.8 }, { date: '13 Dec', value: 59.0 }, { date: '26 Dec', value: 59.2 }
  ]}
};

const INITIAL_HISTORY = [
  { id: 'h1', date: '26 Dec', routineName: 'Împins · Piept & Triceps', duration: 54, volume: 6420, sets: 17, prCount: 1 },
  { id: 'h2', date: '24 Dec', routineName: 'Tracțiuni · Spate & Biceps', duration: 52, volume: 7850, sets: 17, prCount: 0 },
  { id: 'h3', date: '23 Dec', routineName: 'Picioare · Quads & Glutes', duration: 61, volume: 12140, sets: 14, prCount: 2 },
  { id: 'h4', date: '20 Dec', routineName: 'Upper Body · Detalii', duration: 48, volume: 5380, sets: 17, prCount: 0 }
];

const DAYS = [
  { label: 'L', num: 21, done: true },
  { label: 'M', num: 22, done: false },
  { label: 'M', num: 23, done: true },
  { label: 'J', num: 24, done: true },
  { label: 'V', num: 25, done: false },
  { label: 'S', num: 26, done: true },
  { label: 'D', num: 27, done: false, today: true }
];

const HEATMAP_30 = [
  1,0,1,1,0,1,0,1,1,0,
  0,1,1,0,1,0,1,1,0,1,
  0,1,0,1,1,0,1,1,0,0
];

const VOLUME_DAYS = [
  { label: 'L', pct: 68, vol: '6.4 t' },
  { label: 'M', pct: 22, vol: 'Odihnă' },
  { label: 'M', pct: 76, vol: '7.8 t' },
  { label: 'J', pct: 92, vol: '12.1 t' },
  { label: 'V', pct: 20, vol: 'Odihnă' },
  { label: 'S', pct: 62, vol: '5.4 t' },
  { label: 'D', pct: 34, vol: 'Azi' }
];

function createDefaultState() {
  return {
    tab: 'home',
    emptyMode: false,
    selectedDayIndex: 6,
    selectedSplitIndex: 0,
    routinesSubTab: 'programs',
    libraryFilter: 'Toate',
    librarySearch: '',
    expandedRoutineId: 'r1',
    statsRange: 'Lună',
    statsMuscleFilter: 'Toate',
    statsExpandedGroup: null,
    statsShowAllCharts: false,
    selectedBarIndex: 3,
    selectedMetric: 'weight',
    exercises: JSON.parse(JSON.stringify(INITIAL_EXERCISES)),
    routines: JSON.parse(JSON.stringify(INITIAL_ROUTINES)),
    measurements: JSON.parse(JSON.stringify(INITIAL_MEASUREMENTS)),
    history: JSON.parse(JSON.stringify(INITIAL_HISTORY)),
    heatmap: [...HEATMAP_30],
    streakDays: 12,
    live: null
  };
}

let formaStoragePersisted = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...createDefaultState(), ...parsed };
    if (merged.live && Array.isArray(merged.live.exercises) && merged.live.exercises.length) {
      merged.live = { ...merged.live, minimized: true, paused: true };
    } else {
      merged.live = null;
    }
    return merged;
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    const toSave = { ...state, lastSavedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore storage quota errors silently
  }
}

async function requestPersistentStorage() {
  try {
    if (navigator.storage && navigator.storage.persisted) {
      formaStoragePersisted = await navigator.storage.persisted();
    }
    if (!formaStoragePersisted && navigator.storage && navigator.storage.persist) {
      formaStoragePersisted = await navigator.storage.persist();
    }
  } catch {
    // Ignore unsupported persistence APIs
  }
}

function exportFormaBackup() {
  try {
    saveState();
    const payload = localStorage.getItem(STORAGE_KEY) || JSON.stringify(state);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `forma-backup-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (typeof showToast === 'function') showToast('Backup salvat');
  } catch {
    if (typeof showToast === 'function') showToast('Nu s-a putut exporta');
  }
}

function importFormaBackup(event) {
  const file = event && event.target && event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.routines) || !Array.isArray(parsed.exercises)) {
        throw new Error('Invalid backup');
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      state = loadState();
      saveState();
      if (typeof closeSheet === 'function') closeSheet();
      if (typeof render === 'function') render();
      if (typeof showToast === 'function') showToast('Backup restaurat');
    } catch {
      if (typeof showToast === 'function') showToast('Fișier backup invalid');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}
