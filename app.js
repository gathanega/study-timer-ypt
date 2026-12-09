const STORAGE_KEY = "nadi-study-state-v1"

const defaults = {
  targetHours: 4,
  studiedSeconds: 5700,
  streak: 7,
  sound: true,
  selectedSubject: "Matematika",
  sessions: [
    { name: "Matematika", seconds: 5400, color: "lime" },
    { name: "Fisika", seconds: 2700, color: "orange" },
    { name: "Bahasa Inggris", seconds: 1680, color: "blue" },
  ],
  bars: [58, 42, 72, 35, 61, 48, 40],
}

let state = loadState()
let timer = {
  mode: "focus",
  total: 25 * 60,
  remaining: 25 * 60,
  running: false,
  interval: null,
}

const $ = (selector) => document.querySelector(selector)
const timerValue = $("#timer-value")
const timerToggle = $("#timer-toggle")
const timerToggleText = $("#timer-toggle-text")
const subjectSelect = $("#subject-select")

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return saved ? { ...defaults, ...saved } : structuredClone(defaults)
  } catch {
    return structuredClone(defaults)
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function formatClock(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`
}

function formatStudyTime(seconds) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (hours === 0) return `${minutes}m`
  return `${hours}j ${minutes}m`
}

function renderTimer() {
  timerValue.textContent = formatClock(timer.remaining)
  timerToggleText.textContent = timer.running ? "Jeda sesi" : "Mulai fokus"
  $(".button-icon").textContent = timer.running ? "Ⅱ" : "▶"
  $("#timer-label").textContent = timer.mode === "focus" ? "FOCUS SESSION" : timer.mode === "short" ? "SHORT BREAK" : "LONG BREAK"
  $("#timer-sub").textContent = timer.running ? "Tetap di sini. Jangan buru-buru." : timer.mode === "focus" ? "Satu sesi. Satu niat." : "Tarik napas. Kembali sebentar lagi."
  document.title = timer.running ? `${formatClock(timer.remaining)} · Nadi` : "Nadi — Study with intention"
}

function renderDashboard() {
  const targetSeconds = state.targetHours * 3600
  const percent = Math.min(100, Math.round((state.studiedSeconds / targetSeconds) * 100))
  const remaining = Math.max(0, targetSeconds - state.studiedSeconds)
  $("#today-hours").textContent = formatStudyTime(state.studiedSeconds)
  $("#target-button").textContent = `${Number.isInteger(state.targetHours) ? state.targetHours : state.targetHours.toFixed(1)}j`
  $("#goal-percent").textContent = `${percent}%`
  $("#goal-ring").setAttribute("aria-label", `${percent} persen target harian`)
  $("#goal-progress").style.width = `${percent}%`
  $("#remaining-hours").textContent = formatStudyTime(remaining)
  $("#goal-message").textContent = percent >= 100 ? "Target tercapai." : percent >= 50 ? "Ritmemu mulai terbentuk." : "Bagus, tetap lanjut."
  $("#streak-count").textContent = state.streak
  $("#leader-time").textContent = formatStudyTime(state.studiedSeconds)
  subjectSelect.value = state.selectedSubject
  renderSubjects()
  renderBars()
}

function renderSubjects() {
  const list = $("#subject-list")
  const sorted = [...state.sessions].sort((a, b) => b.seconds - a.seconds).slice(0, 4)
  const max = Math.max(...sorted.map((item) => item.seconds), 1)
  list.innerHTML = sorted.map((item) => `
    <div class="subject-row">
      <span class="subject-dot ${item.color}" aria-hidden="true"></span>
      <span class="subject-name">${escapeHtml(item.name)}</span>
      <span class="subject-time">${formatStudyTime(item.seconds)}</span>
      <span class="subject-bar"><span style="width:${Math.max(8, Math.round((item.seconds / max) * 100))}%"></span></span>
    </div>
  `).join("")
}

function renderBars() {
  const labels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
  $("#bar-chart").innerHTML = state.bars.map((height, index) => `
    <div class="bar-col ${index === 6 ? "today" : ""}">
      <span class="bar" style="height:${height}%"></span>
      <span class="bar-day">${labels[index]}</span>
    </div>
  `).join("")
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character])
}

function toggleTimer() {
  timer.running = !timer.running
  if (timer.running) {
    timer.interval = window.setInterval(tick, 1000)
    showToast("Sesi dimulai. Fokus di satu hal.")
  } else {
    clearInterval(timer.interval)
    showToast("Sesi dijeda. Progresmu tetap aman.")
  }
  renderTimer()
}

function tick() {
  if (timer.remaining <= 0) {
    completeSession()
    return
  }
  timer.remaining -= 1
  if (timer.mode === "focus") {
    state.studiedSeconds += 1
    const subject = state.sessions.find((item) => item.name === state.selectedSubject)
    if (subject) subject.seconds += 1
  }
  if (timer.remaining % 5 === 0) saveState()
  renderTimer()
  if (timer.remaining % 10 === 0) renderDashboard()
}

function completeSession() {
  clearInterval(timer.interval)
  timer.running = false
  timer.remaining = timer.total
  if (timer.mode === "focus") state.streak += 1
  saveState()
  renderTimer()
  renderDashboard()
  showToast("Sesi selesai. Kamu hadir sampai akhir.")
  if (state.sound) beep()
}

function resetTimer() {
  clearInterval(timer.interval)
  timer.running = false
  timer.remaining = timer.total
  renderTimer()
  showToast("Timer di-reset.")
}

function chooseMode(mode) {
  timer.mode = mode
  timer.total = mode === "focus" ? 25 * 60 : mode === "short" ? 5 * 60 : 15 * 60
  timer.remaining = timer.total
  timer.running = false
  clearInterval(timer.interval)
  document.querySelectorAll(".mode-button").forEach((button) => button.classList.toggle("active", button.dataset.mode === mode))
  renderTimer()
}

function showToast(message) {
  const toast = $("#toast")
  toast.textContent = message
  toast.classList.add("visible")
  clearTimeout(showToast.timeout)
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 2600)
}

function beep() {
  try {
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.frequency.value = 620
    gain.gain.setValueAtTime(0.0001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.3)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.3)
  } catch {
    // Audio is optional. Timer completion must still work.
  }
}

function openTargetModal() {
  const modal = $("#target-modal")
  $("#target-input").value = state.targetHours
  if (typeof modal.showModal === "function") modal.showModal()
}

function saveTarget(event) {
  if (event.submitter?.value !== "default") return
  event.preventDefault()
  const value = Number($("#target-input").value)
  if (!Number.isFinite(value) || value < 1 || value > 12) {
    showToast("Target harus antara 1 dan 12 jam.")
    return
  }
  state.targetHours = value
  saveState()
  renderDashboard()
  $("#target-modal").close()
  showToast("Target harian diperbarui.")
}

function addSubject() {
  const name = window.prompt("Nama subjek baru")?.trim()
  if (!name) return
  if (state.sessions.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
    showToast("Subjek itu sudah ada.")
    return
  }
  state.sessions.push({ name: name.slice(0, 28), seconds: 0, color: "lime" })
  subjectSelect.add(new Option(name, name))
  state.selectedSubject = name
  saveState()
  renderDashboard()
  showToast(`${name} ditambahkan.`)
}

$("#timer-toggle").addEventListener("click", toggleTimer)
$("#timer-reset").addEventListener("click", resetTimer)
document.querySelectorAll(".mode-button").forEach((button) => button.addEventListener("click", () => chooseMode(button.dataset.mode)))
subjectSelect.addEventListener("change", (event) => { state.selectedSubject = event.target.value; saveState(); showToast(`Subjek: ${state.selectedSubject}`) })
$("#sound-toggle").addEventListener("click", () => { state.sound = !state.sound; saveState(); const button = $("#sound-toggle"); button.setAttribute("aria-pressed", state.sound); button.setAttribute("aria-label", state.sound ? "Matikan suara" : "Nyalakan suara"); showToast(state.sound ? "Suara timer aktif." : "Suara timer mati.") })
$("#target-button").addEventListener("click", openTargetModal)
$("#target-form").addEventListener("submit", saveTarget)
$("#add-subject").addEventListener("click", addSubject)
$("#leaderboard-info").addEventListener("click", () => showToast("Lingkaran belajar akan segera hadir."))
$("#clear-data").addEventListener("click", () => { if (window.confirm("Reset seluruh progres di perangkat ini?")) { localStorage.removeItem(STORAGE_KEY); state = structuredClone(defaults); renderDashboard(); showToast("Data dikembalikan ke demo awal.") } })
window.addEventListener("keydown", (event) => { if (event.code === "Space" && event.target.tagName !== "INPUT" && event.target.tagName !== "SELECT" && event.target.tagName !== "TEXTAREA") { event.preventDefault(); toggleTimer() } })

const date = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long" }).format(new Date())
$("#current-date").textContent = date
renderTimer()
renderDashboard()
