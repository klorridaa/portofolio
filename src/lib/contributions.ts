import raw from "@/data/github-contributions.json";

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionData {
  username: string;
  fetchedAt: string;
  totalContributions: number;
  days: ContributionDay[];
}

const data = raw as ContributionData;

const CELL = 12;
const GAP = 4;
const STEP = CELL + GAP;
const LEFT = 32;
const TOP = 20;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const WEEKDAYS: Array<[number, string]> = [
  [1, "Sen"],
  [3, "Rab"],
  [5, "Jum"],
];

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function getContributions() {
  const days = [...data.days].sort((a, b) => a.date.localeCompare(b.date));
  const byDate = new Map(days.map((day) => [day.date, day]));
  const total = days.reduce((sum, day) => sum + day.count, 0);

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) currentStreak += 1;
    else break;
  }

  let longestStreak = 0;
  let run = 0;
  for (const day of days) {
    if (day.count > 0) {
      run += 1;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }

  const weeks: Array<Array<ContributionDay | null>> = [];
  if (days.length > 0) {
    const first = new Date(`${days[0].date}T00:00:00Z`);
    const last = new Date(`${days[days.length - 1].date}T00:00:00Z`);
    const cursor = new Date(first);
    cursor.setUTCDate(cursor.getUTCDate() - cursor.getUTCDay());

    while (cursor <= last) {
      const week: Array<ContributionDay | null> = [];
      for (let row = 0; row < 7; row += 1) {
        const day = new Date(cursor);
        day.setUTCDate(cursor.getUTCDate() + row);
        const iso = day.toISOString().slice(0, 10);
        week.push(byDate.get(iso) ?? null);
      }
      weeks.push(week);
      cursor.setUTCDate(cursor.getUTCDate() + 7);
    }
  }

  return {
    username: data.username,
    fetchedAt: data.fetchedAt,
    total,
    currentStreak,
    longestStreak,
    weeks,
  };
}

export function formatSyncDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function renderContributionsSvg(contributions: ReturnType<typeof getContributions>): string {
  const { username, total, currentStreak, longestStreak, weeks } = contributions;
  const width = LEFT + weeks.length * STEP + 4;
  const height = TOP + 7 * STEP + 2;
  const parts: string[] = [];

  const aria = `${total} kontribusi GitHub @${username} dalam setahun terakhir. Streak aktif ${currentStreak} hari, streak terpanjang ${longestStreak} hari.`;
  parts.push(
    `<svg class="contrib-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="min-width:${width}px" role="img" aria-label="${escapeXml(aria)}" shape-rendering="crispEdges">`
  );

  // Label bulan.
  let lastMonth = -1;
  let lastLabelWeek = -10;
  weeks.forEach((week, weekIndex) => {
    const firstDay = week.find((day): day is ContributionDay => day !== null);
    if (!firstDay) return;
    const month = Number(firstDay.date.slice(5, 7)) - 1;
    if (month !== lastMonth && weekIndex - lastLabelWeek >= 3) {
      parts.push(
        `<text class="contrib-month" x="${LEFT + weekIndex * STEP}" y="11">${MONTHS[month]}</text>`
      );
      lastMonth = month;
      lastLabelWeek = weekIndex;
    } else if (month !== lastMonth) {
      lastMonth = month;
    }
  });

  // Label hari.
  for (const [row, label] of WEEKDAYS) {
    parts.push(
      `<text class="contrib-weekday" x="${LEFT - 7}" y="${TOP + row * STEP + 9}" text-anchor="end">${label}</text>`
    );
  }

  // Kotak kontribusi.
  weeks.forEach((week, weekIndex) => {
    week.forEach((day, row) => {
      if (!day) return;
      const x = LEFT + weekIndex * STEP;
      const y = TOP + row * STEP;
      const delay = weekIndex * 0.012 + row * 0.014;
      const level = Math.max(0, Math.min(4, Number(day.level) || 0));
      parts.push(
        `<rect class="contrib-cell" data-level="${level}" x="${x}" y="${y}" width="${CELL}" height="${CELL}" style="--scan:${delay.toFixed(3)}"><title>${day.date}: ${day.count} kontribusi</title></rect>`
      );
    });
  });

  parts.push("</svg>");
  return parts.join("");
}
