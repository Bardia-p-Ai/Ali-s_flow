const STORAGE_KEY = 'aliflow_tracker_v2';
const APP_PASSWORD = '13802001Ali';

function unlockApp() {
  const input = document.getElementById('unlock-pin');
  const err = document.getElementById('lock-error-msg');
  const normalized = input.value.trim().replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  if (normalized === APP_PASSWORD) {
    document.getElementById('lock-screen').classList.add('hidden');
    err.classList.add('hidden');
    input.value = '';
  } else {
    err.classList.remove('hidden');
  }
}

function lockApp() {
  document.getElementById('lock-screen').classList.remove('hidden');
  document.getElementById('unlock-pin').focus();
}

function togglePinVisibility() {
  const input = document.getElementById('unlock-pin');
  input.type = input.type === 'password' ? 'text' : 'password';
}

const DEFAULT_HABITS = [
  { id: 'h_ai_course', icon: '🥇', name: 'مطالعه ابزار های Ai و مطالب کلاس رجائی', goal: 20 },
  { id: 'h_ai_study', icon: '🤖', name: 'مطالعه AI (ترم ۱-۵ + GitHub, Docker, K8s, API)', goal: 24 },
  { id: 'h_english', icon: '🎧', name: 'زبان: 6 Minute English + American English (یک‌شنبه و سه‌شنبه)', goal: 8, daysOfWeek: [0, 2] },
  { id: 'h_book', icon: '📚', name: 'کتاب خواندن (۳۰ تا ۶۰ دقیقه روزانه)', goal: 25 },
  { id: 'h_wife_call1', icon: '📞', name: 'تماس اول با همسر (صبح / مسیر رفت)', goal: 30 },
  { id: 'h_wife_call2', icon: '📱', name: 'تماس دوم با همسر (شب / مسیر برگشت)', goal: 30 },
  { id: 'h_ta', icon: '🛠️', name: 'کارهای TA و پاسخ به دانشجویان آیولرن', goal: 24 },
  { id: 'h_gym', icon: '🏋️', name: 'باشگاه کراس‌فیت (شنبه، دوشنبه، چهارشنبه)', goal: 12, daysOfWeek: [6, 1, 3] },
  { id: 'h_snapp_even_day', icon: '🚕', name: 'اسنپ روزهای زوج بعد باشگاه (~۸۰۰ تومن • ش، د، چ)', goal: 12, daysOfWeek: [6, 1, 3] },
  { id: 'h_snapp_even_night', icon: '🌙', name: 'اسنپ شب‌های زوج (~۱.۵ میلیون • ش، د، چ)', goal: 12, daysOfWeek: [6, 1, 3] },
  { id: 'h_snapp_odd', icon: '☀️', name: 'اسنپ یک‌شنبه و سه‌شنبه (۶ تا ۱۲ • ~۳ میلیون)', goal: 8, daysOfWeek: [0, 2] },
  { id: 'h_snapp_thu_am', icon: '🌅', name: 'اسنپ پنج‌شنبه صبح (~۸۰۰ تومن)', goal: 4, daysOfWeek: [4] },
  { id: 'h_snapp_thu_pm', icon: '🌃', name: 'اسنپ پنج‌شنبه شب (~۱.۵ میلیون)', goal: 4, daysOfWeek: [4] },
  { id: 'h_wake', icon: '⏰', name: 'سحرخیزی و شروع منظم روز', goal: 25 }
];

const DEFAULT_CHALLENGES = [
  {
    id: 'ch_wrist',
    title: 'چالش ۴۰ روز تمرین مچ دست با لاستیک',
    totalDays: 40,
    details: '۳ ست ۱۵ تایی با لاستیک مچ برای هر دست + ۳۰ ثانیه مکث انقباضی در پایان هر ست',
    completedDays: 0
  }
];

const DEFAULT_PROMISES = [
  {
    id: 'pr_demo13',
    title: 'دموی ترم ۱ تا ۳ جلوی مدیر شرکت (آخر دی ۱۴۰۵)',
    dueDate: '2027-01-19' // حدود ۲۹ دی ۱۴۰۵
  }
];

const DEFAULT_TA_TASKS = [
  { id: 'ta_1', text: '💬 پاسخ‌گویی به پیام‌های تلگرامی دانشجویان (۷ روز هفته، ۱۱ صبح تا ۸ شب)', done: false },
  { id: 'ta_2', text: '🔑 پیگیری مشکل لایسنس اسپات‌پلیر دانشجویان (پیام به آقای رجایی)', done: false },
  { id: 'ta_3', text: '📊 ارسال گزارش کار برای آقای شهبازی (شنبه، دوشنبه، چهارشنبه، پنج‌شنبه و جمعه‌شب)', done: false },
  { id: 'ta_4', text: '📖 مطالعه ویدیوها و پیش‌مطالعه سرفصل‌های ترم ۲ (چهارشنبه‌ها برای آمادگی دیباگ سر کلاس)', done: false },
  { id: 'ta_5', text: '💻 خواندن تک‌تک کدهای تمارین ارسالی دانشجویان و دادن فیدبک', done: false },
  { id: 'ta_6', text: '➕ ارسال تمرین اضافه برای دانشجویانی که تمرین بیشتر می‌خواهند', done: false },
  { id: 'ta_7', text: '🎫 بررسی و پاسخ‌گویی به تیکت‌های دانشجویان آیولرن (Zero Backlog)', done: false },
  { id: 'ta_8', text: '📞 تماس‌های اجباری جلسات ۱، ۳ و ۶ مدارس', done: false },
  { id: 'ta_9', text: '🚀 اجرای پروتکل راه‌اندازی پیام سانس جدید در تلگرام (ضدسوتی ۱۲ مرحله‌ای)', done: false }
];

const DEFAULT_ONLINE_CLASSES = [
  { id: 'oc_1', name: 'کلاس P_NO', time: 'پنج‌شنبه‌ها ۱۷:۰۰ تا ۱۹:۰۰', done: false }
];

const DEFAULT_INPERSON_CLASSES = [
  { id: 'ic_1', name: 'کارگاه حضوری آیولرن (ترم ۲)', time: 'جمعه‌ها ۰۹:۰۰ تا ۲۰:۰۰', done: false }
];

const DEFAULT_TEACHING_TASKS = [
  { id: 'teach_1', text: 'تسلط و آمادگی دموی ترم ۱ تا ۳ (ددلاین: آخر دی)', done: false },
  { id: 'teach_2', text: 'تسلط و آمادگی دموی ترم ۴ و ۵ (پس از ترم ۱-۳)', done: false },
  { id: 'teach_3', text: 'تسلط بر GitHub (Branching, PR, Workflow) برای پروژه بیرون', done: false },
  { id: 'teach_4', text: 'تسلط بر Docker (Dockerfile, Compose) برای پروژه بیرون', done: false },
  { id: 'teach_5', text: 'تسلط بر Kubernetes (K8s) مفاهیم پایه و دیپلوی', done: false },
  { id: 'teach_6', text: 'تسلط بر ساخت API (FastAPI) و اتصال مدل‌های AI', done: false }
];

const DEFAULT_WEEKLY_TASKS = {
  1: [
    { id: 'w1_1', text: 'تکمیل مباحث این هفته ابزارهای AI و کلاس رجائی', done: false },
    { id: 'w1_2', text: 'مرور ۲ ویدیو کوتاه یوتیوب + تمرین ترم ۱ تا ۳', done: false },
    { id: 'w1_3', text: '۲ جلسه زبان (یک‌شنبه و سه‌شنبه)', done: false }
  ],
  2: [
    { id: 'w2_1', text: 'پیشروی در پروژه عملی API یا Docker', done: false },
    { id: 'w2_2', text: '۲ وقت ویژه بدون گوشی با همسر', done: false },
    { id: 'w2_3', text: 'تسویه کامل کارهای TA هفته', done: false }
  ],
  3: [
    { id: 'w3_1', text: 'شبیه‌سازی دموی ۱۵ دقیقه‌ای ترم ۱ تا ۳', done: false },
    { id: 'w3_2', text: 'مرور نکات کلیدی GitHub و K8s', done: false }
  ],
  4: [
    { id: 'w4_1', text: 'جمع‌بندی پروژه‌های ماه', done: false },
    { id: 'w4_2', text: 'مرور خلاصه‌های کتاب و لغات زبان', done: false }
  ],
  5: [
    { id: 'w5_1', text: 'ارزیابی نهایی دوره ۳۰ روزه', done: false }
  ]
};

const FINANCE_ITEMS = [
  { id: 'fin_save', icon: '💰', name: 'امروز خرجی نکردم و تمام پولم پس‌انداز شد', goal: 15 },
  { id: 'fin_gas', icon: '⛽', name: 'امروز فقط بنزین زدم', goal: 10 },
  { id: 'fin_under1m', icon: '🛒', name: 'امروز کمتر از ۱ میلیون تومن خرج کردم (ضروری)', goal: 10 },
  { id: 'fin_waste', icon: '💸', name: 'امروز خرج الکی کردم', goal: 1 },
  { id: 'fin_wife', icon: '💐', name: 'امروز برای همسرم خرج کردم', goal: 5 },
  { id: 'fin_over1m', icon: '🚨', name: 'امروز بالای ۱ میلیون تومن خرج کردم (ضروری)', goal: 3 }
];

let state = loadState();
let activeFeedbackPromiseId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.startDate) parsed.startDate = new Date().toISOString().slice(0, 10);
      if (!parsed.wifeQuality) parsed.wifeQuality = { 1: {}, 2: {}, 3: {}, 4: {}, 5: {} };
      if (!parsed.habits) parsed.habits = JSON.parse(JSON.stringify(DEFAULT_HABITS));
      else {
        const oldWifeIdx = parsed.habits.findIndex(h => h.id === 'h_wife');
        if (oldWifeIdx !== -1) {
          parsed.habits.splice(oldWifeIdx, 1,
            { id: 'h_wife_call1', icon: '📞', name: 'تماس اول با همسر (صبح / مسیر رفت)', goal: 30 },
            { id: 'h_wife_call2', icon: '📱', name: 'تماس دوم با همسر (شب / مسیر برگشت)', goal: 30 }
          );
        }
        const gym = parsed.habits.find(h => h.id === 'h_gym');
        if (gym) gym.daysOfWeek = [6, 1, 3];
        const oldSnappIdx = parsed.habits.findIndex(h => h.id === 'h_snapp');
        if (oldSnappIdx !== -1) {
          parsed.habits.splice(oldSnappIdx, 1,
            { id: 'h_snapp_even_day', icon: '🚕', name: 'اسنپ روزهای زوج بعد باشگاه (~۸۰۰ تومن • ش، د، چ)', goal: 12, daysOfWeek: [6, 1, 3] },
            { id: 'h_snapp_even_night', icon: '🌙', name: 'اسنپ شب‌های زوج (~۱.۵ میلیون • ش، د، چ)', goal: 12, daysOfWeek: [6, 1, 3] },
            { id: 'h_snapp_odd', icon: '☀️', name: 'اسنپ یک‌شنبه و سه‌شنبه (۶ تا ۱۲ • ~۳ میلیون)', goal: 8, daysOfWeek: [0, 2] },
            { id: 'h_snapp_thu_am', icon: '🌅', name: 'اسنپ پنج‌شنبه صبح (~۸۰۰ تومن)', goal: 4, daysOfWeek: [4] },
            { id: 'h_snapp_thu_pm', icon: '🌃', name: 'اسنپ پنج‌شنبه شب (~۱.۵ میلیون)', goal: 4, daysOfWeek: [4] }
          );
        }
      }
      if (!parsed.checks) parsed.checks = {};
      if (!parsed.taChecks) parsed.taChecks = {};
      if (!parsed.financeChecks) parsed.financeChecks = {};
      if (!parsed.challenges) parsed.challenges = JSON.parse(JSON.stringify(DEFAULT_CHALLENGES));
      if (!parsed.promises) parsed.promises = JSON.parse(JSON.stringify(DEFAULT_PROMISES));
      if (!parsed.taTasks || parsed.taTasks.length <= 8) parsed.taTasks = JSON.parse(JSON.stringify(DEFAULT_TA_TASKS));
      if (!parsed.onlineClasses) parsed.onlineClasses = JSON.parse(JSON.stringify(DEFAULT_ONLINE_CLASSES));
      if (!parsed.inpersonClasses) parsed.inpersonClasses = JSON.parse(JSON.stringify(DEFAULT_INPERSON_CLASSES));
      if (!parsed.teachingTasks) parsed.teachingTasks = JSON.parse(JSON.stringify(DEFAULT_TEACHING_TASKS));
      if (!parsed.weeklyTasks) parsed.weeklyTasks = JSON.parse(JSON.stringify(DEFAULT_WEEKLY_TASKS));
      return parsed;
    }
  } catch (e) {}
  return {
    startDate: new Date().toISOString().slice(0, 10),
    habits: JSON.parse(JSON.stringify(DEFAULT_HABITS)),
    checks: {},
    taChecks: {},
    financeChecks: {},
    wifeQuality: { 1: {}, 2: {}, 3: {}, 4: {}, 5: {} },
    challenges: JSON.parse(JSON.stringify(DEFAULT_CHALLENGES)),
    promises: JSON.parse(JSON.stringify(DEFAULT_PROMISES)),
    taTasks: JSON.parse(JSON.stringify(DEFAULT_TA_TASKS)),
    onlineClasses: JSON.parse(JSON.stringify(DEFAULT_ONLINE_CLASSES)),
    inpersonClasses: JSON.parse(JSON.stringify(DEFAULT_INPERSON_CLASSES)),
    teachingTasks: JSON.parse(JSON.stringify(DEFAULT_TEACHING_TASKS)),
    weeklyTasks: JSON.parse(JSON.stringify(DEFAULT_WEEKLY_TASKS))
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  pushToCloud();
}

function getDayInfo(offset) {
  const base = new Date(state.startDate + 'T00:00:00');
  const d = new Date(base);
  d.setDate(base.getDate() + offset);
  const dow = d.getDay(); // 0=Sun, 2=Tue
  const shortWeekdays = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'];
  const faDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'short' }).format(d);
  return {
    offset,
    dow,
    shortDay: shortWeekdays[dow],
    faDate,
    iso: d.toISOString().slice(0, 10)
  };
}

function getWeekClass(dayIdx) {
  if (dayIdx <= 7) return 'checked-w1';
  if (dayIdx <= 14) return 'checked-w2';
  if (dayIdx <= 21) return 'checked-w3';
  if (dayIdx <= 28) return 'checked-w4';
  return 'checked-w5';
}

function switchTab(tab) {
  ['today', 'habits', 'ta', 'teaching', 'finance'].forEach(t => {
    document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`tab-btn-${t}`);
    if (t === tab) {
      btn.classList.add('active');
      btn.classList.remove('text-slate-300');
    } else {
      btn.classList.remove('active');
      btn.classList.add('text-slate-300');
    }
  });
}

function toggleCheck(habitId, dayIdx) {
  if (!state.checks[habitId]) state.checks[habitId] = {};
  const cur = state.checks[habitId][dayIdx];
  if (cur === true) {
    state.checks[habitId][dayIdx] = 'missed';
  } else if (cur === 'missed') {
    delete state.checks[habitId][dayIdx];
  } else {
    state.checks[habitId][dayIdx] = true;
  }
  saveState();
  renderHabitsTab();
}

function updateHabitGoal(habitId, newGoal) {
  const val = Math.max(1, Math.min(31, parseInt(newGoal, 10) || 1));
  const h = state.habits.find(x => x.id === habitId);
  if (h) {
    h.goal = val;
    saveState();
    renderHabitsTab();
  }
}

function deleteHabit(habitId) {
  if (!confirm('این عادت از لیست حذف شود؟')) return;
  state.habits = state.habits.filter(h => h.id !== habitId);
  saveState();
  renderHabitsTab();
}

function renderMatrix() {
  const thead = document.getElementById('habit-matrix-head');
  const tbody = document.getElementById('habit-matrix-body');
  const days = Array.from({ length: 30 }, (_, i) => getDayInfo(i));

  let dateHeaders = '';
  days.forEach((info, i) => {
    const dayNum = i + 1;
    const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
    const isToday = info.iso === new Date().toISOString().slice(0, 10);
    dateHeaders += `
      <th class="py-1.5 px-0.5 text-center font-normal ${borderRight} ${isToday ? 'bg-amber-500/15 text-amber-300 rounded-t' : ''}">
        <div class="text-[10px] font-bold">${info.shortDay}</div>
        <div class="text-[9px] text-surface-600 whitespace-nowrap">${info.faDate.split(' ')[0]}</div>
      </th>
    `;
  });

  thead.innerHTML = `
    <tr class="border-b border-surface-700 text-[11px] text-surface-600">
      <th class="py-2 px-2 sticky right-0 bg-surface-900 z-10 w-64">عادت / برنامه</th>
      <th class="py-2 px-2 text-center w-14">هدف</th>
      ${dateHeaders}
      <th class="py-2 px-3 text-center w-44 border-r border-surface-700/60">پیشرفت و استمرار</th>
    </tr>
  `;

  tbody.innerHTML = '';
  state.habits.forEach(habit => {
    const checks = state.checks[habit.id] || {};
    const doneCount = Object.values(checks).filter(v => v === true).length;
    const pct = Math.min(100, Math.round((doneCount / habit.goal) * 100));

    let cellsHtml = '';
    days.forEach((info, i) => {
      const dayNum = i + 1;
      const isAllowed = !habit.daysOfWeek || habit.daysOfWeek.includes(info.dow);
      const val = checks[dayNum];
      const isChecked = val === true;
      const isMissed = val === 'missed';
      const wClass = isChecked ? getWeekClass(dayNum) : (isMissed ? 'bg-red-500/20 border-red-500/60 text-red-400' : '');
      const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
      cellsHtml += `
        <td class="py-1.5 px-0.5 text-center ${borderRight}">
          <button ${isAllowed ? '' : 'disabled'} onclick="toggleCheck('${habit.id}', ${dayNum})" title="${info.shortDay} ${info.faDate}" class="habit-check ${wClass}">
            ${isChecked ? '✓' : (isMissed ? '✕' : '')}
          </button>
        </td>
      `;
    });

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-surface-850/70 transition-colors group';
    tr.innerHTML = `
      <td class="py-2 px-2 sticky right-0 bg-surface-900 group-hover:bg-surface-850 z-10">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 truncate">
            <span class="text-sm">${habit.icon}</span>
            <span class="font-medium text-slate-200 truncate" title="${habit.name}">${habit.name}</span>
          </div>
          <button onclick="deleteHabit('${habit.id}')" title="حذف عادت" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 text-[11px] px-1 transition-opacity">✕</button>
        </div>
      </td>
      <td class="py-2 px-1 text-center">
        <input type="number" min="1" max="31" value="${habit.goal}" onchange="updateHabitGoal('${habit.id}', this.value)"
          class="w-11 bg-surface-800 border border-surface-700 rounded-lg py-0.5 text-center font-mono text-[11px] text-amber-300 outline-none focus:border-brand-500" />
      </td>
      ${cellsHtml}
      <td class="py-2 px-3 border-r border-surface-700/60">
        <div class="flex items-center gap-2">
          <div class="flex-1 h-2 bg-surface-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-l from-amber-400 to-amber-600 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
          </div>
          <span class="font-mono text-[11px] text-slate-300 w-12 text-left">${doneCount}/${habit.goal}</span>
          <span class="font-mono text-[11px] font-bold text-amber-400 w-9 text-left">${pct}%</span>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAnalytics() {
  const totalHabits = state.habits.length || 1;
  const dailyChart = document.getElementById('daily-chart');
  dailyChart.innerHTML = '';
  let totalDone = 0;
  let totalGoal = 0;

  for (let d = 1; d <= 30; d++) {
    let dayDone = 0;
    state.habits.forEach(h => {
      if (state.checks[h.id] && state.checks[h.id][d] === true) dayDone++;
    });
    const info = getDayInfo(d - 1);
    const dayPct = Math.round((dayDone / totalHabits) * 100);
    const bar = document.createElement('div');
    bar.className = 'flex-1 bg-surface-800 rounded-t-sm relative group flex items-end h-full';
    bar.innerHTML = `
      <div class="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-sm transition-all duration-300" style="height: ${Math.max(4, dayPct)}%"></div>
      <div class="hidden group-hover:block absolute -top-7 right-1/2 translate-x-1/2 bg-surface-950 border border-surface-700 text-[10px] text-white px-1.5 py-0.5 rounded whitespace-nowrap z-20 font-mono">
        ${info.faDate}: ${dayPct}%
      </div>
    `;
    dailyChart.appendChild(bar);
  }

  document.getElementById('daily-chart-labels').innerHTML = `
    <span>${getDayInfo(0).faDate}</span>
    <span>${getDayInfo(9).faDate}</span>
    <span>${getDayInfo(19).faDate}</span>
    <span>${getDayInfo(29).faDate}</span>
  `;

  const habitStats = state.habits.map(h => {
    const done = Object.values(state.checks[h.id] || {}).filter(v => v === true).length;
    totalDone += done;
    totalGoal += h.goal;
    const pct = Math.min(100, Math.round((done / h.goal) * 100));
    return { ...h, done, pct };
  });

  const overallPct = totalGoal > 0 ? Math.min(100, Math.round((totalDone / totalGoal) * 100)) : 0;
  const pending = Math.max(0, totalGoal - totalDone);

  document.getElementById('total-donut-pct').textContent = `${overallPct}%`;
  document.getElementById('stat-done').textContent = totalDone;
  document.getElementById('stat-pending').textContent = pending;
  document.getElementById('stat-goal').textContent = totalGoal;
  document.getElementById('today-summary-badge').textContent = `پیشرفت کل: ${overallPct}%`;

  const circle = document.getElementById('total-donut-circle');
  circle.style.strokeDashoffset = 314.16 - (overallPct / 100) * 314.16;

  const topContainer = document.getElementById('top-habits-list');
  topContainer.innerHTML = '';
  [...habitStats].sort((a, b) => b.pct - a.pct).slice(0, 5).forEach((h, idx) => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 bg-surface-850 border border-surface-700/50 rounded-xl px-3 py-2';
    row.innerHTML = `
      <div class="flex items-center gap-2 truncate">
        <span class="text-xs font-mono text-amber-400 font-bold">#${idx + 1}</span>
        <span class="text-sm">${h.icon}</span>
        <span class="text-xs text-slate-200 truncate">${h.name}</span>
      </div>
      <span class="text-xs font-mono font-bold text-emerald-400 shrink-0">${h.pct}%</span>
    `;
    topContainer.appendChild(row);
  });
}

function renderChallenges() {
  const grid = document.getElementById('challenges-grid');
  grid.innerHTML = '';
  state.challenges.forEach(ch => {
    const pct = Math.min(100, Math.round((ch.completedDays / ch.totalDays) * 100));
    const card = document.createElement('div');
    card.className = 'bg-surface-850 border border-surface-700/70 rounded-2xl p-4 flex flex-col justify-between gap-3';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2">
          <h3 class="text-sm font-bold text-white">🔥 ${ch.title}</h3>
          <button onclick="deleteChallenge('${ch.id}')" class="text-xs text-slate-500 hover:text-red-400">✕</button>
        </div>
        <p class="text-xs text-slate-400 mt-1.5 leading-relaxed">${ch.details}</p>
      </div>
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="text-amber-300 font-bold">روز ${ch.completedDays} از ${ch.totalDays}</span>
          <span class="text-emerald-400 font-bold">${pct}%</span>
        </div>
        <div class="h-2 bg-surface-900 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-l from-amber-400 to-emerald-400 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
        </div>
        <div class="flex items-center gap-2 pt-1">
          <button onclick="stepChallenge('${ch.id}', 1)" class="flex-1 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold py-2 rounded-xl transition-colors">✓ ثبت امروز (+۱ روز)</button>
          <button onclick="stepChallenge('${ch.id}', -1)" class="bg-surface-800 hover:bg-surface-700 text-slate-300 text-xs px-3 py-2 rounded-xl transition-colors">-۱</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function stepChallenge(id, delta) {
  const ch = state.challenges.find(c => c.id === id);
  if (!ch) return;
  ch.completedDays = Math.max(0, Math.min(ch.totalDays, ch.completedDays + delta));
  saveState();
  renderChallenges();
}

function deleteChallenge(id) {
  if (!confirm('این چالش حذف شود؟')) return;
  state.challenges = state.challenges.filter(c => c.id !== id);
  saveState();
  renderChallenges();
}

function renderWeeklyCards() {
  const grid = document.getElementById('weekly-cards-grid');
  grid.innerHTML = '';
  const weekColors = { 1: '#6366f1', 2: '#10b981', 3: '#f59e0b', 4: '#ec4899', 5: '#06b6d4' };

  for (let w = 1; w <= 5; w++) {
    const tasks = state.weeklyTasks[w] || [];
    const done = tasks.filter(t => t.done).length;
    const total = tasks.length;
    const pending = total - done;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const dashOffset = 157.08 - (pct / 100) * 157.08;

    const tasksHtml = tasks.map(t => `
      <label class="flex items-start gap-2 text-[11px] cursor-pointer group">
        <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleWeeklyTask(${w}, '${t.id}')" class="mt-0.5 accent-amber-500 rounded" />
        <span class="${t.done ? 'line-through text-surface-600' : 'text-slate-300 group-hover:text-white'}">${t.text}</span>
      </label>
    `).join('');

    const card = document.createElement('div');
    card.className = 'bg-surface-900 border border-surface-700/80 rounded-2xl p-4 flex flex-col justify-between gap-3';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-bold text-white">هفته ${w}</span>
          <div class="relative w-14 h-14 flex items-center justify-center">
            <svg class="w-14 h-14 -rotate-90" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="25" fill="none" stroke="#2b2f38" stroke-width="6" />
              <circle cx="30" cy="30" r="25" fill="none" stroke="${weekColors[w]}" stroke-width="6" stroke-linecap="round" stroke-dasharray="157.08" stroke-dashoffset="${dashOffset}" />
            </svg>
            <span class="absolute text-[11px] font-mono font-bold text-white">${pct}%</span>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-1 text-center bg-surface-850 rounded-xl p-2 mb-3 text-[10px]">
          <div><div class="font-mono font-bold text-slate-200">${total}</div><div class="text-surface-600">هدف</div></div>
          <div><div class="font-mono font-bold text-emerald-400">${done}</div><div class="text-surface-600">انجام</div></div>
          <div><div class="font-mono font-bold text-amber-400">${pending}</div><div class="text-surface-600">مانده</div></div>
        </div>
        <div class="space-y-2 max-h-36 overflow-y-auto scrollbar-thin pr-1">
          ${tasksHtml || '<p class="text-[11px] text-surface-600">تسکی ثبت نشده</p>'}
        </div>
      </div>
      <div class="flex gap-1 pt-2 border-t border-surface-800">
        <input id="wt-input-${w}" type="text" placeholder="+ تسک هفته ${w}..." class="flex-1 bg-surface-800 border border-surface-700 rounded-lg px-2 py-1 text-[11px] text-white outline-none focus:border-brand-500" onkeydown="if(event.key==='Enter') addWeeklyTask(${w})" />
        <button onclick="addWeeklyTask(${w})" class="bg-surface-800 hover:bg-surface-700 text-amber-400 text-xs px-2 rounded-lg font-bold">+</button>
      </div>
    `;
    grid.appendChild(card);
  }
}

function toggleWeeklyTask(week, taskId) {
  const task = (state.weeklyTasks[week] || []).find(t => t.id === taskId);
  if (task) {
    task.done = !task.done;
    saveState();
    renderWeeklyCards();
  }
}

function addWeeklyTask(week) {
  const input = document.getElementById(`wt-input-${week}`);
  const text = input.value.trim();
  if (!text) return;
  if (!state.weeklyTasks[week]) state.weeklyTasks[week] = [];
  state.weeklyTasks[week].push({ id: 'wt_' + Date.now(), text, done: false });
  input.value = '';
  saveState();
  renderWeeklyCards();
}

/* ===== PROMISES TO MYSELF ===== */
function renderPromises() {
  const list = document.getElementById('promises-list');
  list.innerHTML = '';
  const todayIso = new Date().toISOString().slice(0, 10);

  if (state.promises.length === 0) {
    list.innerHTML = '<p class="text-xs text-surface-600 col-span-full">فعلاً قول زمان‌داری ثبت نشده است.</p>';
    return;
  }

  state.promises.forEach(p => {
    const faDue = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p.dueDate + 'T00:00:00'));
    const isOverdue = p.dueDate < todayIso;
    const card = document.createElement('div');
    card.className = `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 border ${isOverdue ? 'bg-rose-950/30 border-rose-500/40' : 'bg-surface-850 border-surface-700/70'}`;
    card.innerHTML = `
      <div class="truncate">
        <div class="text-xs font-bold text-white truncate">${p.title}</div>
        <div class="text-[11px] ${isOverdue ? 'text-rose-300 font-bold' : 'text-amber-300'} mt-0.5">
          📅 سررسید: ${faDue} ${isOverdue ? '(زمان گذشته - نیازمند بازخورد)' : ''}
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <a href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('🤝 قول به خودم: ' + p.title)}&dates=${p.dueDate.replace(/-/g, '')}/${p.dueDate.replace(/-/g, '')}" target="_blank" title="افزودن به تقویم گوگل" class="text-[11px] bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 px-2 py-1 rounded-lg">📅 تقویم</a>
        ${isOverdue ? `<button onclick="openFeedbackModal('${p.id}')" class="text-[11px] bg-amber-500 text-surface-950 font-bold px-2.5 py-1 rounded-lg">ثبت بازخورد</button>` : ''}
        <button onclick="deletePromise('${p.id}')" title="حذف (مثلاً کنسل شد)" class="text-xs text-slate-400 hover:text-rose-400 px-1.5 py-1">🗑️</button>
      </div>
    `;
    list.appendChild(card);
  });
}

function checkOverduePromises() {
  const todayIso = new Date().toISOString().slice(0, 10);
  const overdue = state.promises.find(p => p.dueDate < todayIso);
  if (overdue) {
    openFeedbackModal(overdue.id);
  }
}

function openFeedbackModal(id) {
  const p = state.promises.find(x => x.id === id);
  if (!p) return;
  activeFeedbackPromiseId = id;
  document.getElementById('feedback-promise-title').textContent = p.title;
  document.getElementById('feedback-note').value = '';
  const m = document.getElementById('feedback-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function submitPromiseFeedback() {
  if (!activeFeedbackPromiseId) return;
  state.promises = state.promises.filter(p => p.id !== activeFeedbackPromiseId);
  activeFeedbackPromiseId = null;
  closeModal('feedback-modal');
  saveState();
  renderPromises();
}

function deletePromise(id) {
  if (!confirm('این قول حذف شود؟ (مثلاً اگر از طرف شرکت کنسل شده)')) return;
  state.promises = state.promises.filter(p => p.id !== id);
  saveState();
  renderPromises();
}

/* ===== TA & TEACHING TABS ===== */
function toggleTaCheck(taskId, dayIdx) {
  if (!state.taChecks[taskId]) state.taChecks[taskId] = {};
  const cur = state.taChecks[taskId][dayIdx];
  if (cur === true) {
    state.taChecks[taskId][dayIdx] = 'missed';
  } else if (cur === 'missed') {
    delete state.taChecks[taskId][dayIdx];
  } else {
    state.taChecks[taskId][dayIdx] = true;
  }
  saveState();
  renderTaTasks();
}

function updateTaGoal(taskId, newGoal) {
  const val = Math.max(1, Math.min(31, parseInt(newGoal, 10) || 1));
  const t = state.taTasks.find(x => x.id === taskId);
  if (t) { t.goal = val; saveState(); renderTaTasks(); }
}

function renderTaTasks() {
  const thead = document.getElementById('ta-matrix-head');
  const tbody = document.getElementById('ta-matrix-body');
  const days = Array.from({ length: 30 }, (_, i) => getDayInfo(i));

  let dateHeaders = '';
  days.forEach((info, i) => {
    const dayNum = i + 1;
    const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
    const isToday = info.iso === new Date().toISOString().slice(0, 10);
    dateHeaders += `
      <th class="py-1.5 px-0.5 text-center font-normal ${borderRight} ${isToday ? 'bg-amber-500/15 text-amber-300 rounded-t' : ''}">
        <div class="text-[10px] font-bold">${info.shortDay}</div>
        <div class="text-[9px] text-surface-600 whitespace-nowrap">${info.faDate.split(' ')[0]}</div>
      </th>
    `;
  });

  thead.innerHTML = `
    <tr class="border-b border-surface-700 text-[11px] text-surface-600">
      <th class="py-2 px-2 sticky right-0 bg-surface-900 z-10 w-64">وظیفه TA</th>
      <th class="py-2 px-2 text-center w-14">هدف</th>
      ${dateHeaders}
      <th class="py-2 px-3 text-center w-44 border-r border-surface-700/60">پیشرفت و استمرار</th>
    </tr>
  `;

  tbody.innerHTML = '';
  state.taTasks.forEach(t => {
    const goal = t.goal || 20;
    const checks = state.taChecks[t.id] || {};
    const doneCount = Object.values(checks).filter(v => v === true).length;
    const pct = Math.min(100, Math.round((doneCount / goal) * 100));

    let cellsHtml = '';
    days.forEach((info, i) => {
      const dayNum = i + 1;
      const val = checks[dayNum];
      const isChecked = val === true;
      const isMissed = val === 'missed';
      const wClass = isChecked ? getWeekClass(dayNum) : (isMissed ? 'bg-red-500/20 border-red-500/60 text-red-400' : '');
      const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
      cellsHtml += `
        <td class="py-1.5 px-0.5 text-center ${borderRight}">
          <button onclick="toggleTaCheck('${t.id}', ${dayNum})" title="${info.shortDay} ${info.faDate}" class="habit-check ${wClass}">
            ${isChecked ? '✓' : (isMissed ? '✕' : '')}
          </button>
        </td>
      `;
    });

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-surface-850/70 transition-colors group';
    tr.innerHTML = `
      <td class="py-2 px-2 sticky right-0 bg-surface-900 group-hover:bg-surface-850 z-10">
        <div class="flex items-center justify-between gap-2">
          <span class="font-medium text-slate-200 truncate" title="${t.text}">${t.text}</span>
          <button onclick="deleteTaTask('${t.id}')" title="حذف وظیفه" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 text-[11px] px-1 transition-opacity">✕</button>
        </div>
      </td>
      <td class="py-2 px-1 text-center">
        <input type="number" min="1" max="31" value="${goal}" onchange="updateTaGoal('${t.id}', this.value)"
          class="w-11 bg-surface-800 border border-surface-700 rounded-lg py-0.5 text-center font-mono text-[11px] text-amber-300 outline-none focus:border-brand-500" />
      </td>
      ${cellsHtml}
      <td class="py-2 px-3 border-r border-surface-700/60">
        <div class="flex items-center gap-2">
          <div class="flex-1 h-2 bg-surface-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-l from-amber-400 to-amber-600 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
          </div>
          <span class="font-mono text-[11px] text-slate-300 w-12 text-left">${doneCount}/${goal}</span>
          <span class="font-mono text-[11px] font-bold text-amber-400 w-9 text-left">${pct}%</span>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function addTaTask() {
  const inp = document.getElementById('new-ta-task');
  const text = inp.value.trim();
  if (!text) return;
  state.taTasks.push({ id: 'ta_' + Date.now(), text, goal: 20, done: false });
  inp.value = '';
  saveState();
  renderTaTasks();
}

function deleteTaTask(id) {
  state.taTasks = state.taTasks.filter(x => x.id !== id);
  saveState();
  renderTaTasks();
}

function renderClasses() {
  const renderList = (type, containerId) => {
    const container = document.getElementById(containerId);
    const list = type === 'online' ? state.onlineClasses : state.inpersonClasses;
    container.innerHTML = '';
    list.forEach(c => {
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between gap-3 bg-surface-850 border border-surface-700/60 rounded-xl px-3.5 py-2.5';
      row.innerHTML = `
        <label class="flex items-center gap-3 cursor-pointer flex-1">
          <input type="checkbox" ${c.done ? 'checked' : ''} onchange="toggleClassItem('${type}', '${c.id}')" class="w-4 h-4 accent-amber-500 rounded" />
          <div>
            <div class="text-xs font-bold ${c.done ? 'line-through text-surface-600' : 'text-white'}">${c.name}</div>
            <div class="text-[11px] text-amber-300/90">${c.time}</div>
          </div>
        </label>
        <button onclick="deleteClassItem('${type}', '${c.id}')" class="text-xs text-slate-500 hover:text-rose-400">✕</button>
      `;
      container.appendChild(row);
    });
  };
  renderList('online', 'online-classes-list');
  renderList('inperson', 'inperson-classes-list');
}

function addClassItem(type) {
  const nameEl = document.getElementById(type === 'online' ? 'new-online-name' : 'new-inperson-name');
  const timeEl = document.getElementById(type === 'online' ? 'new-online-time' : 'new-inperson-time');
  const name = nameEl.value.trim();
  const time = timeEl.value.trim() || 'زمان مشخص‌نشده';
  if (!name) return;
  const list = type === 'online' ? state.onlineClasses : state.inpersonClasses;
  list.push({ id: type + '_' + Date.now(), name, time, done: false });
  nameEl.value = ''; timeEl.value = '';
  saveState();
  renderClasses();
}

function toggleClassItem(type, id) {
  const list = type === 'online' ? state.onlineClasses : state.inpersonClasses;
  const item = list.find(x => x.id === id);
  if (item) { item.done = !item.done; saveState(); renderClasses(); }
}

function deleteClassItem(type, id) {
  if (type === 'online') state.onlineClasses = state.onlineClasses.filter(x => x.id !== id);
  else state.inpersonClasses = state.inpersonClasses.filter(x => x.id !== id);
  saveState();
  renderClasses();
}

function renderTeachingTasks() {
  const container = document.getElementById('teaching-tasks-list');
  container.innerHTML = '';
  state.teachingTasks.forEach(t => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-3 bg-surface-850 border border-surface-700/60 rounded-xl px-4 py-3';
    row.innerHTML = `
      <label class="flex items-center gap-3 cursor-pointer flex-1">
        <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTeachTask('${t.id}')" class="w-4 h-4 accent-amber-500 rounded" />
        <span class="text-xs ${t.done ? 'line-through text-surface-600' : 'text-slate-200'}">${t.text}</span>
      </label>
      <button onclick="deleteTeachTask('${t.id}')" class="text-xs text-slate-500 hover:text-rose-400">✕</button>
    `;
    container.appendChild(row);
  });
}

function toggleTeachTask(id) {
  const t = state.teachingTasks.find(x => x.id === id);
  if (t) { t.done = !t.done; saveState(); renderTeachingTasks(); }
}

function addTeachTask() {
  const inp = document.getElementById('new-teach-task');
  const text = inp.value.trim();
  if (!text) return;
  state.teachingTasks.push({ id: 'teach_' + Date.now(), text, done: false });
  inp.value = '';
  saveState();
  renderTeachingTasks();
  renderFinanceMatrix();
  renderTodayView();
}

function deleteTeachTask(id) {
  state.teachingTasks = state.teachingTasks.filter(x => x.id !== id);
  saveState();
  renderTeachingTasks();
  renderFinanceMatrix();
  renderTodayView();
}

/* ===== MODALS ===== */
function openAddHabitModal() {
  const m = document.getElementById('add-habit-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
}
function openAddChallengeModal() {
  const m = document.getElementById('add-challenge-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
}
function openAddPromiseModal() {
  const m = document.getElementById('add-promise-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
}
function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.add('hidden'); m.classList.remove('flex');
}

function saveNewHabit() {
  const name = document.getElementById('new-habit-name').value.trim();
  const goal = parseInt(document.getElementById('new-habit-goal').value, 10) || 20;
  const icon = document.getElementById('new-habit-icon').value.trim() || '⚡';
  if (!name) return;
  state.habits.push({ id: 'h_' + Date.now(), name, goal, icon });
  document.getElementById('new-habit-name').value = '';
  closeModal('add-habit-modal');
  saveState();
  renderHabitsTab();
}

function saveNewChallenge() {
  const title = document.getElementById('new-challenge-title').value.trim();
  const totalDays = parseInt(document.getElementById('new-challenge-days').value, 10) || 40;
  const details = document.getElementById('new-challenge-details').value.trim() || 'بدون توضیحات اضافه';
  if (!title) return;
  state.challenges.push({ id: 'ch_' + Date.now(), title, totalDays, details, completedDays: 0 });
  document.getElementById('new-challenge-title').value = '';
  document.getElementById('new-challenge-details').value = '';
  closeModal('add-challenge-modal');
  saveState();
  renderChallenges();
}

function saveNewPromise() {
  const title = document.getElementById('new-promise-title').value.trim();
  const dueDate = document.getElementById('new-promise-date').value;
  if (!title || !dueDate) return;
  state.promises.push({ id: 'pr_' + Date.now(), title, dueDate });
  document.getElementById('new-promise-title').value = '';
  closeModal('add-promise-modal');
  saveState();
  renderPromises();
}

function renderWifeQuality() {
  const grid = document.getElementById('wife-quality-grid');
  grid.innerHTML = '';
  let totalDone = 0;

  for (let w = 1; w <= 5; w++) {
    const wData = state.wifeQuality[w] || {};
    if (wData.movie) totalDone++;
    if (wData.outing) totalDone++;

    const card = document.createElement('div');
    card.className = 'bg-surface-850 border border-surface-700/70 rounded-xl p-3 space-y-2.5';
    card.innerHTML = `
      <div class="text-xs font-bold text-rose-300">هفته ${w}</div>
      <label class="flex items-center gap-2 text-xs cursor-pointer text-slate-200">
        <input type="checkbox" ${wData.movie ? 'checked' : ''} onchange="toggleWifeQuality(${w}, 'movie')" class="accent-rose-500 rounded" />
        <span>🎬 فیلم دونفره</span>
      </label>
      <label class="flex items-center gap-2 text-xs cursor-pointer text-slate-200">
        <input type="checkbox" ${wData.outing ? 'checked' : ''} onchange="toggleWifeQuality(${w}, 'outing')" class="accent-rose-500 rounded" />
        <span>🌲 بیرون رفتن و تفریح</span>
      </label>
    `;
    grid.appendChild(card);
  }
  document.getElementById('wife-quality-badge').textContent = `${totalDone} از ۱۰`;
}

function toggleWifeQuality(week, key) {
  if (!state.wifeQuality[week]) state.wifeQuality[week] = {};
  state.wifeQuality[week][key] = !state.wifeQuality[week][key];
  saveState();
  renderWifeQuality();
}

function renderHabitsTab() {
  renderMatrix();
  renderAnalytics();
  renderWifeQuality();
  renderChallenges();
  renderWeeklyCards();
}

function toggleFinanceCheck(itemId, dayIdx) {
  if (!state.financeChecks[itemId]) state.financeChecks[itemId] = {};
  if (state.financeChecks[itemId][dayIdx]) {
    delete state.financeChecks[itemId][dayIdx];
  } else {
    state.financeChecks[itemId][dayIdx] = true;
  }
  saveState();
  renderFinanceMatrix();
  renderTodayView();
}

function renderFinanceMatrix() {
  const thead = document.getElementById('finance-matrix-head');
  const tbody = document.getElementById('finance-matrix-body');
  const days = Array.from({ length: 30 }, (_, i) => getDayInfo(i));

  let dateHeaders = '';
  days.forEach((info, i) => {
    const dayNum = i + 1;
    const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
    const isToday = info.iso === new Date().toISOString().slice(0, 10);
    dateHeaders += `
      <th class="py-1.5 px-0.5 text-center font-normal ${borderRight} ${isToday ? 'bg-amber-500/15 text-amber-300 rounded-t' : ''}">
        <div class="text-[10px] font-bold">${info.shortDay}</div>
        <div class="text-[9px] text-surface-600 whitespace-nowrap">${info.faDate.split(' ')[0]}</div>
      </th>
    `;
  });

  thead.innerHTML = `
    <tr class="border-b border-surface-700 text-[11px] text-surface-600">
      <th class="py-2 px-2 sticky right-0 bg-surface-900 z-10 w-72">وضعیت مالی روز</th>
      ${dateHeaders}
      <th class="py-2 px-3 text-center w-28 border-r border-surface-700/60">تعداد کل</th>
    </tr>
  `;

  tbody.innerHTML = '';
  const badges = [];

  FINANCE_ITEMS.forEach(item => {
    const checks = state.financeChecks[item.id] || {};
    const doneCount = Object.keys(checks).length;
    badges.push(`<span class="px-2.5 py-1 rounded-lg bg-surface-850 border border-surface-700 text-slate-200">${item.icon} ${doneCount} روز</span>`);

    let cellsHtml = '';
    days.forEach((info, i) => {
      const dayNum = i + 1;
      const isChecked = !!checks[dayNum];
      const wClass = isChecked ? getWeekClass(dayNum) : '';
      const borderRight = (dayNum === 1 || dayNum === 8 || dayNum === 15 || dayNum === 22 || dayNum === 29) ? 'border-r border-surface-700/60' : '';
      cellsHtml += `
        <td class="py-1.5 px-0.5 text-center ${borderRight}">
          <button onclick="toggleFinanceCheck('${item.id}', ${dayNum})" title="${info.shortDay} ${info.faDate}" class="habit-check ${wClass}">
            ${isChecked ? '✓' : ''}
          </button>
        </td>
      `;
    });

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-surface-850/70 transition-colors';
    tr.innerHTML = `
      <td class="py-2 px-2 sticky right-0 bg-surface-900 z-10">
        <div class="flex items-center gap-2">
          <span class="text-sm">${item.icon}</span>
          <span class="font-medium text-slate-200">${item.name}</span>
        </div>
      </td>
      ${cellsHtml}
      <td class="py-2 px-3 border-r border-surface-700/60 text-center font-mono font-bold text-amber-400">
        ${doneCount} روز
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('finance-summary-badges').innerHTML = badges.join('');

  const saveDays = Object.keys(state.financeChecks['fin_save'] || {}).length;
  const essentialDays = Object.keys(state.financeChecks['fin_under1m'] || {}).length + Object.keys(state.financeChecks['fin_over1m'] || {}).length;
  const wasteDays = Object.keys(state.financeChecks['fin_waste'] || {}).length;
  const totalFinDays = saveDays + essentialDays + wasteDays + Object.keys(state.financeChecks['fin_gas'] || {}).length + Object.keys(state.financeChecks['fin_wife'] || {}).length;
  const saveRate = totalFinDays > 0 ? Math.round((saveDays / totalFinDays) * 100) : 0;

  document.getElementById('finance-analytics-cards').innerHTML = `
    <div class="bg-surface-850 border border-emerald-500/30 rounded-xl p-3">
      <div class="text-[11px] text-surface-600">نرخ روزهای پس‌انداز کامل</div>
      <div class="text-lg font-black text-emerald-400 font-mono mt-0.5">${saveRate}% <span class="text-xs font-normal text-slate-400">(${saveDays} روز)</span></div>
    </div>
    <div class="bg-surface-850 border border-amber-500/30 rounded-xl p-3">
      <div class="text-[11px] text-surface-600">روزهای خرج ضروری</div>
      <div class="text-lg font-black text-amber-400 font-mono mt-0.5">${essentialDays} روز</div>
    </div>
    <div class="bg-surface-850 border border-rose-500/30 rounded-xl p-3">
      <div class="text-[11px] text-surface-600">روزهای خرج الکی</div>
      <div class="text-lg font-black text-rose-400 font-mono mt-0.5">${wasteDays} روز</div>
    </div>
  `;
}

function getTodayIndex() {
  const start = new Date(state.startDate + 'T00:00:00');
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(30, diff));
}

function renderTodayView() {
  const dayIdx = getTodayIndex();
  const dow = new Date().getDay();

  const habitsEl = document.getElementById('today-habits-list');
  habitsEl.innerHTML = '';
  state.habits.filter(h => !h.daysOfWeek || h.daysOfWeek.includes(dow)).forEach(h => {
    const val = state.checks[h.id] && state.checks[h.id][dayIdx];
    const isDone = val === true;
    const isMissed = val === 'missed';
    const btnCls = isDone
      ? 'bg-amber-500 border-amber-400 text-black'
      : (isMissed ? 'bg-red-500/20 border-red-500/60 text-red-400' : 'bg-surface-800 border-surface-600 text-transparent');
    const txtCls = isDone ? 'line-through text-surface-600' : (isMissed ? 'text-red-400/80 line-through' : 'text-slate-200');
    habitsEl.innerHTML += `
      <div onclick="toggleCheck('${h.id}', ${dayIdx}); renderTodayView();" class="flex items-center gap-3 bg-surface-850 border border-surface-700/60 rounded-xl px-3 py-2.5 cursor-pointer select-none">
        <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold shrink-0 ${btnCls}">${isDone ? '✓' : (isMissed ? '✕' : '')}</span>
        <span class="text-xs ${txtCls}">${h.icon} ${h.name}</span>
      </div>
    `;
  });

  const taEl = document.getElementById('today-ta-list');
  taEl.innerHTML = '';
  state.taTasks.forEach(t => {
    const val = state.taChecks[t.id] && state.taChecks[t.id][dayIdx];
    const isDone = val === true;
    const isMissed = val === 'missed';
    const btnCls = isDone
      ? 'bg-indigo-500 border-indigo-400 text-white'
      : (isMissed ? 'bg-red-500/20 border-red-500/60 text-red-400' : 'bg-surface-800 border-surface-600 text-transparent');
    const txtCls = isDone ? 'line-through text-surface-600' : (isMissed ? 'text-red-400/80 line-through' : 'text-slate-200');
    taEl.innerHTML += `
      <div onclick="toggleTaCheck('${t.id}', ${dayIdx}); renderTodayView();" class="flex items-center gap-3 bg-surface-850 border border-surface-700/60 rounded-xl px-3 py-2.5 cursor-pointer select-none">
        <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold shrink-0 ${btnCls}">${isDone ? '✓' : (isMissed ? '✕' : '')}</span>
        <span class="text-xs ${txtCls}">${t.text}</span>
      </div>
    `;
  });

  const finEl = document.getElementById('today-finance-list');
  finEl.innerHTML = '';
  FINANCE_ITEMS.forEach(item => {
    const checked = !!(state.financeChecks[item.id] && state.financeChecks[item.id][dayIdx]);
    finEl.innerHTML += `
      <label class="flex items-center gap-3 bg-surface-850 border border-surface-700/60 rounded-xl px-3 py-2.5 cursor-pointer">
        <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleFinanceCheck('${item.id}', ${dayIdx}); renderTodayView();" class="w-4 h-4 accent-emerald-500 rounded" />
        <span class="text-xs ${checked ? 'line-through text-surface-600' : 'text-slate-200'}">${item.icon} ${item.name}</span>
      </label>
    `;
  });
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `myLife-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function exportCalendarICS() {
  const pad = n => String(n).padStart(2, '0');
  const formatICSDate = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  let events = [];

  (state.promises || []).forEach((p, idx) => {
    if (!p.dueDate) return;
    const dt = p.dueDate.replace(/-/g, '');
    events.push([
      'BEGIN:VEVENT',
      `UID:aliflow-promise-${p.id || idx}@aliflow`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${esc('قول به خودم: ' + p.title)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Reminder',
      'TRIGGER:-PT15H',
      'END:VALARM',
      'END:VEVENT'
    ].join('\r\n'));
  });

  const today = new Date();
  const allClasses = [
    ...(state.classes?.online || []).map(c => ({ ...c, kind: 'آنلاین' })),
    ...(state.classes?.inperson || []).map(c => ({ ...c, kind: 'حضوری' }))
  ];
  allClasses.forEach((c, idx) => {
    const dt = formatICSDate(today);
    events.push([
      'BEGIN:VEVENT',
      `UID:aliflow-class-${c.id || idx}@aliflow`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:${esc(`کلاس ${c.kind}: ${c.name} (${c.time || ''})`)}`,
      'END:VEVENT'
    ].join('\r\n'));
  });

  if (events.length === 0) {
    alert('موردی (قول یا کلاس) برای خروجی تقویم وجود ندارد.');
    return;
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AliFlow OS//myLife//FA',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `AliFlow-Calendar-${new Date().toISOString().slice(0, 10)}.ics`;
  a.click();
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      state = parsed;
      saveState();
      init();
      alert('بکاپ با موفقیت بازیابی شد!');
    } catch {
      alert('فایل بکاپ معتبر نیست!');
    }
  };
  reader.readAsText(file);
}

/* ===== CLOUD SYNC (FIREBASE FIRESTORE) ===== */
const CLOUD_CFG_KEY = 'aliflow_cloud_cfg';

function getCloudConfig() {
  try { return JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || 'null'); } catch { return null; }
}

function updateCloudDot(connected) {
  const dot = document.getElementById('cloud-status-dot');
  if (!dot) return;
  dot.className = `inline-block w-2 h-2 rounded-full mr-1 ${connected ? 'bg-emerald-400' : 'bg-slate-500'}`;
}

function openCloudModal() {
  const cfg = getCloudConfig();
  if (cfg) {
    document.getElementById('cloud-url').value = cfg.url || '';
    document.getElementById('cloud-key').value = cfg.key || '';
  }
  const m = document.getElementById('cloud-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
}

function saveCloudConfig() {
  const url = document.getElementById('cloud-url').value.trim();
  const key = document.getElementById('cloud-key').value.trim();
  if (!url || !key) return;
  localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify({ url, key }));
  closeModal('cloud-modal');
  updateCloudDot(true);
  pushToCloud();
}

async function pushToCloud() {
  const cfg = getCloudConfig();
  if (!cfg || !cfg.url || !cfg.key) return;
  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.url)}/databases/(default)/documents/aliflow_state/ali_main?key=${encodeURIComponent(cfg.key)}`;
    const res = await fetch(endpoint, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          dataJson: { stringValue: JSON.stringify(state) },
          updatedAt: { stringValue: new Date().toISOString() }
        }
      })
    });
    updateCloudDot(res.ok);
  } catch (e) {
    updateCloudDot(false);
  }
}

async function pullFromCloud() {
  const cfg = getCloudConfig();
  if (!cfg || !cfg.url || !cfg.key) return;
  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.url)}/databases/(default)/documents/aliflow_state/ali_main?key=${encodeURIComponent(cfg.key)}`;
    const res = await fetch(endpoint);
    if (!res.ok) {
      updateCloudDot(false);
      return;
    }
    const doc = await res.json();
    const raw = doc?.fields?.dataJson?.stringValue;
    if (raw && raw !== JSON.stringify(state)) {
      state = JSON.parse(raw);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
    }
    updateCloudDot(true);
  } catch (e) {
    updateCloudDot(false);
  }
}

function renderAll() {
  renderPromises();
  renderHabitsTab();
  renderTaTasks();
  renderClasses();
  renderTeachingTasks();
  renderFinanceMatrix();
  renderTodayView();
}

function init() {
  const todayFa = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  document.getElementById('today-date-label').textContent = `امروز: ${todayFa}`;
  renderAll();
  updateCloudDot(!!getCloudConfig());
  pullFromCloud();
  checkOverduePromises();
}

init();
setInterval(() => {
  if (document.visibilityState === 'visible') pullFromCloud();
}, 30000);
