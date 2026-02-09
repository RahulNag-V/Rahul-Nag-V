import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const git = simpleGit();
const path = "./data.json";

// Random commit logic
function randomCommits() {
  const roll = Math.random();

  if (roll < 0.10) return 0; // 25% chance = no commit
  if (roll < 0.20) return 1; // 35% chance = 1 commit
  return Math.floor(Math.random() * 9) + 12; // 40% chance = 12–20 commits
}

// ================= CONFIG =================

// Target year
const YEAR = 2026;

// Target month (0-based: Jan=0, Aug=7)
const MONTH = 1;

// Day range inside the month
const START_DAY = 1; // from day 1
const END_DAY = 17; // to day 4

// ==========================================

async function makeRangeCommits() {
  const start = moment({ year: YEAR, month: MONTH, day: START_DAY });
  const end = moment({ year: YEAR, month: MONTH, day: END_DAY });

  let day = start.clone();

  while (day.isSameOrBefore(end)) {
    const commitsToday = randomCommits();

    console.log(`${day.format("YYYY-MM-DD")} → ${commitsToday} commits`);

    for (let i = 0; i < commitsToday; i++) {
      const commitTime = day
        .clone()
        .hour(Math.floor(Math.random() * 24))
        .minute(Math.floor(Math.random() * 60))
        .second(Math.floor(Math.random() * 60))
        .format();

      const data = { date: commitTime, commit: i + 1 };

      await jsonfile.writeFile(path, data, { spaces: 2 });
      await git.add(path);
      await git.commit(`Commit ${i + 1} on ${commitTime}`, {
        "--date": commitTime,
      });
    }

    day.add(1, "day");
  }

  await git.push();
  console.log(`\n✅ Commits pushed from day ${START_DAY} to ${END_DAY}`);
}

makeRangeCommits().catch((err) => {
  console.error("❌ Error:", err);
});
