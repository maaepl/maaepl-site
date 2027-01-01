"use strict";
const DATA_KEY = "mayox_pc_data_v1", CFG_KEY = "mayox_pc_cfg_v1", AUTH_KEY = "mayox_pc_auth_v1";
const DEFAULT_PROJECT = "maaepl-attandance";
const DEFAULT_KEY = "AIzaSyBkYF-FfmgZBcICEsiVlG47pYhRpPsrbH0";
const ADMIN_EMAIL = "info@maaepl.com";
const DEV_URL = "device_api_url", DEV_TOKEN = "device_api_token";
const $ = s => document.querySelector(s);
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = v => "₹" + Math.round(Number(v) || 0).toLocaleString("en-IN");
const lakh = v => ((Number(v) || 0) / 100000).toFixed(2) + " lakh";
const pct1 = v => (Number(v) || 0).toFixed(1) + "%";
const pad2 = n => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth()+1) + "-" + pad2(d.getDate()); };
const thisMonth = () => today().slice(0, 7);
const isPastMonth = m => m < thisMonth();
const monthEnd = m => { const [y, mo] = m.split("-").map(Number); return m + "-" + pad2(new Date(y, mo, 0).getDate()); };
const shiftMonth = (m, d) => { const [y, mo] = m.split("-").map(Number); const x = new Date(y, mo - 1 + d, 1); return x.getFullYear() + "-" + pad2(x.getMonth()+1); };
const shiftDay = (s, d) => { const x = new Date(s + "T00:00:00"); x.setDate(x.getDate() + d); return x.getFullYear() + "-" + pad2(x.getMonth()+1) + "-" + pad2(x.getDate()); };
const val = id => { const e = document.getElementById(id); return e ? e.value : ""; };
const num = id => parseFloat(val(id));
const checked = id => { const e = document.getElementById(id); return !!(e && e.checked); };
const setVal = (id, v) => { const e = document.getElementById(id); if (e) e.value = v; };
const fmtDate = v => {
  const m = String(v || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? m[3] + "-" + m[2] + "-" + m[1] : String(v || "");
};
const parseDate = v => {
  const s = String(v || "").trim();
  let m = s.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (m) return m[3] + "-" + m[2] + "-" + m[1];
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? s : "";
};
function dateFieldHtml(id, iso, label) {
  return `<label>${esc(label || "Date (DD-MM-YYYY)")}</label><div class="date-row">
    <input id="${id}" class="date-text" value="${esc(fmtDate(iso))}" placeholder="DD-MM-YYYY" data-iso="${esc(iso || "")}">
    <button type="button" class="btn ghost sm" data-act="pickDate" data-target="${id}">Calendar</button>
    <input id="${id}_native" type="date" class="date-native" value="${esc(iso || "")}"></div>`;
}
function dateVal(id) {
  const el = document.getElementById(id); if (!el) return "";
  const iso = parseDate(el.value);
  if (iso) { el.dataset.iso = iso; return iso; }
  return el.dataset.iso || "";
}

const K256 = [
0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
const rr = (x, n) => ((x >>> n) | (x << (32 - n))) >>> 0;
function sha256(str) {
  const input = new TextEncoder().encode(String(str));
  const len = input.length, total = Math.ceil((len + 9) / 64) * 64;
  const buf = new Uint8Array(total);
  buf.set(input); buf[len] = 0x80;
  const bits = len * 8, hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
  buf[total-8]=(hi>>>24)&255; buf[total-7]=(hi>>>16)&255; buf[total-6]=(hi>>>8)&255; buf[total-5]=hi&255;
  buf[total-4]=(lo>>>24)&255; buf[total-3]=(lo>>>16)&255; buf[total-2]=(lo>>>8)&255; buf[total-1]=lo&255;
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const w = new Uint32Array(64);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = ((buf[off+4*i]<<24)|(buf[off+4*i+1]<<16)|(buf[off+4*i+2]<<8)|buf[off+4*i+3])>>>0;
    for (let i = 16; i < 64; i++) {
      const s0 = rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)>>>0;
    }
    let [a,b,c,d,e,f,g,h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rr(e,6)^rr(e,11)^rr(e,25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K256[i] + w[i]) >>> 0;
      const S0 = rr(a,2)^rr(a,13)^rr(a,22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
    }
    H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
    H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
  }
  return H.map(x => x.toString(16).padStart(8, "0")).join("");
}

function defaults() {
  return { employees: [], attendance: [], advances: [], deductions: [], travelExpenses: [], payments: [], leaveRequests: [], sales: [], salesTargets: [], monthlySales: [],
    settings: { leaves_per_year: "10", saturday_working: "1", sunday_working: "0", admin_hash: "", [DEV_URL]: "", [DEV_TOKEN]: "" } };
}
function loadState() {
  try {
    const d = JSON.parse(localStorage.getItem(DATA_KEY));
    if (d && Array.isArray(d.employees)) {
      d.attendance = d.attendance || []; d.advances = d.advances || [];
      d.deductions = d.deductions || [];       d.travelExpenses = d.travelExpenses || []; d.payments = d.payments || []; d.leaveRequests = d.leaveRequests || []; d.sales = d.sales || [];
      d.salesTargets = d.salesTargets || []; d.monthlySales = d.monthlySales || [];
      d.employees.forEach(e => {
        e.ratePerKm = Math.max(0, Number(e.ratePerKm)||0);
        e.yearlyLeave = Math.max(0, Number(e.yearlyLeave)||10);
        e.sickLeave = Math.max(0, Number(e.sickLeave)||0);
        e.paidLeave = Math.max(0, Number(e.paidLeave)||0);
      });
      (d.travelExpenses || []).forEach(t => {
        t.payment = Math.max(0, Number(t.payment)||0);
        t.paymentDate = String(t.paymentDate || "");
      });
      (d.payments || []).forEach(p => { p.salaryPaidAmount = Math.max(0, Number(p.salaryPaidAmount)||0); });
      (d.sales || []).forEach(s => {
        s.paidAmount = Math.max(0, Number(s.paidAmount)||0);
        s.paidDate = String(s.paidDate || "");
      });
      d.settings = Object.assign(defaults().settings, d.settings || {});
      return d;
    }
  } catch (e) {}
  return defaults();
}
function loadJson(k, f) { try { return Object.assign(f, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return f; } }
let S = loadState();
let cfg = loadJson(CFG_KEY, { projectId: DEFAULT_PROJECT, apiKey: DEFAULT_KEY });
let auth = loadJson(AUTH_KEY, { adminUnlocked: false, adminEmail: ADMIN_EMAIL, idToken: "", refreshToken: "", tokenTs: 0 });
let tab = "Dashboard", selectedDate = today(), reportMonth = thisMonth();
let editingId = null, editingSales = null, editingTravel = null, editingAdvance = null, empSearch = "", deviceResult = "", toastTimer = null, busy = 0;
let salesViewMonth = thisMonth(), salesViewPeriod = "QUARTERLY", salesViewEmployeeId = null;
let editingTarget = null, editingMonthly = null, travelViewEmployeeId = null;
function saveState() { localStorage.setItem(DATA_KEY, JSON.stringify(S)); }
function saveCfg() { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
function saveAuth() { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); }
let cloudRev = Number(localStorage.getItem(DATA_KEY + "_rev") || "0") || 0;
let cloudUpdatedAt = Number(localStorage.getItem(DATA_KEY + "_updated_at") || "0") || 0;
function saveRev() { localStorage.setItem(DATA_KEY + "_rev", String(cloudRev)); localStorage.setItem(DATA_KEY + "_updated_at", String(cloudUpdatedAt)); }
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.style.display = "block";
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.style.display = "none"; }, 3200);
}
function status(kind) { $("#syncDot").className = "dot " + (kind || ""); }

function employees() { return S.employees.slice().sort((a,b) => String(a.name).localeCompare(String(b.name), undefined, {sensitivity:"base"})); }
function employeeByCode(code) { return S.employees.find(e => String(e.code).toLowerCase() === String(code).trim().toLowerCase()) || null; }
function freeCode(code, exceptId = -1) {
  let r = String(code || "").trim().toUpperCase();
  if (!r) r = "EMP" + ((S.employees.reduce((m,e) => Math.max(m, e.id), 0) || 0) + 1);
  let n = 1;
  while (S.employees.some(e => e.code.toLowerCase() === r.toLowerCase() && e.id !== exceptId)) { r = String(code).trim().toUpperCase() + n; n++; }
  return r;
}
function addEmployee(name, salary, code, password, d, j, pan, bank, pf, ratePerKm, yearlyLeave, sickLeave, paidLeave) {
  const id = (S.employees.reduce((m,e) => Math.max(m,e.id), 0) || 0) + 1;
  S.employees.push({ id, name: String(name).trim(), salary: Number(salary) || 0, code: freeCode(code), password,
    designation: String(d||"").trim(), joiningDate: String(j||"").trim(), pan: String(pan||"").trim().toUpperCase(),
    bankAccount: String(bank||"").trim(), pfAccount: String(pf||"").trim().toUpperCase(),
    ratePerKm: Math.max(0, Number(ratePerKm)||0), yearlyLeave: Math.max(0, Number(yearlyLeave)||10),
    sickLeave: Math.max(0, Number(sickLeave)||0), paidLeave: Math.max(0, Number(paidLeave)||0) });
  return id;
}
function updateEmployee(id, name, salary, code, password, d, j, pan, bank, pf, ratePerKm, yearlyLeave, sickLeave, paidLeave) {
  const e = S.employees.find(x => x.id === id); if (!e) return;
  e.name = String(name).trim(); e.salary = Number(salary) || 0; e.code = freeCode(code, id);
  if (password) e.password = password;
  e.designation = String(d||"").trim(); e.joiningDate = String(j||"").trim();
  e.pan = String(pan||"").trim().toUpperCase(); e.bankAccount = String(bank||"").trim();
  e.pfAccount = String(pf||"").trim().toUpperCase();
  e.ratePerKm = Math.max(0, Number(ratePerKm)||0);
  e.yearlyLeave = Math.max(0, Number(yearlyLeave)||10);
  e.sickLeave = Math.max(0, Number(sickLeave)||0);
  e.paidLeave = Math.max(0, Number(paidLeave)||0);
  recalcTravelForEmployee(id);
}
function rateFor(id) { const e = S.employees.find(x => x.id === id); return Math.max(0, Number(e && e.ratePerKm)||0); }
function recalcTravelForEmployee(id) {
  const rate = rateFor(id);
  (S.travelExpenses || []).filter(t => t.employeeId === id).forEach(t => {
    t.ratePerKm = rate;
    t.travelAmount = t.totalKm * rate;
    t.travelExpense = t.travelAmount + t.hotelExpense + t.foodExpense + t.customHeadAmount;
  });
}
function deleteEmployee(id) {
  S.employees = S.employees.filter(e => e.id !== id);
  S.attendance = S.attendance.filter(a => a.employeeId !== id);
  S.leaveRequests = (S.leaveRequests||[]).filter(r => r.employeeId !== id);
  S.advances = S.advances.filter(a => a.employeeId !== id);
  S.deductions = S.deductions.filter(d => d.employeeId !== id);
  S.travelExpenses = (S.travelExpenses || []).filter(t => t.employeeId !== id);
  S.payments = (S.payments || []).filter(p => p.employeeId !== id);
  S.sales = S.sales.filter(s => s.employeeId !== id);
}
function attendanceOn(date) { const m = {}; S.attendance.filter(a => a.date === date).forEach(a => m[a.employeeId] = a.status); return m; }
function attendanceFor(id, from, to) { return S.attendance.filter(a => a.employeeId === id && a.date >= from && a.date <= to).sort((a,b) => a.date.localeCompare(b.date)); }
function setAttendance(id, date, st) {
  S.attendance = S.attendance.filter(a => !(a.employeeId === id && a.date === date));
  if (st !== "CLEAR") S.attendance.push({ employeeId: id, date, status: st });
}
function advancesFor(id) { return S.advances.filter(a => a.employeeId === id).sort((a,b) => a.date.localeCompare(b.date)); }
function totalAdvance(id) { return advancesFor(id).reduce((s,a) => s + (a.amount||0), 0); }
function addAdvance(id, date, amount, note, cut, type) {
  const nid = (S.advances.reduce((m,a) => Math.max(m,a.id), 0) || 0) + 1;
  S.advances.push({ id: nid, employeeId: id, date: String(date).trim(), amount: Number(amount)||0,
    note: String(note||"").trim(), monthlyCut: type === "TRAVEL" ? 0 : (Number(cut)||0),
    type: type === "TRAVEL" ? "TRAVEL" : "SALARY" });
  rebuildDeductions(id);
}
function updateAdvance(id, empId, date, amount, note, cut, type) {
  const a = (S.advances || []).find(x => x.id === id);
  if (!a) return;
  a.employeeId = empId; a.date = String(date).trim(); a.amount = Number(amount)||0;
  a.note = String(note||"").trim();
  a.monthlyCut = type === "TRAVEL" ? 0 : (Number(cut)||0);
  a.type = type === "TRAVEL" ? "TRAVEL" : "SALARY";
  rebuildDeductions(empId);
}
function deleteAdvance(id) { const a = S.advances.find(x => x.id === id); S.advances = S.advances.filter(x => x.id !== id); if (a) rebuildDeductions(a.employeeId); }
function deductionsFor(id) { return S.deductions.filter(d => d.employeeId === id).sort((a,b) => a.month.localeCompare(b.month)); }
function deductionRow(id, month) { return S.deductions.find(d => d.employeeId === id && d.month === month) || null; }
function hasManualDeduction(id, month) { const d = deductionRow(id, month); return !!(d && d.manual); }
function setManualDeduction(id, month, amount) {
  const d = deductionRow(id, month);
  if (d) { d.amount = Math.max(0, Number(amount)||0); d.manual = true; }
  else S.deductions.push({ employeeId: id, month, amount: Math.max(0, Number(amount)||0), manual: true });
}
function clearManualDeduction(id, month) { S.deductions = S.deductions.filter(d => !(d.employeeId === id && d.month === month && d.manual)); }
function computeDeduction(id, month, advances) {
  const row = deductionRow(id, month); if (row && row.manual) return;
  const end = monthEnd(month), active = advances.filter(a => a.date <= end);
  if (!active.length) return;
  const given = active.reduce((s,a) => s + a.amount, 0);
  const cutBefore = deductionsFor(id).filter(d => d.month < month).reduce((s,d) => s + d.amount, 0);
  const balance = Math.max(0, given - cutBefore);
  const full = active.some(a => !(a.monthlyCut > 0));
  const perMonth = active.reduce((s,a) => s + Math.max(0, a.monthlyCut||0), 0);
  const cut = balance <= 0 ? 0 : (full ? balance : Math.min(balance, perMonth));
  if (row) { row.amount = cut; row.manual = false; }
  else S.deductions.push({ employeeId: id, month, amount: cut, manual: false });
}
function advanceCut(id, month) {
  const row = deductionRow(id, month); if (row && row.manual) return row.amount;
  const adv = advancesFor(id); if (!adv.length) return 0;
  const first = adv.reduce((m,a) => !m || a.date.slice(0,7) < m ? a.date.slice(0,7) : m, "");
  if (!/^\d{4}-\d{2}$/.test(first)) return 0;
  let cur = first, guard = 0;
  while (cur <= month && guard++ < 600) { if (!deductionRow(id, cur)) computeDeduction(id, cur, adv); cur = shiftMonth(cur, 1); }
  const r = deductionRow(id, month); return r ? r.amount : 0;
}
function advanceBalanceThrough(id, month) {
  const end = monthEnd(month);
  const given = advancesFor(id).filter(a => a.date <= end).reduce((s,a) => s + a.amount, 0);
  const cut = deductionsFor(id).filter(d => d.month <= month).reduce((s,d) => s + d.amount, 0);
  return Math.max(0, given - cut);
}
function rebuildDeductions(id) {
  S.deductions = S.deductions.filter(d => !(d.employeeId === id && !d.manual));
  if (!advancesFor(id).length) return;
  advanceCut(id, thisMonth());
}
function travelRow(id, month) { return (S.travelExpenses || []).find(t => t.employeeId === id && t.month === month) || null; }
function travelFor(id) { return (S.travelExpenses || []).filter(t => t.employeeId === id).sort((a,b) => a.month.localeCompare(b.month)); }
function travelAmountOf(km, rate) { return Math.max(0, Number(km)||0) * Math.max(0, Number(rate)||0); }
function travelForMonth(id, month) { const t = travelRow(id, month); return t ? Number(t.travelExpense) || 0 : 0; }
function setTravelExpense(id, month, km, hotel, food, headName, headAmount, payment, paymentDate) {
  const t = travelRow(id, month);
  const d = {
    employeeId: id, month,
    totalKm: Math.max(0, Number(km)||0), ratePerKm: rateFor(id),
    hotelExpense: Math.max(0, Number(hotel)||0), foodExpense: Math.max(0, Number(food)||0),
    customHeadName: String(headName||"").trim(), customHeadAmount: Math.max(0, Number(headAmount)||0),
    payment: t ? Math.max(0, Number(t.payment)||0) : 0,
    paymentDate: t ? String(t.paymentDate||"") : ""
  };
  if (payment !== undefined) d.payment = Math.max(0, Number(payment)||0);
  if (paymentDate !== undefined) d.paymentDate = String(paymentDate||"").trim();
  d.travelAmount = d.totalKm * d.ratePerKm;
  d.travelExpense = d.travelAmount + d.hotelExpense + d.foodExpense + d.customHeadAmount;
  if (t) Object.assign(t, d);
  else { S.travelExpenses = S.travelExpenses || []; S.travelExpenses.push(d); }
}
function deleteTravelExpense(id, month) { S.travelExpenses = (S.travelExpenses || []).filter(t => !(t.employeeId === id && t.month === month)); }
function paymentRow(id, month) { return (S.payments || []).find(p => p.employeeId === id && p.month === month) || null; }
function financialYearRange(month) {
  const [y, mo] = String(month||"").split("-").map(Number);
  const start = mo >= 7 ? y : y - 1;
  return [start + "-07", (start + 1) + "-06"];
}
function fySalaryPaid(id, month) {
  const [from, to] = financialYearRange(month);
  return (S.payments || []).filter(p => p.employeeId === id && p.month >= from && p.month <= to)
    .reduce((s, p) => s + (Math.max(0, Number(p.salaryPaidAmount)) || 0), 0);
}
function savePaidDates(id, month, salaryDate, reimbDate, salaryAmount) {
  const p = paymentRow(id, month);
  const d = { employeeId: id, month,
    salaryPaidDate: String(salaryDate||"").trim(), reimbursementPaidDate: String(reimbDate||"").trim(),
    salaryPaidAmount: salaryAmount !== undefined ? Math.max(0, Number(salaryAmount)||0) : (p ? Math.max(0, Number(p.salaryPaidAmount)||0) : 0) };
  if (p) Object.assign(p, d);
  else { S.payments = S.payments || []; S.payments.push(d); }
}
function refreshTravelPreview() {
  const empEl = $("#teEmp");
  const rate = rateFor(empEl ? Number(empEl.value) : -1);
  const amount = travelAmountOf(num("teKm"), rate);
  const total = amount + (num("teHotel")||0) + (num("teFood")||0) + (num("teHeadAmount")||0);
  setVal("teTravelAmount", money(amount));
  setVal("teTravelTotal", money(total));
  const lbl = $("#teRateLabel"); if (lbl) lbl.textContent = money(rate);
}
function setting(k, dflt) { const v = S.settings[k]; return v == null || v === "" ? dflt : v; }
function putSetting(k, v) { S.settings[k] = String(v); }
let pendingAttendanceChange = null;
function attendanceLocked() { return setting("attendance_lock", "1") === "1"; }
function askAttendancePassword(existing, fn) {
  if (!existing || !attendanceLocked()) { fn(); return; }
  pendingAttendanceChange = fn;
  $("#passModal").hidden = false;
  $("#passInput").value = "";
  $("#passInput").focus();
}
function statusText(s) { return s === "PRESENT" ? "Present" : s === "ABSENT" ? "Absent" : s === "SICK_LEAVE" ? "Sick Leave" : s === "PAID_LEAVE" ? "Paid Leave" : s === "LEAVE" ? "Leave" : "Present (auto)"; }
function statusBadge(s) {
  const cls = s === "PRESENT" ? "present" : s === "ABSENT" ? "absent" : isLeaveStatus(s) ? "leave" : "none";
  return `<span class="badge ${cls}">${esc(statusText(s))}</span>`;
}
const LEAVE_TYPES = [["SICK_LEAVE","Sick Leave"],["LEAVE","Leave"],["PAID_LEAVE","Paid Leave"]];
const isLeaveStatus = s => s === "LEAVE" || s === "SICK_LEAVE" || s === "PAID_LEAVE";
function leaveUsed(id, year, type, exceptDate) {
  const from = year + "-01-01", to = year + "-12-31";
  return S.attendance.filter(a => a.employeeId === id && a.status === type && a.date >= from && a.date <= to && a.date !== exceptDate).length
    + (S.leaveRequests||[]).filter(r => r.employeeId === id && r.leaveType === type && r.status === "PENDING" && r.date >= from && r.date <= to && r.date !== exceptDate).length;
}
function sickLeaveUsed(id, year) { return leaveUsed(id, year, "SICK_LEAVE"); }
function leaveOptionsEnabled(emp) { return !!(emp && Number(emp.yearlyLeave) > 0 && Number(emp.sickLeave) > 0 && Number(emp.paidLeave) > 0); }
function leaveQuotaFor(id, type) {
  const emp = S.employees.find(e => e.id === id);
  if (!emp) return type === "LEAVE" ? quota() : 0;
  if (type === "LEAVE") return quotaFor(emp);
  if (type === "SICK_LEAVE") return Math.max(0, Number(emp.sickLeave)||0);
  if (type === "PAID_LEAVE") return Math.max(0, Number(emp.paidLeave)||0);
  return 0;
}
function workingDatesForLeave(start, days) {
  const out = [], d = new Date(start + "T00:00:00");
  let guard = 0;
  while (out.length < days && guard < 400) {
    const day = d.getDay();
    if ((day === 6 && satOn()) || (day === 0 && sunOn()) || (day !== 0 && day !== 6)) {
      out.push(d.getFullYear() + "-" + pad2(d.getMonth()+1) + "-" + pad2(d.getDate()));
    }
    d.setDate(d.getDate() + 1);
    guard++;
  }
  return out;
}
function leaveRangeFor(start, days) {
  const working = workingDatesForLeave(start, days);
  if (!working.length) return [];
  const out = [], d = new Date(working[0] + "T00:00:00"), last = new Date(working[working.length-1] + "T00:00:00");
  while (d <= last) {
    out.push(d.getFullYear() + "-" + pad2(d.getMonth()+1) + "-" + pad2(d.getDate()));
    d.setDate(d.getDate() + 1);
  }
  return out;
}
function applyLeave(id, date, days, type) {
  const n = Number(days) || 0;
  if (!(n >= 1)) return "Leave ke din sahi bharein";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return "Leave date sahi bharein";
  const working = workingDatesForLeave(date, n);
  if (working.length < n) return "Itne working din available nahi hain";
  const dates = leaveRangeFor(date, n);
  const q = leaveQuotaFor(id, type);
  if (q <= 0) return "Admin ne ye leave set nahi ki hai";
  const byYear = {};
  working.forEach(dt => { const y = dt.slice(0,4); byYear[y] = (byYear[y]||0) + 1; });
  for (const y in byYear) {
    if (leaveUsed(id, y, type) + byYear[y] > q) {
      return type === "SICK_LEAVE" ? "Sick leave balance kam hai"
        : type === "PAID_LEAVE" ? "Paid leave balance kam hai" : "Leave balance kam hai";
    }
  }
  S.leaveRequests = S.leaveRequests || [];
  dates.forEach(dt => {
    const ex = S.leaveRequests.find(r => r.employeeId === id && r.date === dt && r.status === "PENDING");
    if (ex) { ex.leaveType = type; ex.appliedOn = today(); }
    else S.leaveRequests.push({ employeeId: id, date: dt, leaveType: type, status: "PENDING", appliedOn: today() });
  });
  return "";
}
function decideLeave(idx, approve) {
  const r = (S.leaveRequests||[])[idx]; if (!r) return "Request nahi mila";
  if (approve) {
    const year = String(r.date || "").slice(0, 4);
    if (leaveUsed(r.employeeId, year, r.leaveType, r.date) >= leaveQuotaFor(r.employeeId, r.leaveType)) {
      return "Leave limit ho chuki hai — pehle quota badlein ya request reject karein";
    }
    setAttendance(r.employeeId, r.date, r.leaveType);
  }
  r.status = approve ? "APPROVED" : "REJECTED";
  return "";
}
function markAttendance(id, date, st) {
  setAttendance(id, date, st);
  return st;
}
function quotaFor(emp) { return emp ? Math.max(0, Number(emp.yearlyLeave)||0) : quota(); }

function salesRecord(id, month) { return (S.sales || []).find(s => s.employeeId === id && s.month === month) || null; }
function setSales(id, month, target, achieved, base, paidAmount, paidDate) {
  const r = salesRecord(id, month);
  const paid = paidAmount !== undefined ? Math.max(0, Number(paidAmount)||0) : (r ? Math.max(0, Number(r.paidAmount)||0) : 0);
  const pDate = paidDate !== undefined ? String(paidDate||"").trim() : (r ? String(r.paidDate||"") : "");
  if (r) { r.target = target; r.achieved = achieved; r.baseCommission = base; r.paidAmount = paid; r.paidDate = pDate; }
  else S.sales.push({ employeeId: id, month, target, achieved, baseCommission: base, paidAmount: paid, paidDate: pDate });
}
function deleteSales(id, month) { S.sales = (S.sales || []).filter(s => !(s.employeeId === id && s.month === month)); }
function achievementPct(target, achieved) { return target > 0 ? Math.max(0, achieved||0) / target * 100 : 0; }
function salesCommission(r) { return r.target > 0 ? Math.max(0, r.baseCommission||0) * Math.max(0, r.achieved||0) / r.target : 0; }
function quarterEnd(month) { const [y, mo] = month.split("-").map(Number); return y + "-" + pad2(Math.floor((mo-1)/3)*3+3); }
function quarterLabel(month) {
  const e = quarterEnd(month), s = shiftMonth(e, -2);
  return "Q" + (Math.floor((Number(s.slice(5))-1)/3)+1) + " " + s.slice(0,4) + " (" + s + " to " + e + ")";
}
const PERIODS = ["MONTHLY", "QUARTERLY", "YEARLY"];
const periodLabel = p => p === "QUARTERLY" ? "Quarterly (3 mahine)" : p === "YEARLY" ? "Yearly (12 mahine)" : "Monthly (1 mahina)";
function periodRange(month, period) {
  if (period === "QUARTERLY") { const e = quarterEnd(month); return [shiftMonth(e, -2), e]; }
  if (period === "YEARLY") return [month.slice(0,4) + "-01", month.slice(0,4) + "-12"];
  return [month, month];
}
const periodEnd = (month, period) => periodRange(month, period)[1];
function periodTitle(month, period) {
  const [s, e] = periodRange(month, period);
  return period === "QUARTERLY" ? quarterLabel(month) : period === "YEARLY" ? "Year " + month.slice(0,4) + " (" + s + " to " + e + ")" : month;
}
function targetFor(id) { return (S.salesTargets || []).find(t => t.employeeId === id) || null; }
function setTarget(id, period, target, base) {
  const t = targetFor(id);
  if (t) { t.period = period; t.target = target; t.baseCommission = base; }
  else S.salesTargets.push({ employeeId: id, period, target, baseCommission: base });
}
function deleteTarget(id) { S.salesTargets = (S.salesTargets || []).filter(t => t.employeeId !== id); }
function monthlySaleFor(id, month) { return (S.monthlySales || []).find(m => m.employeeId === id && m.month === month) || null; }
function setMonthlySale(id, month, amount) {
  const m = monthlySaleFor(id, month);
  if (m) m.amount = amount;
  else S.monthlySales.push({ employeeId: id, month, amount });
}
function deleteMonthlySale(id, month) { S.monthlySales = (S.monthlySales || []).filter(m => !(m.employeeId === id && m.month === month)); }
function periodTotal(id, month, period) {
  const [from, to] = periodRange(month, period);
  return (S.monthlySales || []).filter(m => m.employeeId === id && m.month >= from && m.month <= to).reduce((s,m) => s + m.amount, 0);
}

function workingDays(month, sat, sun) {
  const [y, m] = month.split("-").map(Number), out = [];
  for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) {
    const day = new Date(y, m-1, d).getDay();
    if ((day === 6 && sat) || (day === 0 && sun) || (day !== 0 && day !== 6)) out.push(y + "-" + pad2(m) + "-" + pad2(d));
  }
  return out;
}
function leaveBalance(id, year, q) {
  return Math.max(0, q - attendanceFor(id, year + "-01-01", year + "-12-31").filter(a => a.status === "LEAVE").length);
}
function monthlyRow(emp, month, sat, sun, quota) {
  const days = workingDays(month, sat, sun), inMonth = new Set(days);
  const recs = attendanceFor(emp.id, month + "-01", monthEnd(month)).filter(a => inMonth.has(a.date));
  const absent = recs.filter(a => a.status === "ABSENT").length;
  const leave = recs.filter(a => isLeaveStatus(a.status)).length;
  const sickInMonth = recs.filter(a => a.status === "SICK_LEAVE").length;
  const paidInMonth = recs.filter(a => a.status === "PAID_LEAVE").length;
  const leaveOnly = recs.filter(a => a.status === "LEAVE").length;
  const beforeEnd = shiftMonth(month, -1);
  const q = quotaFor(emp);
  const earlier = attendanceFor(emp.id, month.slice(0,4) + "-01", monthEnd(beforeEnd));
  const available = Math.max(0, q - earlier.filter(a => a.status === "LEAVE").length);
  const sickAvailable = Math.max(0, Math.max(0, Number(emp.sickLeave)||0) - earlier.filter(a => a.status === "SICK_LEAVE").length);
  const paidAvailable = Math.max(0, Math.max(0, Number(emp.paidLeave)||0) - earlier.filter(a => a.status === "PAID_LEAVE").length);
  const quotaPaid = Math.min(leaveOnly, available);
  const sickPaid = Math.min(sickInMonth, sickAvailable);
  const paidPaid = Math.min(paidInMonth, paidAvailable);
  let leaveRemain = available - quotaPaid, paidRemain = paidAvailable - paidPaid, sickRemain = sickAvailable - sickPaid;
  let coveredAbsent = 0;
  for (let i = 0; i < absent; i++) {
    if (leaveRemain > 0) { coveredAbsent++; leaveRemain--; }
    else if (paidRemain > 0) { coveredAbsent++; paidRemain--; }
    else if (sickRemain > 0) { coveredAbsent++; sickRemain--; }
  }
  const paid = quotaPaid + sickPaid + paidPaid + coveredAbsent, unpaid = leave - quotaPaid - sickPaid - paidPaid;
  const liveMonth = month >= thisMonth();
  const present = liveMonth ? recs.filter(a => a.status === "PRESENT").length : days.length - absent - leave;
  const perDay = days.length ? emp.salary / days.length : 0;
  const salary = perDay * Math.max(0, present + paid);
  const cut = advanceCut(emp.id, month);
  const travel = travelForMonth(emp.id, month);
  const cfg = targetFor(emp.id);
  let commission = 0;
  if (cfg && cfg.target > 0) {
    if (month === periodEnd(month, cfg.period)) {
      commission = Math.max(0, cfg.baseCommission || 0) * periodTotal(emp.id, month, cfg.period) / cfg.target;
    }
  } else {
    const rec = salesRecord(emp.id, month);
    commission = rec ? salesCommission(rec) : 0;
  }
  return { employee: emp, workingDays: days.length, present, paidLeave: paid, unpaidLeave: unpaid,
    absent, perDay, salary, advanceCut: cut, commission, travelExpense: travel, payable: Math.max(0, salary - cut) };
}
function satOn() { return setting("saturday_working", "1") === "1"; }
function sunOn() { return setting("sunday_working", "0") === "1"; }
function quota() { const n = parseInt(setting("leaves_per_year", "10"), 10); return isNaN(n) ? 10 : n; }

function docUrl() {
  const p = encodeURIComponent((cfg.projectId || DEFAULT_PROJECT).trim());
  const k = encodeURIComponent((cfg.apiKey || DEFAULT_KEY).trim());
  return "https://firestore.googleapis.com/v1/projects/" + p + "/databases/(default)/documents/office/mayox-attendance?key=" + k;
}
function exportJson() {
  return JSON.stringify({
    employees: S.employees.map(e => ({ id:e.id, name:e.name, salary:e.salary, code:e.code, password:e.password,
      designation:e.designation||"", joining_date:e.joiningDate||"", pan:e.pan||"",
      bank_account:e.bankAccount||"", pf_account:e.pfAccount||"", rate_per_km:e.ratePerKm||0,
      yearly_leave:e.yearlyLeave||10, sick_leave:e.sickLeave||0, paid_leave:e.paidLeave||0,
      travel_allowance_enabled:!!e.travelAllowanceEnabled })),
    attendance: S.attendance.map(a => ({ employee_id:a.employeeId, date:a.date, status:a.status })),
    advances: S.advances.map(a => ({ employee_id:a.employeeId, date:a.date, amount:a.amount,
      note:a.note||"", monthly_cut:a.monthlyCut||0, type:a.type||"SALARY" })),
    deductions: S.deductions.map(d => ({ employee_id:d.employeeId, month:d.month, amount:d.amount, manual:!!d.manual })),
    travel_expenses: (S.travelExpenses||[]).map(t => ({ employee_id:t.employeeId, month:t.month,
      total_km:t.totalKm, rate_per_km:t.ratePerKm, travel_amount:t.travelAmount, hotel_expense:t.hotelExpense,
      food_expense:t.foodExpense, travel_expense:t.travelExpense, custom_head_name:t.customHeadName||"",
      custom_head_amount:t.customHeadAmount, advance:t.advance||0, advance_note:t.advanceNote||"",
      payment:t.payment||0, payment_date:t.paymentDate||"" })),
    payments: (S.payments||[]).map(p => ({ employee_id:p.employeeId, month:p.month,
      salary_paid_date:p.salaryPaidDate||"", reimbursement_paid_date:p.reimbursementPaidDate||"",
      salary_paid_amount:p.salaryPaidAmount||0 })),
    leave_requests: (S.leaveRequests||[]).map(r => ({ employee_id:r.employeeId, date:r.date,
      leave_type:r.leaveType, status:r.status, applied_on:r.appliedOn||"" })),
    sales: (S.sales||[]).map(s => ({ employee_id:s.employeeId, month:s.month, target:s.target,
      achieved:s.achieved, base_commission:s.baseCommission, paid_amount:s.paidAmount||0,
      paid_date:s.paidDate||"" })),
    sales_targets: (S.salesTargets||[]).map(t => ({ employee_id:t.employeeId, period:t.period,
      target:t.target, base_commission:t.baseCommission })),
    monthly_sales: (S.monthlySales||[]).map(m => ({ employee_id:m.employeeId, month:m.month, amount:m.amount })),
    settings: Object.assign({}, S.settings),
    rev: cloudRev, updated_at: cloudUpdatedAt
  });
}
function importJson(text) {
  const r = JSON.parse(text);
  const rv = Number(r.rev) || 0;
  if (rv > cloudRev) { cloudRev = rv; cloudUpdatedAt = Number(r.updated_at) || cloudUpdatedAt; saveRev(); }
  const prevById = {}, prevByCode = {};
  (S.employees || []).forEach(p => {
    prevById[p.id] = p;
    if (p.code) prevByCode[String(p.code).trim().toLowerCase()] = p;
  });
  const prevTravelKeys = new Set((S.advances||[]).filter(a => a.type === "TRAVEL")
    .map(a => a.employeeId + "|" + a.date + "|" + a.amount));
  const people = (r.employees||[]).map((o,i) => {
    const id = Number(o.id)||i+1;
    const prev = prevById[id] || prevByCode[String(o.code||"").trim().toLowerCase()] || null;
    return { id, name:o.name||"", salary:Number(o.salary)||0,
      code:o.code||"", password:o.password || (prev && prev.password) || "", designation:o.designation||"", joiningDate:o.joining_date||"",
      pan:o.pan||"", bankAccount:o.bank_account||"", pfAccount:o.pf_account||"",
      ratePerKm: Math.max(0, Number(o.rate_per_km)||0), yearlyLeave: Math.max(0, Number(o.yearly_leave)||10),
      sickLeave: Math.max(0, Number(o.sick_leave)||0), paidLeave: Math.max(0, Number(o.paid_leave)||0),
      travelAllowanceEnabled: !!o.travel_allowance_enabled || !!(prev && prev.travelAllowanceEnabled) };
  });
  const rateById = {};
  people.forEach(p => { rateById[p.id] = p.ratePerKm; });
  const marks = (r.attendance||[]).map(o => ({ employeeId:Number(o.employee_id), date:o.date||"", status:o.status||"" }));
  const adv = (r.advances||[]).map((o,i) => {
    const eid = Number(o.employee_id), dt = o.date||"", amt = Number(o.amount)||0;
    const typ = o.type||"SALARY";
    return { id:i+1, employeeId:eid, date:dt,
      amount:amt, note:o.note||"", monthlyCut:Number(o.monthly_cut)||0,
      type: (typ === "SALARY" && prevTravelKeys.has(eid + "|" + dt + "|" + amt)) ? "TRAVEL" : typ };
  });
  const ded = (r.deductions||[]).map(o => ({ employeeId:Number(o.employee_id), month:o.month||"",
    amount:Number(o.amount)||0, manual:!!o.manual }));
  const trav = (r.travel_expenses||[]).map(o => {
    const totalKm = Math.max(0, Number(o.total_km)||0);
    const rowRate = Math.max(0, Number(o.rate_per_km)||0);
    const ratePerKm = rowRate > 0 ? rowRate : Math.max(0, Number(rateById[Number(o.employee_id)])||0);
    const hotelExpense = Math.max(0, Number(o.hotel_expense)||0), foodExpense = Math.max(0, Number(o.food_expense)||0);
    const customHeadAmount = Math.max(0, Number(o.custom_head_amount)||0);
    const travelAmount = Object.prototype.hasOwnProperty.call(o, "travel_amount") ? Math.max(0, Number(o.travel_amount)||0) : totalKm * ratePerKm;
    const advAmt = Math.max(0, Number(o.advance)||0);
    const gross = travelAmount + hotelExpense + foodExpense + customHeadAmount;
    return { employeeId:Number(o.employee_id), month:o.month||"", totalKm, ratePerKm, travelAmount,
      hotelExpense, foodExpense, customHeadName:o.custom_head_name||"", customHeadAmount,
      travelExpense: Object.prototype.hasOwnProperty.call(o, "travel_expense") ? Math.max(0, Number(o.travel_expense)||0) : Math.max(0, gross - advAmt),
      advance:Math.max(0, Number(o.advance)||0), advanceNote:String(o.advance_note||""),
      payment:Math.max(0, Number(o.payment)||0), paymentDate:String(o.payment_date||"") };
  });
  const pays = (r.payments||[]).map(o => ({ employeeId:Number(o.employee_id), month:o.month||"",
    salaryPaidDate:o.salary_paid_date||"", reimbursementPaidDate:o.reimbursement_paid_date||"",
    salaryPaidAmount:Math.max(0, Number(o.salary_paid_amount)||0) }));
  const reqs = (r.leave_requests||[]).map(o => ({ employeeId:Number(o.employee_id), date:o.date||"",
    leaveType:o.leave_type||"LEAVE", status:o.status||"PENDING", appliedOn:o.applied_on||"" }));
  const sales = (r.sales||[]).map(o => ({ employeeId:Number(o.employee_id), month:o.month||"",
    target:Number(o.target)||0, achieved:Number(o.achieved)||0, baseCommission:Number(o.base_commission)||0,
    paidAmount:Math.max(0, Number(o.paid_amount)||0), paidDate:String(o.paid_date||"") }));
  const salesTargets = (r.sales_targets||[]).map(o => ({ employeeId:Number(o.employee_id),
    period:o.period||"MONTHLY", target:Number(o.target)||0, baseCommission:Number(o.base_commission)||0 }));
  const monthlySales = (r.monthly_sales||[]).map(o => ({ employeeId:Number(o.employee_id), month:o.month||"", amount:Number(o.amount)||0 }));
  S = { employees:people, attendance:marks, advances:adv, deductions:ded, travelExpenses:trav, payments:pays, leaveRequests:reqs, sales, salesTargets, monthlySales,
    settings: Object.assign(defaults().settings, r.settings||{}) };
  saveState();
}
function cloudError(code, body) {
  if (code === 401 || code === 403) return "Cloud access denied — Admin Login karein (Firebase) ya Firestore Rules check karein";
  let msg = "";
  try { const e = JSON.parse(body).error; msg = (e && (e.message || e.status)) || ""; } catch (_) {}
  return "Cloud error (" + code + (msg ? " " + msg : "") + ")";
}
function syncHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return String(s.length) + ":" + (h >>> 0).toString(16);
}
function rememberSync(remote, local) {
  lastCloudRaw = syncHash(remote); lastLocalSynced = syncHash(local);
  try { localStorage.setItem("mayox_last_cloud_hash", lastCloudRaw);
        localStorage.setItem("mayox_last_local_hash", lastLocalSynced); } catch (_) {}
}
let lastCloudRaw = null, lastLocalSynced = null, pendingRender = false;
try { lastCloudRaw = localStorage.getItem("mayox_last_cloud_hash");
      lastLocalSynced = localStorage.getItem("mayox_last_local_hash"); } catch (_) {}
function isTyping() {
  const a = document.activeElement;
  return !!a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT");
}
function renderIfReady() {
  if (pendingRender && !isTyping()) { pendingRender = false; render(); }
}
function showRemote(data) {
  applyRemote(data);
  if (isTyping()) pendingRender = true;
  else { pendingRender = false; render(); }
}
async function fetchCloudData() {
  const res = await cloudFetch(docUrl(), { cache: "no-store" });
  const body = await res.text();
  if (!res.ok) throw new Error(cloudError(res.status, body));
  try { return JSON.parse(body).fields.data.stringValue || ""; } catch (_) { return ""; }
}
async function pushPayload(payload) {
  let remote = "";
  try { remote = await fetchCloudData(); } catch (_) {}
  let remoteRev = 0;
  if (remote) {
    remoteRev = Number((JSON.parse(remote) || {}).rev) || 0;
    if (remoteRev > cloudRev) { importJson(remote); rememberSync(remote, exportJson()); }
  }
  cloudRev = Math.max(cloudRev, remoteRev) + 1;
  cloudUpdatedAt = Date.now(); saveRev();
  payload = exportJson();
  const body = JSON.stringify({ fields: { data: { stringValue: payload } } });
  const res = await cloudFetch(docUrl() + "&updateMask.fieldPaths=data", { method: "PATCH",
    headers: { "Content-Type": "application/json" }, body });
  const reply = await res.text();
  if (!res.ok) throw new Error(cloudError(res.status, reply));
  rememberSync(payload, payload);
}
function applyRemote(data) {
  importJson(data);
  rememberSync(data, exportJson());
}
async function cloudPull(quiet) {
  if (!cfg.projectId || !cfg.apiKey) { if (!quiet) toast("Pehle Cloud settings me Project ID aur API key bharein"); return false; }
  busy++; status("busy");
  try {
    const data = await fetchCloudData();
    if (!data) throw new Error("Cloud me abhi koi data nahi hai. Pehle Sync Up karein.");
    applyRemote(data);
    pendingRender = false;
    if (!quiet) toast("Cloud se data download ho gaya");
    render(); status(""); return true;
  } catch (e) { status("err"); if (!quiet) toast(e.message || "Cloud download fail"); return false; }
  finally { busy--; if (!busy) setTimeout(() => status(""), 1500); }
}
async function cloudPush(quiet) {
  if (!cfg.projectId || !cfg.apiKey) { if (!quiet) toast("Pehle Cloud settings me Project ID aur API key bharein"); return false; }
  busy++; status("busy");
  try {
    await pushPayload(exportJson());
    if (!quiet) toast("Cloud sync ho gaya");
    status(""); return true;
  } catch (e) { status("err"); if (!quiet) toast("Cloud sync fail: " + e.message); return false; }
  finally { busy--; if (!busy) setTimeout(() => status(""), 1500); }
}
async function autoSync() {
  if (!cfg.projectId || !cfg.apiKey || busy) return;
  busy++; status("busy");
  try {
    renderIfReady();
    const remote = await fetchCloudData();
    const local = exportJson();
    const rh = syncHash(remote), lh = syncHash(local);
    const rObj = JSON.parse(remote || "{}") || {};
    const remoteRev = Object.prototype.hasOwnProperty.call(rObj, "rev") ? (Number(rObj.rev) || 0) : -1;
    const hadLocalChanges = lh !== lastLocalSynced;
    const staleLegacy = !!remote && cloudRev > 0 && remoteRev < cloudRev;
    if (staleLegacy) {
      // Purane version ka stale payload — local data safe rakhein
    } else if (remoteRev > cloudRev) {
      applyRemote(remote);
      if (hadLocalChanges) await pushPayload(exportJson());
    } else if (lastCloudRaw === null) {
      if (remote) showRemote(remote);
      else if (S.employees.length) await pushPayload(local);
    } else if (rh === lastCloudRaw) {
      if (lh !== lastLocalSynced) await pushPayload(local);
    } else if (lh === lastLocalSynced) {
      if (remote) showRemote(remote);
      else await pushPayload(local);
    } else {
      await pushPayload(local);
    }
    status("");
  } catch (e) { status("err"); }
  finally { busy--; if (!busy) setTimeout(() => status(""), 1500); }
}
async function mutate(fn) { fn(); saveState(); render(); await cloudPush(true); }

function authErrText(d, statusCode) {
  const raw = (d && d.error && d.error.message) || ("Auth error " + statusCode);
  const code = String(raw).split(":")[0].trim();
  const map = {
    EMAIL_NOT_FOUND: "Firebase me ye user nahi hai", INVALID_PASSWORD: "Password galat hai",
    OPERATION_NOT_ALLOWED: "Firebase Console me Email/Password sign-in enable karein",
    USER_DISABLED: "Ye user disable hai", INVALID_EMAIL: "Email sahi nahi hai",
    WEAK_PASSWORD: "Password 6+ chars ka hona chahiye"
  };
  return map[code] || raw;
}
async function authRequest(path, payload) {
  const key = (cfg.apiKey || "").trim();
  if (!key) throw new Error("Pehle Cloud settings me Web API Key bharein");
  const res = await fetch("https://identitytoolkit.googleapis.com/v1/" + path + "?key=" + encodeURIComponent(key), {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
  });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(authErrText(d, res.status));
  return d;
}
async function refreshIdToken(force) {
  const rt = (auth.refreshToken || "").trim();
  const key = (cfg.apiKey || DEFAULT_KEY || "").trim();
  if (!rt || !key) throw new Error("Cloud sync ke liye Admin Login karein (Firebase)");
  const res = await fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(key), {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rt)
  });
  const d = await res.json().catch(() => ({}));
  if (!res.ok || !d.id_token) {
    auth.idToken = ""; auth.refreshToken = ""; auth.tokenTs = 0; saveAuth();
    throw new Error("Admin session expire ho gaya — dobara Admin Login karein");
  }
  auth.idToken = d.id_token;
  auth.refreshToken = d.refresh_token || rt;
  auth.tokenTs = Date.now();
  saveAuth();
  return auth.idToken;
}
async function validIdToken(force) {
  const ts = Number(auth.tokenTs || 0);
  if (!force && auth.idToken && ts && Date.now() - ts < 50 * 60 * 1000) return auth.idToken;
  if (auth.refreshToken) return refreshIdToken();
  if (!force && auth.idToken) return auth.idToken;
  throw new Error("Cloud sync ke liye Admin Login karein (Firebase)");
}
async function cloudFetch(url, opts) {
  const token = await validIdToken(false);
  const headers = Object.assign({}, (opts && opts.headers) || {}, { Authorization: "Bearer " + token });
  let res = await fetch(url, Object.assign({}, opts || {}, { headers }));
  if (res.status === 401 || res.status === 403) {
    if (auth.refreshToken) {
      await refreshIdToken(true);
      headers.Authorization = "Bearer " + auth.idToken;
      res = await fetch(url, Object.assign({}, opts || {}, { headers }));
    }
  }
  return res;
}
async function adminSignIn(email, password) {
  const d = await authRequest("accounts:signInWithPassword", { email, password, returnSecureToken: true });
  auth.adminEmail = email; auth.idToken = d.idToken || ""; auth.refreshToken = d.refreshToken || ""; auth.tokenTs = Date.now(); auth.adminUnlocked = true; saveAuth(); return d;
}
async function adminSendReset(email) { return authRequest("accounts:sendOobCode", { requestType: "PASSWORD_RESET", email }); }

function download(name, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function exportExcel(name, title, headers, rows) {
  const cell = v => esc(String(v == null ? "" : v));
  const head = "<tr>" + headers.map(h => "<th>" + cell(h) + "</th>").join("") + "</tr>";
  const body = rows.map(r => "<tr>" + r.map(v => "<td>" + cell(v) + "</td>").join("") + "</tr>").join("");
  download(name, "\ufeff<html><head><meta charset='utf-8'></head><body><h2>" + cell(title) + "</h2><table border='1'>" + head + body + "</table></body></html>", "application/vnd.ms-excel");
}
function exportCsv(name, headers, rows) {
  const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const lines = [headers.map(q).join(",")].concat(rows.map(r => r.map(q).join(",")));
  download(name, "\ufeff" + lines.join("\r\n"), "text/csv;charset=utf-8");
}
function printHtml(html) { $("#printArea").innerHTML = html; window.print(); }

const NAV = [
  ["Dashboard", "Dashboard"], ["Employees", "Employees"], ["Attendance", "Attendance"],
  ["Salary", "Salary"], ["MonthlySales", "Monthly Sales"], ["Advance", "Advance"],
  ["TravelExpense", "Travel Expense"]
];
function renderNav() {
  $("#nav").innerHTML = NAV.map(([k, l]) =>
    `<button data-act="tab" data-tab="${k}" class="${tab === k ? "on" : ""}">${esc(l)}</button>`).join("");
  $("#crumb").textContent = (NAV.find(x => x[0] === tab) || ["", tab === "Settings" ? "Settings" : "Dashboard"])[1];
  $("#gearBtn").classList.toggle("on", tab === "Settings");
}
function render() {
  renderNav();
  if (!cfg.projectId || !cfg.apiKey) return renderSetup();
  if (!auth.adminUnlocked) return renderAdminLogin();
  const views = { Dashboard: renderDashboard, Employees: renderEmployees, Attendance: renderAttendance,
    Salary: renderSalary, MonthlySales: renderMonthlySales, Advance: renderAdvance,
    TravelExpense: renderTravelExpense, Settings: renderSettings };
  (views[tab] || renderDashboard)();
}
function renderSetup() {
  $("#content").innerHTML = `<h2>First Time Setup</h2><div class="card">
    <label>Firebase Project ID</label><input id="cfgProject" value="${esc(cfg.projectId)}" placeholder="Android app ke Settings se copy karein">
    <label>Web API Key</label><input id="cfgKey" value="${esc(cfg.apiKey)}" placeholder="Android app ke Settings se copy karein">
    <div class="btn-row"><button class="btn" data-act="setupSave">Save &amp; Continue</button></div>
    <p class="note">Ye details Android attendance app ke Settings → Firebase / Cloud me milte hain. Dono app ek hi Cloud document use karte hain.</p></div>`;
}
function renderAdminLogin() {
  $("#content").innerHTML = `<h2>Admin Login</h2><div class="card">
    <label>Admin email</label><input id="adminEmail" type="email" value="${esc(auth.adminEmail || ADMIN_EMAIL)}">
    <label>Password</label><input id="adminPass" type="password">
    <div class="btn-row"><button class="btn" data-act="unlockAdmin">Unlock Admin</button>
    <button class="btn ghost" data-act="forgotAdmin">Forgot Password</button>
    <button class="btn ghost" data-act="offlineMode">Offline / Local Mode</button></div>
    <p class="note">Firebase Auth se login hota hai. Internet na ho to Offline / Local Mode use karein — tab sirf is PC ka local data dikhega.</p></div>`;
}
function renderDashboard() {
  const list = employees(), rows = list.map(e => monthlyRow(e, reportMonth, satOn(), sunOn(), quota()));
  const marks = attendanceOn(selectedDate);
  const present = Object.values(marks).filter(s => s === "PRESENT").length;
  const comm = rows.reduce((s, r) => s + r.commission, 0);
  const recentSales = (S.sales || []).slice().sort((a,b) => b.month.localeCompare(a.month)).slice(0, 5);
  $("#content").innerHTML = `
    <h2>Dashboard</h2>
    <div class="grid">
      <div class="tile"><span>Employees</span><strong>${list.length}</strong></div>
      <div class="tile"><span>Present today</span><strong>${present} / ${list.length}</strong></div>
      <div class="tile"><span>Month salary</span><strong>${money(rows.reduce((s,r) => s + r.salary, 0))}</strong></div>
      <div class="tile"><span>Sales incentive (alag)</span><strong>${money(comm)}</strong></div>
      <div class="tile"><span>Quarterly sales (all staff)</span><strong>${lakh(list.reduce((s,e) => s + periodTotal(e.id, salesViewMonth, "QUARTERLY"), 0))}</strong></div>
    </div>
    <div class="card"><h3>Quick actions</h3>
      <div class="btn-row">
        <button class="btn" data-act="tab" data-tab="Attendance">Mark Attendance</button>
        <button class="btn" data-act="tab" data-tab="MonthlySales">Sales Commission</button>
        <button class="btn" data-act="tab" data-tab="Settings">Device Import</button>
        <button class="btn ghost" data-act="syncDown">Sync Down</button>
        <button class="btn ghost" data-act="syncUp">Sync Up</button>
      </div>
      <p class="note">Report month: ${esc(reportMonth)} &nbsp;•&nbsp; Selected date: ${esc(fmtDate(selectedDate))}</p></div>
    <div class="card"><h3>Recent sales entries</h3>
      ${recentSales.length ? `<div class="table-wrap"><table><tr><th>Code</th><th>Month</th><th>Target</th><th>Achieved</th><th>Complete</th><th>Commission</th><th class="num">Paid amount</th><th>Paid date</th></tr>
      ${recentSales.map(s => { const e = S.employees.find(x => x.id === s.employeeId); return `<tr><td>${esc(e ? e.code : "-")}</td><td>${esc(s.month)}</td><td>${lakh(s.target)}</td><td>${lakh(s.achieved)}</td><td>${pct1(achievementPct(s.target, s.achieved))}</td><td>${money(salesCommission(s))}</td><td class="num">${money(s.paidAmount)}</td><td>${esc(fmtDate(s.paidDate))}</td></tr>`; }).join("")}
       </table></div>` : `<p class="note">Abhi koi sales entry nahi hai. Monthly Sales page me add karein.</p>`}
    </div>`;
}
function renderEmployees() {
  const list = employees().filter(e => {
    const q = empSearch.trim().toLowerCase();
    return !q || e.name.toLowerCase().includes(q) || String(e.code).toLowerCase().includes(q);
  });
  const e = editingId != null ? S.employees.find(x => x.id === editingId) : null;
  const y = new Date().getFullYear();
  $("#content").innerHTML = `<h2>Employees</h2>
    <div class="card"><h3>${e ? "Edit Employee" : "Add Employee"}</h3>
      <div class="form-grid">
        <div><label>Employee ID</label><input id="empCode" value="${esc(e ? e.code : "")}"></div>
        <div><label>Employee name</label><input id="empName" value="${esc(e ? e.name : "")}"></div>
        <div><label>Monthly salary</label><input id="empSalary" type="number" value="${e ? Math.round(e.salary) : ""}"></div>
        <div><label>Designation</label><input id="empDesig" value="${esc(e ? e.designation : "")}"></div>
        <div>${dateFieldHtml("empJoining", e ? e.joiningDate : "", "Date of Joining (DD-MM-YYYY)")}</div>
        <div><label>PAN</label><input id="empPan" value="${esc(e ? e.pan : "")}"></div>
        <div><label>Bank account</label><input id="empBank" value="${esc(e ? e.bankAccount : "")}"></div>
        <div><label>PF account</label><input id="empPf" value="${esc(e ? e.pfAccount : "")}"></div>
        <div><label>Rate per KM (₹) — ek baar dalein, har mahine apne ap lagega</label><input id="empRate" type="number" value="${e ? e.ratePerKm || "" : ""}" placeholder="5"></div>
        <div><label>Yearly leave (days)</label><input id="empYearlyLeave" type="number" value="${e ? e.yearlyLeave || 10 : 10}"></div>
        <div><label>Sick leave (days) — employee isi limit tak apply kar sakta hai</label><input id="empSickLeave" type="number" value="${e ? e.sickLeave || "" : ""}"></div>
        <div><label>Paid leave (days)</label><input id="empPaidLeave" type="number" value="${e ? e.paidLeave || "" : ""}"></div>
        <div><label>Password ${e ? "(blank = old)" : "(min 4 chars)"}</label><input id="empPass" type="password"></div>
      </div>
      <div class="btn-row"><button class="btn" data-act="saveEmp">${e ? "Update Employee" : "Add Employee"}</button>
      ${e ? `<button class="btn ghost" data-act="cancelEmp">Cancel Edit</button>` : ""}</div></div>
    <div class="card"><label style="margin-top:0">Search</label><input id="empSearch" value="${esc(empSearch)}" placeholder="Name ya code se search karein">
      <p class="note">Total employees: ${employees().length} &nbsp;•&nbsp; Leave allotment admin decide karta hai. Sick/Paid leave tabhi dikhegi jab teeno (Yearly, Sick, Paid) set hon.</p>
      ${list.length ? `<div class="table-wrap"><table><tr><th>Code</th><th>Name</th><th>Salary</th><th>Rate/km</th><th>Yearly</th><th>Sick</th><th>Paid</th><th>Leave ${y}</th><th>Advance</th><th>Travel</th><th></th></tr>
      ${list.map(x => `<tr><td>${esc(x.code)}</td><td><b>${esc(x.name)}</b></td><td>${money(x.salary)}</td><td>${money(x.ratePerKm)}</td><td>${quotaFor(x)}</td><td>${leaveQuotaFor(x.id, "SICK_LEAVE")}</td><td>${leaveQuotaFor(x.id, "PAID_LEAVE")}</td><td>${leaveBalance(x.id, y, quotaFor(x))} / ${quotaFor(x)}</td><td>${money(totalAdvance(x.id))}</td><td>${money(travelFor(x.id).reduce((s,t) => s + t.travelExpense, 0))}</td>
      <td><button class="btn ghost sm mini-btn" data-act="editEmp" data-id="${x.id}">Edit</button> <button class="btn red sm mini-btn" data-act="delEmp" data-id="${x.id}">Delete</button></td></tr>`).join("")}
      </table></div>` : `<p class="note">Koi employee nahi mila / nahi hai.</p>`}</div>
    <div class="card"><h3>Apply Leave (employee ke liye)</h3>
      <div class="form-grid">
        <div><label>Employee</label><select id="leaveEmp">${employees().map(x => `<option value="${x.id}">${esc(x.code + " - " + x.name)}</option>`).join("")}</select></div>
        <div>${dateFieldHtml("leaveDatePc", today(), "Leave start date (DD-MM-YYYY)")}</div>
        <div><label>Kitne din ki leave?</label><input id="leaveDaysPc" type="number" value="1"></div>
      </div>
      <div class="btn-row">${LEAVE_TYPES.map(([k,l]) => `<button class="btn ghost sm mini-btn" data-act="applyLeavePc" data-status="${k}">${l}</button>`).join(" ")}</div>
      <p class="note">Date aur din bharin — din working din ginoge, beech me Sunday/off Saturday bhi leave me dikh jayenge.</p></div>
    <div class="card"><h3>Pending Leave Requests — admin approval zaruri</h3>
      ${pendingLeaveHtml()}</div>`;
}
function pendingLeaveHtml() {
  const pending = (S.leaveRequests||[]).map((r, i) => ({ r, i })).filter(x => x.r.status === "PENDING");
  return pending.length ? `<div class="table-wrap"><table><tr><th>Employee</th><th>Date</th><th>Type</th><th>Applied on</th><th>Action</th></tr>
    ${pending.map(({r, i}) => { const e = S.employees.find(x => x.id === r.employeeId); return `<tr><td>${esc(e ? e.code + " " + e.name : "-")}</td><td>${esc(fmtDate(r.date))}</td><td>${esc(statusText(r.leaveType))}</td><td>${esc(fmtDate(r.appliedOn))}</td>
    <td><button class="btn green sm mini-btn" data-act="apprLeave" data-id="${i}">Approve</button> <button class="btn red sm mini-btn" data-act="rejLeave" data-id="${i}">Reject</button></td></tr>`; }).join("")}</table></div>`
    : `<p class="note">Koi pending leave request nahi hai. Employee apply karne ke baad yahan dikhega.</p>`;
}
function renderAttendance() {
  const list = employees(), marks = attendanceOn(selectedDate);
  const day = new Date(selectedDate + "T00:00:00").toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#content").innerHTML = `<h2>Attendance</h2>
    <div class="card"><div class="btn-row">
      <button class="btn ghost" data-act="dayPrev">‹ Prev</button>
      <div style="min-width:210px">${dateFieldHtml("dayPick", selectedDate, "Pick date (DD-MM-YYYY)")}</div>
      <button class="btn ghost" data-act="dayToday">Today</button>
      <button class="btn ghost" data-act="dayNext">Next ›</button>
      <button class="btn" data-act="markAll">Mark All Present</button></div>
      <p class="note">${esc(day)} &nbsp;•&nbsp; Current mahine me sirf mark kiye din Present count hote hain; purane mahine me bina mark kiya din Present maana jayega. Absent ya Present jaisa mark karein waisa hi highlight hoga — leave balance salary me adjust hota hai, status nahi badalta.</p></div>
    ${list.length ? `<div class="table-wrap"><table><tr><th>Code</th><th>Name</th><th>Status</th><th style="width:280px">Action</th></tr>
      ${list.map(x => { const st = marks[x.id] || ""; return `<tr><td>${esc(x.code)}</td><td>${esc(x.name)}</td><td>${statusBadge(st)}</td><td>
      ${[["PRESENT","Present"],["ABSENT","Absent"]].map(([k,l]) => `<button class="btn ${st === k ? "green" : "ghost"} sm mini-btn" data-act="mark" data-id="${x.id}" data-status="${k}">${l}</button>`).join(" ")}
      </td></tr>`; }).join("")}</table></div>` : `<div class="card"><p class="note">Pehle Employees me employee add karein.</p></div>`}`;
}
function renderMonthlySales() {
  const list = employees();
  if (!list.length) { $("#content").innerHTML = `<h2>Monthly Sales &amp; Target</h2><div class="card"><p class="note">Pehle employee add karein.</p></div>`; return; }
  const viewId = salesViewEmployeeId != null ? salesViewEmployeeId : list[0].id;
  const sel = S.employees.find(x => x.id === viewId) || list[0];
  salesViewEmployeeId = sel.id;
  const t = targetFor(sel.id);
  const ms = editingMonthly ? monthlySaleFor(editingMonthly[0], editingMonthly[1]) : null;
  const empOptions = chosen => list.map(x => `<option value="${x.id}" ${chosen === x.id ? "selected" : ""}>${esc(x.code + " - " + x.name)}</option>`).join("");
  const periodOptions = chosen => PERIODS.map(p => `<option value="${p}" ${chosen === p ? "selected" : ""}>${esc(periodLabel(p))}</option>`).join("");
  const monthChoices = (...extra) => {
    const now = new Date(), out = [];
    for (let i = 0; i < 60; i++) {
      const d = new Date(now.getFullYear() - 2, now.getMonth() + i, 1);
      out.push(d.getFullYear() + "-" + pad2(d.getMonth() + 1));
    }
    extra.forEach(m => { if (m && !out.includes(m)) out.push(m); });
    return out.sort();
  };
  const monthLabel = m => {
    const [y, mo] = m.split("-").map(Number);
    return new Date(y, mo - 1, 1).toLocaleDateString("en", { month: "long", year: "numeric" });
  };
  const monthOptions = (choices, chosen) => choices.map(m =>
    `<option value="${m}" ${m === chosen ? "selected" : ""}>${esc(monthLabel(m))}</option>`).join("");
  const saleMonthValue = ms ? ms.month : salesViewMonth;
  const saleChoices = monthChoices(saleMonthValue);
  const viewChoices = monthChoices(salesViewMonth);

  let h = `<h2>Monthly Sales &amp; Target</h2>`;
  h += `<div class="card"><label style="margin-top:0">Employee — ek hi jagah select karein</label>
    <select id="topEmp" style="font-size:18px;min-height:48px">${empOptions(sel.id)}</select>
    <p class="note">Target, monthly sales aur total — sab isi employee ke liye hain.</p></div>`;
  h += `<div class="card"><h3>1. Target set karein</h3>
    <p class="note">Period chunein: monthly, quarterly (3 mahine) ya yearly (12 mahine). Example: quarterly target 36 lakh, Jan 12 + Feb 14 + Mar 10 = 36 lakh → 100%.</p>
    <div class="form-grid">
      <div><label>Period</label><select id="targetPeriod">${periodOptions(t ? t.period : "QUARTERLY")}</select></div>
      <div><label>Target amount (₹) — 3600000 = 36 lakh</label><input id="targetAmount" type="number" value="${t ? t.target : ""}"></div>
      <div><label>Base commission (₹) at 100%</label><input id="targetBase" type="number" value="${t ? t.baseCommission : ""}"></div>
    </div><div class="btn-row"><button class="btn" data-act="saveTarget">${t ? "Update Target" : "Save Target"}</button></div></div>`;
  const targets = (S.salesTargets || []).filter(x => x.employeeId === sel.id);
  h += targets.length ? `<div class="table-wrap"><table><tr><th>Employee</th><th>Period</th><th>Target</th><th>Base</th><th></th></tr>
    ${targets.map(x => { const e = S.employees.find(y => y.id === x.employeeId); return `<tr><td>${esc(e ? e.code + " " + e.name : "-")}</td><td>${esc(periodLabel(x.period))}</td><td>${lakh(x.target)}</td><td>${money(x.baseCommission)}</td>
    <td><button class="btn ghost sm mini-btn" data-act="editTarget" data-id="${x.employeeId}">Select</button> <button class="btn red sm mini-btn" data-act="delTarget" data-id="${x.employeeId}">Delete</button></td></tr>`; }).join("")}</table></div>`
    : `<div class="card"><p class="note">Abhi koi target set nahi hai.</p></div>`;

  h += `<div class="card" style="margin-top:16px"><h3>2. Har mahine ki sales bharein</h3>
    <div class="form-grid">
      <div><label>Month select karein</label><select id="saleMonth">${monthOptions(saleChoices, saleMonthValue)}</select></div>
      <div><label>Sale amount (₹) — 1200000 = 12 lakh</label><input id="saleAmount" type="number" value="${ms ? ms.amount : ""}"></div>
    </div><div class="btn-row"><button class="btn" data-act="saveMonthly">${ms ? "Update Sale" : "Save Sale"}</button>
    ${ms ? `<button class="btn ghost" data-act="cancelMonthly">Cancel</button>` : ""}</div></div>`;
  const monthly = (S.monthlySales || []).filter(x => x.employeeId === sel.id).sort((a,b) => a.month.localeCompare(b.month));
  h += monthly.length ? `<div class="table-wrap"><table><tr><th>Month</th><th>Sales</th><th></th></tr>
    ${monthly.map(x => `<tr><td>${esc(monthLabel(x.month))}</td><td>${lakh(x.amount)}</td>
    <td><button class="btn ghost sm mini-btn" data-act="editMonthly" data-id="${x.employeeId}" data-month="${esc(x.month)}">Edit</button> <button class="btn red sm mini-btn" data-act="delMonthly" data-id="${x.employeeId}" data-month="${esc(x.month)}">Delete</button></td></tr>`).join("")}</table></div>`
    : `<div class="card"><p class="note">Is employee ki abhi koi monthly sales nahi hai. Jaise January 12 lakh, February 14 lakh, March 10 lakh.</p></div>`;

  const [from, to] = periodRange(salesViewMonth, salesViewPeriod);
  const recs = (S.monthlySales || []).filter(m => m.employeeId === sel.id && m.month >= from && m.month <= to).sort((a,b) => a.month.localeCompare(b.month));
  const total = recs.reduce((s,m) => s + m.amount, 0);
  const cfg = targetFor(sel.id);
  const target = cfg ? cfg.target : 0;
  const percent = achievementPct(target, total);
  const comm = target > 0 ? Math.max(0, cfg.baseCommission || 0) * total / target : 0;
  h += `<div class="card" style="margin-top:16px"><h3>3. Total sales check karein</h3>
    <p class="note">Employee upar select kiya hua hai. Period aur month chunein, phir Calculate Total dabayein. Commission salary me add nahi hota — isi page ke Sales Commission / Incentive me paid amount aur paid date ke saath record karein.</p>
    <div class="form-grid">
      <div><label>Period</label><select id="viewPeriod">${periodOptions(salesViewPeriod)}</select></div>
      <div><label>Month select karein</label><select id="viewMonth">${monthOptions(viewChoices, salesViewMonth)}</select></div>
    </div>
    <div class="btn-row"><button class="btn" data-act="calcPeriod">Calculate Total</button>
      <button class="btn ghost" data-act="viewPrev">‹ Prev</button><button class="btn ghost" data-act="viewNext">Next ›</button></div>
    <div class="grid" style="margin-top:12px">
      <div class="tile"><span>Period</span><strong style="font-size:15px">${esc(periodTitle(salesViewMonth, salesViewPeriod))}</strong></div>
      <div class="tile"><span>Total sales</span><strong>${lakh(total)}</strong></div>
      <div class="tile"><span>Target</span><strong>${target > 0 ? lakh(target) : "Set nahi hai"}</strong></div>
      <div class="tile"><span>Complete</span><strong>${pct1(percent)}</strong></div>
      <div class="tile"><span>Commission</span><strong>${money(comm)}</strong></div>
    </div>
    <p class="note">${recs.length ? recs.map(m => esc(monthLabel(m.month)) + ": " + lakh(m.amount)).join("   •   ") : "Is period me koi monthly sales entry nahi hai."}</p>
    </div>`;
  h += salesSectionHtml();
  $("#content").innerHTML = h;
}

function renderSalary() {
  const list = employees();
  if (!list.length) { $("#content").innerHTML = `<h2>Salary Report</h2><div class="card"><p class="note">Pehle employee add karein.</p></div>`; return; }
  const rows = list.map(e => monthlyRow(e, reportMonth, satOn(), sunOn(), quota()));
  const tot = f => rows.reduce((s, r) => s + f(r), 0);
  const [fyFrom, fyTo] = financialYearRange(reportMonth);
  $("#content").innerHTML = `<h2>Salary Report</h2>
    <div class="card"><div class="btn-row">
      <button class="btn ghost" data-act="salPrev">‹ Prev</button>
      <input id="monthField" value="${esc(reportMonth)}" style="width:150px" placeholder="YYYY-MM">
      <button class="btn ghost" data-act="salShow">Show</button>
      <button class="btn ghost" data-act="salNext">Next ›</button>
      <button class="btn" data-act="salExcel">Export Excel</button>
      <button class="btn ghost" data-act="salCsv">Export CSV</button>
      <button class="btn ghost" data-act="salPdf">Print / Save PDF</button></div>
      <p class="note">Month: ${esc(reportMonth)} &nbsp;•&nbsp; Total salary: ${money(tot(r => r.salary))} &nbsp;•&nbsp; Advance kata: ${money(tot(r => r.advanceCut))} &nbsp;•&nbsp; <b>Salary payable: ${money(tot(r => r.payable))}</b> &nbsp;•&nbsp; <b>Salary paid: ${money(tot(r => { const p = paymentRow(r.employee.id, reportMonth); return p ? p.salaryPaidAmount : 0; }))}</b> &nbsp;•&nbsp; <b>FY ${esc(fyFrom)} se ${esc(fyTo)} tak pay kiya: ${money(tot(r => fySalaryPaid(r.employee.id, reportMonth)))}</b></p>
      <p class="note">FY salary paid = 1 July se 30 June tak employee ko jo salary pay ki gayi, uska total (Salary column ke bagal me).</p>
      <p class="note">Is table me sirf salary ka hisaab hai. Sales incentive (commission) salary me add nahi hota — wo Sales me paid amount/date ke saath dikhta hai. Travel expense bhi alag tab me hai.</p>
      <p class="note">${isPastMonth(reportMonth) ? "Jinka advance hai, unka advance kata edit karke Save Cut dabayein, phir slip download karein." : "Current mahina dekh rahe hain — salary slip sirf pichhle mahine ke liye."}</p></div>
    <div class="table-wrap"><table>
      <tr><th>Code</th><th>Name</th><th>Working</th><th>Present</th><th>Paid</th><th>Unpaid</th><th>Absent</th><th class="num">Salary</th><th class="num">FY salary paid<br><span class="note">${esc(fyFrom)}–${esc(fyTo)}</span></th><th class="num">Advance cut</th><th class="num">Salary payable</th><th class="num">Salary paid amount</th><th>Salary paid date</th><th>Action</th></tr>
      ${rows.map(r => {
        const hasAdvance = advancesFor(r.employee.id).length > 0;
        const pay = paymentRow(r.employee.id, reportMonth);
        return `<tr><td>${esc(r.employee.code)}</td><td>${esc(r.employee.name)}</td><td>${r.workingDays}</td><td>${r.present}</td><td>${r.paidLeave}</td><td>${r.unpaidLeave}</td><td>${r.absent}</td>
        <td class="num">${money(r.salary)}</td><td class="num"><b>${money(fySalaryPaid(r.employee.id, reportMonth))}</b></td><td class="num">${hasAdvance ? `<input class="mini" id="cut_${r.employee.id}" type="number" value="${Math.round(r.advanceCut)}">` : "-"}</td><td class="num"><b>${money(r.payable)}</b></td>
        <td class="num"><input class="mini" id="salPaidAmt_${r.employee.id}" type="number" value="${pay && pay.salaryPaidAmount > 0 ? Math.round(pay.salaryPaidAmount) : ""}" placeholder="₹"></td>
        <td style="min-width:200px">${dateFieldHtml("salPaid_" + r.employee.id, pay ? pay.salaryPaidDate : "", "Salary paid date (DD-MM-YYYY)")}</td>
        <td><button class="btn ghost sm mini-btn" data-act="savePaid" data-id="${r.employee.id}">Save Paid</button> ${hasAdvance ? `<button class="btn ghost sm mini-btn" data-act="saveCut" data-id="${r.employee.id}">Save Cut</button> <button class="btn ghost sm mini-btn" data-act="autoCut" data-id="${r.employee.id}">Auto</button> ` : ""}${isPastMonth(reportMonth) ? `<button class="btn sm mini-btn" data-act="slip" data-id="${r.employee.id}">Slip</button>` : ""}</td></tr>`;
      }).join("")}
    </table></div>`;
}
function salesSectionHtml() {
  const list = employees();
  if (!list.length) return `<div class="card"><h3>4. Sales Incentive</h3><p class="note">Pehle employee add karein.</p></div>`;
  const s = editingSales ? (S.sales || []).find(x => x.employeeId === editingSales[0] && x.month === editingSales[1]) : null;
  const records = (S.sales || []).filter(x => salesViewEmployeeId == null || x.employeeId === salesViewEmployeeId);
  return `<div class="card" style="margin-top:16px"><h3>4. Sales Commission / Incentive</h3>
    <p class="note">Formula: Commission = Base × (Achieved ÷ Target). Cap nahi hai — 36 lakh target par 39.6 lakh = 110% → 9000 ka 110% = 9900. Ye incentive salary me add nahi hota — kitna pay kiya aur kab pay kiya, dono yahin bhar kar save karein. Upar select kiya employee ka hi data neeche dikhta hai.</p>
    <div class="form-grid">
      <div><label>Employee</label><select id="salesEmp">${list.map(x => `<option value="${x.id}" ${s && s.employeeId === x.id ? "selected" : ""}>${esc(x.code + " - " + x.name)}</option>`).join("")}</select></div>
      <div><label>Month</label><input id="salesMonth" value="${esc(s ? s.month : quarterEnd(thisMonth()))}" placeholder="YYYY-MM"></div>
      <div><label>3-month target (₹) — 3600000 = 36 lakh</label><input id="salesTarget" type="number" value="${s ? s.target : ""}"></div>
      <div><label>Achieved sales (₹) — 3960000 = 39.6 lakh</label><input id="salesAchieved" type="number" value="${s ? s.achieved : ""}"></div>
      <div><label>Base commission (₹) at 100%</label><input id="salesBase" type="number" value="${s ? s.baseCommission : ""}"></div>
      <div><label>Incentive paid amount (₹)</label><input id="salesPaid" type="number" value="${s ? s.paidAmount : ""}"></div>
      <div>${dateFieldHtml("salesPaidDate", s ? s.paidDate : "", "Incentive paid date (DD-MM-YYYY)")}</div>
    </div>
    <div class="btn-row"><button class="btn" data-act="saveSales">${s ? "Update" : "Save Sales"}</button>
    ${s ? `<button class="btn ghost" data-act="cancelSales">Cancel Edit</button>` : ""}
    <button class="btn ghost" data-act="salesExcel">Export Excel</button></div></div>
  ${records.length ? `<div class="table-wrap"><table><tr><th>Code</th><th>Name</th><th>Month / Quarter</th><th>Target</th><th>Achieved</th><th>Complete</th><th>Base</th><th>Commission</th><th class="num">Paid amount</th><th>Paid date</th><th>Action</th></tr>
    ${records.slice().sort((a,b) => b.month.localeCompare(a.month)).map(x => { const e = S.employees.find(y => y.id === x.employeeId); return `<tr><td>${esc(e ? e.code : "-")}</td><td>${esc(e ? e.name : "-")}</td><td>${esc(x.month)}<br><span class="note">${esc(quarterLabel(x.month))}</span></td><td>${lakh(x.target)}</td><td>${lakh(x.achieved)}</td><td><b>${pct1(achievementPct(x.target, x.achieved))}</b></td><td>${money(x.baseCommission)}</td><td><b>${money(salesCommission(x))}</b></td><td class="num">${money(x.paidAmount)}</td><td>${esc(fmtDate(x.paidDate))}</td>
    <td><button class="btn ghost sm mini-btn" data-act="editSales" data-id="${x.employeeId}" data-month="${esc(x.month)}">Edit</button> <button class="btn red sm mini-btn" data-act="delSales" data-id="${x.employeeId}" data-month="${esc(x.month)}">Delete</button></td></tr>`; }).join("")}</table></div>` : `<div class="card"><p class="note">Abhi koi sales entry nahi hai.</p></div>`}`;
}
function renderAdvance() {
  const list = employees();
  if (!list.length) { $("#content").innerHTML = `<h2>Advance Payments</h2><div class="card"><p class="note">Pehle employee add karein.</p></div>`; return; }
  const all = S.advances.slice().sort((a,b) => a.date.localeCompare(b.date));
  const ed = editingAdvance ? all.find(x => x.id === editingAdvance) : null;
  $("#content").innerHTML = `<h2>Advance Payments</h2><div class="card">
    <div class="form-grid">
      <div><label>Employee</label><select id="advEmp" style="font-size:18px;min-height:48px">${list.map(x => `<option value="${x.id}" ${ed && ed.employeeId === x.id ? "selected" : ""}>${esc(x.code + " - " + x.name)}</option>`).join("")}</select></div>
      <div><label>Advance type</label><select id="advType"><option value="SALARY" ${!ed || ed.type !== "TRAVEL" ? "selected" : ""}>Salary advance</option><option value="TRAVEL" ${ed && ed.type === "TRAVEL" ? "selected" : ""}>Travel advance</option></select></div>
      <div>${dateFieldHtml("advDate", ed ? ed.date : today(), "Advance date (DD-MM-YYYY)")}</div>
      <div><label>Amount</label><input id="advAmount" type="number" value="${ed ? ed.amount : ""}"></div>
      <div><label>Har mahine kitna kata (0 = ek saath)</label><input id="advCut" type="number" value="${ed && ed.monthlyCut > 0 ? ed.monthlyCut : ""}"></div>
      <div><label>Note</label><input id="advNote" value="${esc(ed ? ed.note : "")}"></div>
    </div><div class="btn-row"><button class="btn" data-act="addAdv">${ed ? "Update Advance" : "Add Advance"}</button>
      ${ed ? `<button class="btn ghost" data-act="cancelAdv">Cancel Edit</button>` : ""}</div>
    <p class="note">Total advances: ${all.length} &nbsp;•&nbsp; Total amount: ${money(all.reduce((s,a) => s + a.amount, 0))}</p></div>
    ${all.length ? `<div class="table-wrap"><table><tr><th>Employee</th><th>Type</th><th>Date</th><th>Amount</th><th>Monthly cut</th><th>Note</th><th></th></tr>
    ${all.map(a => { const e = S.employees.find(x => x.id === a.employeeId); return `<tr><td>${esc(e ? e.code + " " + e.name : "-")}</td><td>${a.type === "TRAVEL" ? "Travel" : "Salary"}</td><td>${esc(fmtDate(a.date))}</td><td>${money(a.amount)}</td><td>${a.monthlyCut > 0 ? money(a.monthlyCut) : "Ek saath"}</td><td>${esc(a.note || "Advance")}</td><td><button class="btn ghost sm mini-btn" data-act="editAdv" data-id="${a.id}">Edit</button> <button class="btn red sm mini-btn" data-act="delAdv" data-id="${a.id}">Delete</button></td></tr>`; }).join("")}</table></div>` : ""}`;
}
function renderTravelExpense() {
  const list = employees();
  if (!list.length) { $("#content").innerHTML = `<h2>Travel Expense</h2><div class="card"><p class="note">Pehle employee add karein.</p></div>`; return; }
  const t = editingTravel ? travelRow(editingTravel[0], editingTravel[1]) : null;
  const selId = t ? t.employeeId : (travelViewEmployeeId != null ? travelViewEmployeeId : list[0].id);
  travelViewEmployeeId = selId;
  const month = t ? t.month : reportMonth;
  const te = t || { totalKm: 0, hotelExpense: 0, foodExpense: 0, customHeadName: "", customHeadAmount: 0 };
  const rate = rateFor(selId);
  const previewAmount = travelAmountOf(te.totalKm, rate);
  const previewTotal = previewAmount + (te.hotelExpense||0) + (te.foodExpense||0) + (te.customHeadAmount||0);
  const all = (S.travelExpenses || []).filter(x => x.employeeId === selId).slice().sort((a,b) => b.month.localeCompare(a.month));
  $("#content").innerHTML = `<h2>Travel Expense</h2><div class="card">
    <div class="btn-row">
      <button class="btn ghost" data-act="travMonthPrev">‹ Prev</button>
      <input id="teMonth" value="${esc(month)}" style="width:150px" placeholder="YYYY-MM">
      <button class="btn ghost" data-act="travMonthShow">Show</button>
      <button class="btn ghost" data-act="travMonthNext">Next ›</button></div>
    <div class="form-grid">
      <div><label>Employee — upar select karein, isi ki detail neeche</label><select id="teEmp" style="font-size:17px;min-height:44px">${list.map(x => `<option value="${x.id}" ${selId === x.id ? "selected" : ""}>${esc(x.code + " - " + x.name)}</option>`).join("")}</select></div>
      <div><label>Total KM (is mahine ke)</label><input id="teKm" type="number" value="${te.totalKm || ""}" placeholder="100"></div>
      <div><label>Rate per KM — employee head se auto (₹)</label><strong id="teRateLabel">${money(rate)}</strong><p class="note">Badalne ke liye Employees me employee edit karein — saari entries apne ap update ho jayengi.</p></div>
      <div><label>Hotel expense (₹)</label><input id="teHotel" type="number" value="${te.hotelExpense || ""}"></div>
      <div><label>Food expense (₹)</label><input id="teFood" type="number" value="${te.foodExpense || ""}"></div>
      <div><label>Other head — type karein</label><input id="teHeadName" value="${esc(te.customHeadName)}" placeholder="e.g. Local conveyance"></div>
      <div><label>Us head ka amount (₹)</label><input id="teHeadAmount" type="number" value="${te.customHeadAmount || ""}"></div>
      <div><label>Expenses paid amount (₹)</label><input id="tePayment" type="number" value="${te.payment || ""}"></div>
      <div>${dateFieldHtml("tePaymentDate", te.paymentDate || "", "Expenses paid date (DD-MM-YYYY)")}</div>
    </div>
    <div class="grid" style="margin-top:12px">
      <div class="tile"><span>Travel amount (KM × rate)</span><strong id="teTravelAmount">${money(previewAmount)}</strong></div>
      <div class="tile"><span>Total travel expense</span><strong id="teTravelTotal">${money(previewTotal)}</strong></div>
    </div>
    <div class="btn-row"><button class="btn" data-act="saveTravel">${t ? "Update Travel Expense" : "Save Travel Expense"}</button>
      ${t ? `<button class="btn ghost" data-act="cancelTravel">Cancel Edit</button>` : ""}</div>
    <p class="note">Example: 100 km × ₹5/km = ₹500 travel amount. Hotel + food + other head amount milakar total travel expense banega. Ye salary slip me nahi dikhega — alag travel reimbursement me dikhoga. Kitna pay kiya aur kab pay kiya, dono neeche table me dikhte hain.</p>
  </div>
  ${all.length ? `<div class="table-wrap"><table><tr><th>Employee</th><th>Month</th><th class="num">KM</th><th class="num">Rate</th><th class="num">Travel amt</th><th class="num">Hotel</th><th class="num">Food</th><th>Other head</th><th class="num">Head amt</th><th class="num">Total</th><th class="num">Paid amount</th><th>Paid date</th><th></th></tr>
  ${all.map(x => { const e = S.employees.find(y => y.id === x.employeeId); return `<tr><td>${esc(e ? e.code + " " + e.name : "-")}</td><td>${esc(x.month)}</td><td class="num">${x.totalKm}</td><td class="num">${money(x.ratePerKm)}</td><td class="num">${money(x.travelAmount)}</td><td class="num">${money(x.hotelExpense)}</td><td class="num">${money(x.foodExpense)}</td><td>${esc(x.customHeadName || "-")}</td><td class="num">${money(x.customHeadAmount)}</td><td class="num"><b>${money(x.travelExpense)}</b></td><td class="num">${money(x.payment)}</td><td>${esc(fmtDate(x.paymentDate))}</td>
  <td><button class="btn ghost sm mini-btn" data-act="editTravel" data-id="${x.employeeId}" data-month="${esc(x.month)}">Edit</button> <button class="btn red sm mini-btn" data-act="delTravel" data-id="${x.employeeId}" data-month="${esc(x.month)}">Delete</button></td></tr>`; }).join("")}</table></div>`
    : `<div class="card"><p class="note">Abhi koi travel expense entry nahi hai.</p></div>`}`;
}
function renderSettings() {
  $("#content").innerHTML = `<h2>Settings</h2>
    <div class="card"><h3>Attendance</h3><div class="form-grid">
      <div><label>Leaves per year</label><input id="setLeaves" type="number" value="${esc(setting("leaves_per_year", "10"))}"></div>
      <div><label>Saturday working</label><label class="checkline"><input id="setSat" type="checkbox" ${satOn() ? "checked" : ""}> Haan</label></div>
      <div><label>Sunday working</label><label class="checkline"><input id="setSun" type="checkbox" ${sunOn() ? "checked" : ""}> Haan</label></div>
      <div><label>Attendance change lock</label><label class="checkline"><input id="setLock" type="checkbox" ${attendanceLocked() ? "checked" : ""}> Password se hi change</label></div>
      <div><label>Attendance change password</label><input id="setAttPass" value="${esc(setting("attendance_password", "040608"))}"></div>
    </div><div class="btn-row"><button class="btn" data-act="saveSettings">Save Settings</button></div></div>
    <div class="card"><h3>Device Link / Import</h3>
      <label>Device / server URL (JSON logs return kare)</label><input id="devUrl" value="${esc(setting(DEV_URL, ""))}" placeholder="http://192.168.1.50:5000/logs">
      <label>API token (optional)</label><input id="devToken" value="${esc(setting(DEV_TOKEN, ""))}" placeholder="Bearer token">
      <div class="btn-row"><button class="btn" data-act="devSave">Save Device Config</button>
        <button class="btn" data-act="devSync">Sync from Device</button>
        <button class="btn ghost" data-act="devPick">Import CSV File</button>
        <button class="btn ghost" data-act="devSample">Download Sample CSV</button></div>
      <p class="note">Device JSON array ya <b>{logs:[...]}</b> format bhej sakta hai. Har entry me <b>date</b>, <b>code</b>, <b>status</b> hon chahiye.</p>
      <p class="note">CSV columns: date,code,status. Date YYYY-MM-DD ya DD-MM-YYYY. Status: PRESENT / ABSENT / LEAVE (ya P / A / L, IN / OUT).</p>
      ${deviceResult ? `<p class="note"><b>Last import:</b> ${esc(deviceResult)}</p>` : ""}
    </div>
    <div class="card"><h3>Firebase / Cloud</h3>
      <label>Project ID</label><input id="cfgProject" value="${esc(cfg.projectId)}">
      <label>Web API Key</label><input id="cfgKey" value="${esc(cfg.apiKey)}">
      <div class="btn-row"><button class="btn" data-act="saveCfg">Save Config</button>
        <button class="btn ghost" data-act="syncUp">Sync Up</button>
        <button class="btn ghost" data-act="syncDown">Sync Down</button></div>
      <div class="btn-row"><button class="btn ghost" data-act="exportJson">Export JSON backup</button>
        <button class="btn ghost" data-act="importJson">Import JSON backup</button>
        <button class="btn ghost" data-act="lockAdmin">Lock Admin</button></div>
      <p class="note">Android app aur ye PC software ek hi Cloud document use karte hain. Ek samay me sirf ek jagah edit karein, warna purana data overwrite ho sakta hai.</p></div>
    <div class="card"><h3>Admin Password (${esc(ADMIN_EMAIL)})</h3>
      <label>Current password</label><input id="oldPass" type="password">
      <label>New password (min 6)</label><input id="newPass" type="password">
      <label>Confirm</label><input id="newPass2" type="password">
      <div class="btn-row"><button class="btn" data-act="changeAdmin">Change Password</button>
        <button class="btn ghost" data-act="forgotAdmin">Email se reset</button></div></div>`;
}
function printSlip(r, month) {
  const e = r.employee;
  printHtml(`<h1>Maayox Attendance</h1><h2>Salary Slip — ${esc(month)}</h2>
    <p><b>${esc(e.name)}</b> (${esc(e.code)})<br>${esc(e.designation || "")} &nbsp; PAN: ${esc(e.pan || "-")}</p>
    <table>
      <tr><td>Working days</td><td class="right">${r.workingDays}</td></tr>
      <tr><td>Present</td><td class="right">${r.present}</td></tr>
      <tr><td>Paid leave</td><td class="right">${r.paidLeave}</td></tr>
      <tr><td>Unpaid leave</td><td class="right">${r.unpaidLeave}</td></tr>
      <tr><td>Absent</td><td class="right">${r.absent}</td></tr>
      <tr><th>Salary</th><th class="right">${money(r.salary)}</th></tr>
      <tr><td>Advance recovery</td><td class="right">${money(r.advanceCut)}</td></tr>
      <tr><th>Net Payable</th><th class="right">${money(r.payable)}</th></tr>
    </table><p style="margin-top:34px">For Maayox Enterprise &nbsp; — &nbsp; Authorized Signatory</p>
    <p class="note">System generated slip.</p>`);
}
function printSalaryReport(rows, month) {
  printHtml(`<h1>Maayox Attendance</h1><h2>Salary Report — ${esc(month)}</h2>
    <table><tr><th>Code</th><th>Name</th><th>Salary</th><th>FY paid</th><th>Advance</th><th>Payable</th><th>Salary paid</th><th>Paid on</th></tr>
    ${rows.map(r => { const p = paymentRow(r.employee.id, month); return `<tr><td>${esc(r.employee.code)}</td><td>${esc(r.employee.name)}</td><td class="right">${money(r.salary)}</td><td class="right">${money(fySalaryPaid(r.employee.id, month))}</td><td class="right">${money(r.advanceCut)}</td><td class="right">${money(r.payable)}</td><td class="right">${money(p ? p.salaryPaidAmount : 0)}</td><td>${esc(fmtDate(p ? p.salaryPaidDate : ""))}</td></tr>`; }).join("")}
    </table>`);
}

function normalizeDate(raw) {
  const s = String(raw || "").trim().replace(/\//g, "-").replace(/\./g, "-");
  const p = s.split("-");
  if (p.length !== 3) return null;
  if (p[0].length === 4) return p[0] + "-" + pad2(p[1]) + "-" + pad2(p[2].slice(0,2));
  if (p[2].length === 4) return p[2] + "-" + pad2(p[1]) + "-" + pad2(p[0]);
  return null;
}
function normalizeStatus(raw) {
  const s = String(raw || "").trim().toUpperCase();
  if (!s) return null;
  if (s === "L" || s.includes("LEAVE") || s.includes("HOLIDAY")) return "LEAVE";
  if (s === "A" || s === "O" || s === "0" || s.includes("ABSENT") || s.includes("OUT")) return "ABSENT";
  if (s === "P" || s === "I" || s === "1" || s.includes("PRESENT") || s.includes("IN")) return "PRESENT";
  return null;
}
function splitCsv(line) {
  const out = []; let sb = "", quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { out.push(sb.trim()); sb = ""; }
    else sb += ch;
  }
  out.push(sb.trim()); return out;
}
function parseDeviceLogs(text, isJson) {
  const logs = [], unmatched = []; let skipped = 0;
  let rows = [];
  if (isJson) {
    let arr;
    try {
      const parsed = JSON.parse(text);
      arr = Array.isArray(parsed) ? parsed : (parsed.logs || parsed.records || parsed.data || parsed.attendance || parsed.result || []);
    } catch (e) { return { logs, unmatched, skipped: 1 }; }
    rows = arr.map(o => ({ date:o.date || o.attendance_date || "", code:o.code || o.emp_code || o.employee_code || o.employee_id || "", status:o.status || o.punch || o.direction || "" }));
  } else {
    const lines = text.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    if (!lines.length) return { logs, unmatched, skipped: 0 };
    let di = 0, ci = 1, si = 2;
    const head = splitCsv(lines[0]).map(x => x.toLowerCase());
    if (head.some(x => ["date","emp_code","code","status","employee_id","attendance_date"].includes(x))) {
      const idx = (...names) => head.findIndex(x => names.includes(x));
      di = idx("date","attendance_date","punch_date","datetime");
      ci = idx("code","emp_code","employee_code","employee_id","id","card_no");
      si = idx("status","punch","direction","type","in_out","remark");
      if (di < 0 || ci < 0 || si < 0) return { logs: [], unmatched: [], skipped: lines.length };
      rows = lines.slice(1).map(l => { const p = splitCsv(l); return { date:p[di] || "", code:p[ci] || "", status:p[si] || "" }; });
    } else {
      rows = lines.map(l => { const p = splitCsv(l); return { date:p[0] || "", code:p[1] || "", status:p[2] || "" }; });
    }
  }
  for (const r of rows) {
    const date = normalizeDate(r.date);
    if (!date) { skipped++; continue; }
    const code = String(r.code || "").trim();
    const emp = S.employees.find(x => x.code.toLowerCase() === code.toLowerCase() || String(x.id) === code);
    if (!emp) { unmatched.push(code); continue; }
    logs.push({ employeeId: emp.id, date, status: normalizeStatus(r.status) || "PRESENT" });
  }
  return { logs, unmatched: [...new Set(unmatched)], skipped };
}
function importSummary(res) {
  let s = res.logs.length + " attendance entry import ki gayi";
  if (res.skipped) s += "   •   " + res.skipped + " invalid line chhodi";
  if (res.unmatched.length) s += "   •   Unmatched code: " + res.unmatched.slice(0, 6).join(", ") + (res.unmatched.length > 6 ? " ..." : "");
  return s;
}
async function applyDeviceLogs(res) {
  await mutate(() => {
      res.logs.forEach(l => markAttendance(l.employeeId, l.date, l.status));
    deviceResult = importSummary(res);
  });
  toast(deviceResult);
}

document.addEventListener("click", async ev => {
  const b = ev.target.closest("[data-act]"); if (!b) return;
  const act = b.dataset.act, id = Number(b.dataset.id);
  try {
    switch (act) {
      case "tab": tab = b.dataset.tab; editingId = null; editingSales = null; editingTravel = null; editingAdvance = null; render(); break;
      case "pickDate": {
        const native = document.getElementById(b.dataset.target + "_native");
        if (native) { if (typeof native.showPicker === "function") native.showPicker(); else native.click(); }
        break;
      }
      case "setupSave": cfg.projectId = val("cfgProject").trim(); cfg.apiKey = val("cfgKey").trim();
        if (!cfg.projectId || !cfg.apiKey) { toast("Dono fields bharein"); break; }
        saveCfg(); toast("Config saved"); await cloudPull(false); render(); break;
      case "unlockAdmin": {
        const email = val("adminEmail").trim(), pass = val("adminPass");
        if (!pass) { toast("Password bharein"); break; }
        await adminSignIn(email, pass); toast("Admin unlock ho gaya"); render(); break;
      }
      case "offlineMode": auth.adminUnlocked = true; saveAuth(); render(); toast("Offline local mode"); break;
      case "lockAdmin": auth.adminUnlocked = false; auth.idToken = ""; auth.refreshToken = ""; auth.tokenTs = 0; saveAuth(); render(); break;
      case "forgotAdmin": await adminSendReset(ADMIN_EMAIL); toast("Password reset mail bhej diya: " + ADMIN_EMAIL); break;
      case "changeAdmin": {
        const old = val("oldPass"), p = val("newPass");
        if (!old) { toast("Current password bharein"); break; }
        if (p.length < 6 || p !== val("newPass2")) { toast("Naya password 6+ aur dono same hon"); break; }
        await adminSignIn(ADMIN_EMAIL, old);
        await authRequest("accounts:update", { idToken: auth.idToken, password: p, returnSecureToken: true });
        toast("Password badal gaya"); ["oldPass","newPass","newPass2"].forEach(i => setVal(i, "")); break;
      }
      case "saveEmp": {
        const n = val("empName").trim(), s = num("empSalary"), p = val("empPass"), rate = num("empRate"), yearlyLeave = num("empYearlyLeave");
        if (!n || !(s >= 0)) { toast("Naam aur salary sahi bharein"); break; }
        if (!(rate >= 0)) { toast("Rate per KM sahi bharein"); break; }
        if (!(yearlyLeave >= 0)) { toast("Yearly leave sahi bharein"); break; }
        if (editingId == null && p.length < 4) { toast("Password kam se kam 4 chars ka"); break; }
        let sickLeave = num("empSickLeave"), paidLeave = num("empPaidLeave");
        if (yearlyLeave > 0 && !val("empSickLeave").trim() && !val("empPaidLeave").trim()) {
          sickLeave = Number(prompt("Sick leave kitni din?", "0")) || 0;
          paidLeave = Number(prompt("Paid leave kitni din?", "0")) || 0;
          if (sickLeave < 0 || paidLeave < 0) { toast("Sick/Paid leave sahi bharein"); break; }
        }
        if (!(sickLeave >= 0) || !(paidLeave >= 0)) { toast("Sick/Paid leave sahi bharein"); break; }
        const extra = [val("empDesig"), dateVal("empJoining"), val("empPan"), val("empBank"), val("empPf"), rate, yearlyLeave, sickLeave, paidLeave];
        await mutate(() => {
          if (editingId == null) addEmployee(n, s, val("empCode"), sha256(p), ...extra);
          else updateEmployee(editingId, n, s, val("empCode"), p ? sha256(p) : "", ...extra);
          editingId = null; toast("Saved");
        }); break;
      }
      case "applyLeavePc": {
        const empId = Number(val("leaveEmp"));
        if (!empId) { toast("Employee chunein"); break; }
        const err = applyLeave(empId, dateVal("leaveDatePc"), num("leaveDaysPc"), b.dataset.status);
        if (err) { toast(err); break; }
        await mutate(() => toast("Leave request admin approval ke liye bhej diya"));
        break;
      }
      case "editEmp": editingId = id; render(); break;
      case "cancelEmp": editingId = null; render(); break;
      case "delEmp": {
        const e = S.employees.find(x => x.id === id);
        if (!confirm("Delete " + (e ? e.name : "") + "? Saari attendance, advance aur sales bhi delete honge.")) break;
        await mutate(() => { deleteEmployee(id); toast("Deleted"); }); break;
      }
      case "dayPrev": selectedDate = shiftDay(selectedDate, -1); render(); break;
      case "dayNext": selectedDate = shiftDay(selectedDate, 1); render(); break;
      case "dayToday": selectedDate = today(); render(); break;
      case "markAll": {
        if (!employees().length) { toast("Pehle employee add karein"); break; }
        const marks = attendanceOn(selectedDate);
        const applyAll = async () => { await mutate(() => { employees().forEach(e => setAttendance(e.id, selectedDate, "PRESENT")); toast("Sab Present mark ho gaye"); }); };
        askAttendancePassword(employees().some(e => marks[e.id]), applyAll); break;
      }
      case "mark": {
        const cur = attendanceOn(selectedDate)[id];
        const st = b.dataset.status;
        const next = cur === st ? "CLEAR" : st;
        askAttendancePassword(cur, async () => { await mutate(() => markAttendance(id, selectedDate, next)); }); break;
      }
      case "apprLeave": {
        const err = decideLeave(id, true);
        if (err) { toast(err); break; }
        await mutate(() => toast("Leave approved"));
        break;
      }
      case "rejLeave": {
        const err = decideLeave(id, false);
        if (err) { toast(err); break; }
        await mutate(() => toast("Leave reject ho gaya"));
        break;
      }
      case "passOk": {
        if ($("#passInput").value.trim() !== setting("attendance_password", "040608")) { toast("Galat password"); break; }
        const fn = pendingAttendanceChange; pendingAttendanceChange = null; $("#passModal").hidden = true;
        if (fn) await fn(); break;
      }
      case "passCancel": pendingAttendanceChange = null; $("#passModal").hidden = true; break;
      case "saveTarget": {
        const target = num("targetAmount"), base = num("targetBase");
        if (!(target > 0) || !(base >= 0)) { toast("Target aur base sahi bharein"); break; }
        const period = $("#targetPeriod").value;
        await mutate(() => { setTarget(salesViewEmployeeId, period, target, base); toast("Target save ho gaya"); }); break;
      }
      case "editTarget": salesViewEmployeeId = id; editingTarget = null; render(); break;
      case "cancelTarget": editingTarget = null; render(); break;
      case "delTarget": await mutate(() => { deleteTarget(id); toast("Deleted"); }); break;
      case "saveMonthly": {
        const month = val("saleMonth").trim();
        if (!/^\d{4}-\d{2}$/.test(month)) { toast("Month YYYY-MM hona chahiye"); break; }
        const amount = num("saleAmount");
        if (!(amount >= 0)) { toast("Sales amount sahi bharein"); break; }
        await mutate(() => { setMonthlySale(salesViewEmployeeId, month, amount); salesViewMonth = month; editingMonthly = null; toast("Monthly sales save ho gayi"); }); break;
      }
      case "editMonthly": editingMonthly = [id, b.dataset.month]; render(); break;
      case "cancelMonthly": editingMonthly = null; render(); break;
      case "delMonthly": await mutate(() => { deleteMonthlySale(id, b.dataset.month); toast("Deleted"); }); break;
      case "calcPeriod": {
        const m = val("viewMonth").trim();
        if (!/^\d{4}-\d{2}$/.test(m)) { toast("Month YYYY-MM hona chahiye"); break; }
        salesViewMonth = m; salesViewPeriod = $("#viewPeriod").value;
        render(); break;
      }
      case "viewPrev": salesViewMonth = salesViewPeriod === "YEARLY" ? shiftMonth(salesViewMonth, -12) : salesViewPeriod === "QUARTERLY" ? shiftMonth(salesViewMonth, -3) : shiftMonth(salesViewMonth, -1); render(); break;
      case "viewNext": salesViewMonth = salesViewPeriod === "YEARLY" ? shiftMonth(salesViewMonth, 12) : salesViewPeriod === "QUARTERLY" ? shiftMonth(salesViewMonth, 3) : shiftMonth(salesViewMonth, 1); render(); break;
      case "devSave": await mutate(() => {
        putSetting(DEV_URL, val("devUrl").trim()); putSetting(DEV_TOKEN, val("devToken").trim());
        toast("Device config save ho gaya");
      }); break;
      case "devSync": {
        const url = val("devUrl").trim(), token = val("devToken").trim();
        if (!url) { toast("Device URL bharein"); break; }
        status("busy");
        const res = await fetch(url, { headers: token ? { Authorization: "Bearer " + token } : {} });
        const text = await res.text();
        if (!res.ok) { status("err"); toast("Device error (" + res.status + ")"); break; }
        const parsed = parseDeviceLogs(text, true);
        status(""); await applyDeviceLogs(parsed); break;
      }
      case "devPick": $("#csvInput").click(); break;
      case "devSample": download("attendance_device_sample.csv", "date,code,status\n2026-12-07,EMP1,PRESENT\n2026-12-07,EMP2,ABSENT\n2026-12-07,EMP3,LEAVE", "text/csv"); break;
      case "salPrev": reportMonth = shiftMonth(reportMonth, -1); render(); break;
      case "salNext": reportMonth = shiftMonth(reportMonth, 1); render(); break;
      case "salShow": { const m = val("monthField").trim(); if (!/^\d{4}-\d{2}$/.test(m)) { toast("Month YYYY-MM hona chahiye"); break; } reportMonth = m; render(); break; }
      case "savePaid": {
        const amt = num("salPaidAmt_" + id);
        if (!(amt >= 0)) { toast("Salary paid amount sahi bharein"); break; }
        await mutate(() => {
          const prev = paymentRow(id, reportMonth);
          savePaidDates(id, reportMonth, dateVal("salPaid_" + id), prev ? prev.reimbursementPaidDate : "", amt);
          toast("Salary paid amount aur date save ho gaye");
        }); break;
      }
      case "saveCut": { const amt = num("cut_" + id); if (!(amt >= 0)) { toast("Advance kata sahi bharein"); break; }
        await mutate(() => { setManualDeduction(id, reportMonth, amt); toast("Advance kata save ho gaya"); }); break; }
      case "autoCut": await mutate(() => { clearManualDeduction(id, reportMonth); toast("Auto cut par wapas aa gaya"); }); break;
      case "slip": {
        if (!isPastMonth(reportMonth)) { toast("Sirf pichhle mahine ki slip"); break; }
        const e = S.employees.find(x => x.id === id); if (!e) break;
        const cutEl = document.getElementById("cut_" + id);
        if (cutEl) {
          const amt = num("cut_" + id); if (!(amt >= 0)) { toast("Advance kata sahi bharein"); break; }
          await mutate(() => { if (amt !== Math.round(advanceCut(id, reportMonth))) setManualDeduction(id, reportMonth, amt); });
        }
        printSlip(monthlyRow(e, reportMonth, satOn(), sunOn(), quota()), reportMonth); break;
      }
      case "salExcel": {
        const rows = employees().map(e => monthlyRow(e, reportMonth, satOn(), sunOn(), quota()));
        exportExcel("Salary_" + reportMonth + ".xls", "Salary Report " + reportMonth,
          ["Code","Name","Working","Present","Paid leave","Unpaid leave","Absent","Salary","FY salary paid","Advance cut","Salary payable","Salary paid amount","Salary paid date"],
          rows.map(r => { const p = paymentRow(r.employee.id, reportMonth); return [r.employee.code, r.employee.name, r.workingDays, r.present, r.paidLeave, r.unpaidLeave, r.absent, r.salary, fySalaryPaid(r.employee.id, reportMonth), r.advanceCut, r.payable, p ? p.salaryPaidAmount : 0, p ? fmtDate(p.salaryPaidDate) : ""]; }));
        break;
      }
      case "salCsv": {
        const rows = employees().map(e => monthlyRow(e, reportMonth, satOn(), sunOn(), quota()));
        exportCsv("Salary_" + reportMonth + ".csv",
          ["Code","Name","Working","Present","Paid leave","Unpaid leave","Absent","Salary","FY salary paid","Advance cut","Salary payable","Salary paid amount","Salary paid date"],
          rows.map(r => { const p = paymentRow(r.employee.id, reportMonth); return [r.employee.code, r.employee.name, r.workingDays, r.present, r.paidLeave, r.unpaidLeave, r.absent, r.salary, fySalaryPaid(r.employee.id, reportMonth), r.advanceCut, r.payable, p ? p.salaryPaidAmount : 0, p ? fmtDate(p.salaryPaidDate) : ""]; }));
        break;
      }
      case "salPdf": printSalaryReport(employees().map(e => monthlyRow(e, reportMonth, satOn(), sunOn(), quota())), reportMonth); break;
      case "saveSales": {
        const month = val("salesMonth").trim();
        if (!/^\d{4}-\d{2}$/.test(month)) { toast("Month YYYY-MM hona chahiye"); break; }
        const target = num("salesTarget"), achieved = num("salesAchieved"), base = num("salesBase");
        const paid = num("salesPaid") || 0, paidDate = dateVal("salesPaidDate");
        if (!(target > 0) || !(achieved >= 0) || !(base >= 0) || !(paid >= 0)) { toast("Target, achieved, base aur paid amount sahi bharein"); break; }
        const empId = Number($("#salesEmp").value);
        await mutate(() => { setSales(empId, month, target, achieved, base, paid, paidDate); editingSales = null; toast("Sales save ho gaya"); }); break;
      }
      case "editSales": editingSales = [id, b.dataset.month]; render(); break;
      case "cancelSales": editingSales = null; render(); break;
      case "delSales": await mutate(() => { deleteSales(id, b.dataset.month); toast("Deleted"); }); break;
      case "salesExcel": exportExcel("SalesIncentive.xls", "Sales Incentive",
        ["Code","Month","Target","Achieved","Complete %","Base","Commission","Paid amount","Paid date"],
        (S.sales || []).map(x => { const e = S.employees.find(y => y.id === x.employeeId); return [e ? e.code : "", x.month, x.target, x.achieved, achievementPct(x.target, x.achieved).toFixed(1), x.baseCommission, salesCommission(x), x.paidAmount, fmtDate(x.paidDate)]; })); break;
      case "addAdv": {
        const amount = num("advAmount"), cut = num("advCut") || 0;
        const kind = $("#advType") ? $("#advType").value : "SALARY";
        if (!(amount > 0) || cut < 0) { toast("Amount aur cut sahi bharein"); break; }
        await mutate(() => {
          if (editingAdvance) {
            updateAdvance(editingAdvance, Number($("#advEmp").value), dateVal("advDate"), amount, val("advNote"), cut, kind);
            editingAdvance = null; toast("Advance update ho gaya");
          } else {
            addAdvance(Number($("#advEmp").value), dateVal("advDate"), amount, val("advNote"), cut, kind);
            toast(kind === "TRAVEL" ? "Travel advance save ho gaya" : "Advance save ho gaya");
          }
        }); break;
      }
      case "editAdv": editingAdvance = id; render(); break;
      case "cancelAdv": editingAdvance = null; render(); break;
      case "delAdv": await mutate(() => { if (editingAdvance === id) editingAdvance = null; deleteAdvance(id); toast("Deleted"); }); break;
      case "saveTravel": {
        const empId = Number($("#teEmp").value), month = val("teMonth").trim();
        if (!empId) { toast("Employee chuno"); break; }
        if (!/^\d{4}-\d{2}$/.test(month)) { toast("Month YYYY-MM hona chahiye"); break; }
        const km = num("teKm"), hotel = num("teHotel"), food = num("teFood"), headAmount = num("teHeadAmount");
        if (!(km >= 0) || !(hotel >= 0) || !(food >= 0) || !(headAmount >= 0)) { toast("KM aur expenses sahi bharein"); break; }
        await mutate(() => {
          setTravelExpense(empId, month, km, hotel, food, val("teHeadName"), headAmount,
            num("tePayment") || 0, dateVal("tePaymentDate"));
          editingTravel = null; reportMonth = month; toast("Travel expense save ho gaya");
        }); break;
      }
      case "editTravel": editingTravel = [id, b.dataset.month]; render(); break;
      case "cancelTravel": editingTravel = null; render(); break;
      case "delTravel": await mutate(() => {
        deleteTravelExpense(id, b.dataset.month);
        if (editingTravel && editingTravel[0] === id && editingTravel[1] === b.dataset.month) editingTravel = null;
        toast("Deleted");
      }); break;
      case "travMonthPrev": reportMonth = shiftMonth(reportMonth, -1); editingTravel = null; render(); break;
      case "travMonthNext": reportMonth = shiftMonth(reportMonth, 1); editingTravel = null; render(); break;
      case "travMonthShow": {
        const m = val("teMonth").trim();
        if (!/^\d{4}-\d{2}$/.test(m)) { toast("Month YYYY-MM hona chahiye"); break; }
        reportMonth = m; editingTravel = null; render(); break;
      }
      case "saveSettings": {
        const n = parseInt(val("setLeaves"), 10);
        if (isNaN(n) || n < 0) { toast("Leave count sahi bharein"); break; }
        await mutate(() => { putSetting("leaves_per_year", n); putSetting("saturday_working", checked("setSat") ? "1" : "0"); putSetting("sunday_working", checked("setSun") ? "1" : "0"); putSetting("attendance_lock", checked("setLock") ? "1" : "0"); const p = val("setAttPass").trim(); putSetting("attendance_password", p || "040608"); toast("Settings saved"); }); break;
      }
      case "saveCfg": cfg.projectId = val("cfgProject").trim(); cfg.apiKey = val("cfgKey").trim(); saveCfg();
        toast(cfg.projectId && cfg.apiKey ? "Cloud config saved" : "Dono fields bharein"); break;
      case "syncUp": await cloudPush(false); break;
      case "syncDown": await cloudPull(false); break;
      case "exportJson": download("mayox_backup.json", exportJson(), "application/json"); break;
      case "importJson": $("#jsonInput").click(); break;
    }
  } catch (e) { toast(e.message || "Error"); status("err"); }
});

document.addEventListener("change", ev => {
  if (ev.target.id === "topEmp" && ev.target.value) {
    salesViewEmployeeId = Number(ev.target.value); editingMonthly = null; render();
  }
  if (ev.target.id === "dayPick") { const d = dateVal("dayPick"); if (d) { selectedDate = d; render(); } }
  if (ev.target.id.endsWith("_native")) {
    const id = ev.target.id.slice(0, -7), text = document.getElementById(id);
    if (text) { text.value = fmtDate(ev.target.value); text.dataset.iso = ev.target.value; }
  }
  if (ev.target.classList && ev.target.classList.contains("date-text")) {
    const iso = parseDate(ev.target.value);
    ev.target.dataset.iso = iso;
    const native = document.getElementById(ev.target.id + "_native");
    if (native) native.value = iso;
  }
  if (ev.target.id === "teEmp" && ev.target.value) {
    travelViewEmployeeId = Number(ev.target.value); editingTravel = null; render();
  }
  if (ev.target.id === "csvInput" && ev.target.files && ev.target.files[0]) {
    const file = ev.target.files[0];
    file.text().then(text => applyDeviceLogs(parseDeviceLogs(text, false))).catch(e => toast("CSV fail: " + e.message));
    ev.target.value = "";
  }
  if (ev.target.id === "jsonInput" && ev.target.files && ev.target.files[0]) {
    const file = ev.target.files[0];
    file.text().then(text => {
      importJson(text); saveState(); toast("Backup import ho gaya — ab Sync Up karein"); render();
    }).catch(e => toast("JSON fail: " + e.message));
    ev.target.value = "";
  }
});
document.addEventListener("input", ev => {
  if (ev.target.id === "empSearch") {
    empSearch = ev.target.value; render();
    const el = document.getElementById("empSearch");
    if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
  if (["teKm","teHotel","teFood","teHeadAmount"].includes(ev.target.id)) refreshTravelPreview();
});
$("#passInput").addEventListener("keydown", e => {
  if (e.key === "Enter") { e.preventDefault(); $("#passModal [data-act='passOk']").click(); }
});
$("#btnPull").addEventListener("click", () => cloudPull(false));
$("#btnPush").addEventListener("click", () => cloudPush(false));
(async function init() { await cloudPull(true); render(); setInterval(autoSync, 20000); })();
