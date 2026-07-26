import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const git = simpleGit();
const path = "./data.json";

// Random commit logic
function randomCommits() {
  const roll = Math.random();

  if (roll < 0.10) return 0; // 10% chance = no commit
  if (roll < 0.20) return 1; // 10% chance = 1 commit
  return Math.floor(Math.random() * 9) + 12; // 80% chance = 12–20 commits
}

// ================= CONFIG =================

// Start Date
const START_DATE = moment("2026-07-23");

// End Date
const END_DATE = moment("2026-07-26");

// ==========================================

async function makeRangeCommits() {
  let day = START_DATE.clone();

  while (day.isSameOrBefore(END_DATE, "day")) {
    const commitsToday = randomCommits();

    console.log(`${day.format("YYYY-MM-DD")} → ${commitsToday} commits`);

    for (let i = 0; i < commitsToday; i++) {
      const commitTime = day
        .clone()
        .hour(Math.floor(Math.random() * 24))
        .minute(Math.floor(Math.random() * 60))
        .second(Math.floor(Math.random() * 60))
        .format();

      const data = {
        date: commitTime,
        commit: i + 1,
      };

      await jsonfile.writeFile(path, data, { spaces: 2 });
      await git.add(path);

      await git.commit(`Commit ${i + 1} on ${commitTime}`, {
        "--date": commitTime,
      });
    }

    day.add(1, "day");
  }

  await git.push();
  console.log(
    `\n✅ Commits pushed from ${START_DATE.format("YYYY-MM-DD")} to ${END_DATE.format("YYYY-MM-DD")}`
  );
}

makeRangeCommits().catch((err) => {
  console.error("❌ Error:", err);
});
