const LAUNCH_DATE = "2020-09-30"
const DAYS_PER_RELEASE = 42

// Releases that break the 6-week, +0.1 pattern.
// Versions are in tenths (27 = 2.7) to avoid floating-point errors.
// Must stay in chronological order.
const exceptions: ReadonlyArray<readonly [date: string, tenths: number]> = [
  [LAUNCH_DATE, 10],
  ["2021-07-21", 20],
  ["2022-05-31", 27], // 2.6 was extended
  ["2022-07-13", 28], // Resync to Wednesday
  ["2022-08-24", 30],
  ["2022-09-28", 31], // 5 week schedule
  ["2022-11-02", 32], // 5 week schedule
  ["2022-12-07", 33], // 5 week schedule
  ["2023-08-16", 40],
  ["2024-08-28", 50],
  ["2025-09-10", 60],
  ["2026-08-12", 70],
]

const namedVersions = new Map<string, string>([
  ["6.0", "Luna I"],
  ["6.1", "Luna II"],
  ["6.2", "Luna III"],
  ["6.3", "Luna IV"],
  ["6.4", "Luna V"],
  ["6.5", "Luna VI"],
  ["6.6", "Luna VII"],
  ["6.7", "Luna VIII"],
])

export function getWeeksSinceLaunch(date: string): number {
  const ms = new Date(date).getTime() - new Date(LAUNCH_DATE).getTime()
  return ms / (7 * 24 * 3600 * 1000)
}

export function getVersionNumber(weeksSinceLaunch: number): number {
  // The epsilon guards against 41.9999999 flooring to 41
  const day = Math.floor(weeksSinceLaunch * 7 + 1e-6)

  let lowerDay = 0
  let lowerTenths = 10
  let cap = Infinity

  for (const [date, tenths] of exceptions) {
    const exceptionDay = Math.round(getWeeksSinceLaunch(date) * 7)
    if (exceptionDay > day) {
      cap = tenths - 1 // never reach the next exception early
      break
    }
    lowerDay = exceptionDay
    lowerTenths = tenths
  }

  const releases = Math.floor((day - lowerDay) / DAYS_PER_RELEASE)
  return Math.min(lowerTenths + releases, cap) / 10
}

export function version(date: string): string {
  const weeksSinceLaunch = getWeeksSinceLaunch(date)
  if (Number.isNaN(weeksSinceLaunch)) throw new Error(`Invalid date: ${date}`)
  if (weeksSinceLaunch < 0) return "1.0"

  const versionString = getVersionNumber(weeksSinceLaunch).toFixed(1)
  return namedVersions.get(versionString) ?? versionString
}