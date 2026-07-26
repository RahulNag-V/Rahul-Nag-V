import jsonfile from "jsonfile";
import moment from "moment";
import simpleGit from "simple-git";

const git = simpleGit();
const path = "./data.json";

// ================= CONFIG ==================

// Start Date
const START_DATE = moment("2026-07-22");

// End Date
const END_DATE = moment("2026-07-26");

// Commits per day
const COMMITS_PER_DAY = 10;

// ==========================================

async function makeRangeCommits() {
  let day = START_DATE.clone();

  while (day.isSameOrBefore(END_DATE, "day")) {
    console.log(`${day.format("YYYY-MM-DD")} → ${COMMITS_PER_DAY} commits`);

    for (let i = 0; i < COMMITS_PER_DAY; i++) {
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
    `\n✅ ${COMMITS_PER_DAY} commits/day pushed from ${START_DATE.format(
      "YYYY-MM-DD"
    )} to ${END_DATE.format("YYYY-MM-DD")}`
  );
}

makeRangeCommits().catch((err) => {
  console.error("❌ Error:", err);
});
