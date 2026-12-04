import {
  Opportunity,
  StudyBlock,
  StudyStreakState,
  WeekdayKey,
} from "../../types/career";

const WEEKDAYS: WeekdayKey[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function buildWeeklySchedule(
  weeklyHours: number,
  branch: string,
  topGapSkill: string
): StudyBlock[] {
  const clampedHours = Math.max(4, Math.min(30, Math.round(weeklyHours)));
  // Distribute cleanly across 5 study days + 1 weekend build + 1 light review/rest or 7 balanced slots
  const weights = [0.14, 0.14, 0.14, 0.12, 0.12, 0.22, 0.12];
  const raw = weights.map((w) =>
    Math.max(0.5, Math.round(clampedHours * w * 2) / 2)
  );
  let diff =
    Math.round((clampedHours - raw.reduce((a, b) => a + b, 0)) * 2) / 2;
  let idx = 5; // adjust Saturday project sprint first
  while (Math.abs(diff) >= 0.5) {
    const step = diff > 0 ? 0.5 : -0.5;
    if (raw[idx] + step >= 0.5) {
      raw[idx] += step;
      diff = Math.round((diff - step) * 2) / 2;
    }
    idx = (idx + 1) % 7;
  }

  const focusTemplates = [
    `Core fundamentals & ${branch} reading`,
    `Skill-gap drill: ${topGapSkill}`,
    `Hands-on coding / DSA pattern practice`,
    `Micro-curriculum drill & notes`,
    `Practice Arena timed check + weak area fix`,
    `Weekend portfolio project build sprint`,
    `Weekly review, README polish & opportunity prep`,
  ];

  const defaultSlots = [
    "19:00–20:30",
    "19:00–20:30",
    "19:00–20:30",
    "19:30–21:00",
    "19:00–20:30",
    "10:00–13:00",
    "17:00–18:30",
  ];

  return WEEKDAYS.map((day, i) => ({
    day,
    timeSlot: defaultSlots[i],
    focus: focusTemplates[i],
    hours: raw[i],
    completed: false,
  }));
}

export function buildIcsCalendar(
  blocks: StudyBlock[],
  opportunities: Opportunity[],
  studentName: string,
  referenceDate = new Date()
): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const formatIcsDate = (d: Date) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
      d.getUTCHours()
    )}${pad(d.getUTCMinutes())}00Z`;

  const dayToOffset: Record<WeekdayKey, number> = {
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
    Sun: 0,
  };

  const escapeText = (t: string) =>
    t
      .replace(/\\/g, "\\\\")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;")
      .replace(/\n/g, "\\n");

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CareerOS//Study & Opportunity Planner//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeText(studentName)} CareerOS Plan`,
  ];

  const currentDow = referenceDate.getUTCDay();
  const mondayBase = new Date(referenceDate);
  const daysToNextMonday = (1 - currentDow + 7) % 7 || 7;
  mondayBase.setUTCDate(referenceDate.getUTCDate() + daysToNextMonday);
  mondayBase.setUTCHours(0, 0, 0, 0);

  blocks.forEach((b, i) => {
    const offset = b.day === "Sun" ? 6 : dayToOffset[b.day] - 1;
    const start = new Date(mondayBase);
    start.setUTCDate(mondayBase.getUTCDate() + offset);
    const startHourMatch = b.timeSlot.match(/(\d{1,2}):(\d{2})/);
    const sh = startHourMatch ? Number(startHourMatch[1]) : 19;
    const sm = startHourMatch ? Number(startHourMatch[2]) : 0;
    start.setUTCHours(sh, sm, 0, 0);

    const end = new Date(
      start.getTime() + Math.max(30, Math.round(b.hours * 60)) * 60000
    );

    lines.push(
      "BEGIN:VEVENT",
      `UID:careeros-study-${b.day}-${i}@careeros.local`,
      `DTSTAMP:${formatIcsDate(referenceDate)}`,
      `DTSTART:${formatIcsDate(start)}`,
      `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${escapeText(`CareerOS Study (${b.hours}h): ${b.focus}`)}`,
      `DESCRIPTION:${escapeText(`Scheduled ${b.day} block (${b.timeSlot}) for ${studentName}.`)}`,
      "END:VEVENT"
    );
  });

  opportunities
    .filter((o) => o.daysLeft <= 21)
    .slice(0, 5)
    .forEach((opp, idx) => {
      const due = new Date(referenceDate);
      due.setUTCDate(referenceDate.getUTCDate() + Math.max(0, opp.daysLeft));
      due.setUTCHours(17, 0, 0, 0);
      const dueEnd = new Date(due.getTime() + 60 * 60000);

      lines.push(
        "BEGIN:VEVENT",
        `UID:careeros-opp-${opp.id}-${idx}@careeros.local`,
        `DTSTAMP:${formatIcsDate(referenceDate)}`,
        `DTSTART:${formatIcsDate(due)}`,
        `DTEND:${formatIcsDate(dueEnd)}`,
        `SUMMARY:${escapeText(`Deadline: ${opp.title} (${opp.category})`)}`,
        `DESCRIPTION:${escapeText(`${opp.organizer} · ${opp.prizeOrStipend} · Skills: ${opp.skillsSharpened.join(", ")}`)}`,
        "END:VEVENT"
      );
    });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function logStudyStreakToday(
  current: StudyStreakState | undefined,
  todayDate = new Date()
): { streak: StudyStreakState; alreadyLoggedToday: boolean } {
  const isoDay = todayDate.toISOString().slice(0, 10);
  const dowNames: WeekdayKey[] = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];
  const todayKey = dowNames[todayDate.getDay()];

  const base: StudyStreakState = current ?? {
    count: 2,
    lastLoggedDate: null,
    loggedDays: ["Mon", "Tue"],
  };

  if (base.lastLoggedDate === isoDay) {
    return { streak: base, alreadyLoggedToday: true };
  }

  const nextLoggedDays = base.loggedDays.includes(todayKey)
    ? base.loggedDays
    : [...base.loggedDays, todayKey];

  return {
    alreadyLoggedToday: false,
    streak: {
      count: base.count + 1,
      lastLoggedDate: isoDay,
      loggedDays: nextLoggedDays,
    },
  };
}
