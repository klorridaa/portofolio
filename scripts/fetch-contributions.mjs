#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "src/data/github-contributions.json");

// Akun default klorridaa: github.com/fchrii mengembalikan 404 saat implementasi.
// Override lewat env GITHUB_USERNAME / GH_USERNAME.
const username =
  process.env.GITHUB_USERNAME || process.env.GH_USERNAME || "klorridaa";
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function main() {
  if (!token) {
    console.warn(
      "[contributions] GITHUB_TOKEN tidak diset; memakai data terakhir."
    );
    return;
  }

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "klorridaa-portofolio",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: username } }),
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const payload = await res.json();
    if (Array.isArray(payload.errors) && payload.errors.length > 0) {
      throw new Error(payload.errors.map((e) => e?.message ?? "error").join("; ").slice(0, 180));
    }

    const calendar = payload?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar || !Array.isArray(calendar.weeks)) {
      throw new Error("kalender kontribusi kosong");
    }

    const today = new Date().toISOString().slice(0, 10);
    const days = calendar.weeks
      .flatMap((week) => week.contributionDays ?? [])
      .map((day) => ({
        date: String(day.date),
        count: Number(day.contributionCount) || 0,
        level: LEVELS[day.contributionLevel] ?? 0,
      }))
      .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day.date) && day.date <= today)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (days.length === 0) throw new Error("tidak ada hari kontribusi");

    const total = Number(calendar.totalContributions);
    if (!Number.isFinite(total) || total < 0) {
      throw new Error("total kontribusi tidak valid");
    }

    const next = {
      username,
      fetchedAt: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
      totalContributions: total,
      days,
    };

    const tmpFile = `${outFile}.tmp`;
    await fs.writeFile(tmpFile, `${JSON.stringify(next, null, 2)}\n`, "utf8");
    await fs.rename(tmpFile, outFile);
    console.log(
      `[contributions] ${username}: ${total} kontribusi, ${days.length} hari`
    );
  } catch (error) {
    // Jangan pernah log token. Pesan dibatasi agar aman.
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[contributions] gagal ambil data (${message.slice(0, 180)}); memakai data terakhir.`
    );
  }
}

await main();
