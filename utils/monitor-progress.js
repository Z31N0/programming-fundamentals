import fs from "fs";

// read json array from file
const expectedRates = JSON.parse(fs.readFileSync("expected-progress.json", "utf8"));
function readTopicFromCmd() {
  for(let i = 0; i < process.argv.length; ++i) {
    if (process.argv[i].startsWith("-topic=")) {
      return parseInt(process.argv[i].split("=")[1]);
    }
  }
  return -1;
}

function readTestFile(i) {
  try {
    const data = fs.readFileSync(`test-results-v${i}.xml`, "utf8").split("\n")[1];

    let time = data.match(/time="([^"]*)"/)[1];
    let tests = parseInt(data.match(/tests="([^"]*)"/)[1]);
    let failures = parseInt(data.match(/failures="([^"]*)"/)[1]);
    let success = tests - failures;
    let rate = (success / tests);

    return {
      suite: i,
      time,
      tests,
      failures,
      success,
      rate
    };
  } catch (e) {
    return {
      suite: i,
      rate: 0,
      failed: true
    };
  }
}

function rate2percent(rate) {
  return Math.round(rate * 100);
}

const topic = readTopicFromCmd();
const min = expectedRates[topic].min;
const expected = expectedRates[topic].expected;


const res = readTestFile(topic);
if (res.rate < min ) {
  console.log(`At least ${rate2percent(min)}% of tests should succeed but got ${rate2percent(res.rate)}% for topic ${topic}`);
  process.exit(1);
} else if (res.rate < expected) {
  console.log(`Expected at least ${rate2percent(expected)}% of tests to succeed  but got ${rate2percent(res.rate)}% for topic ${topic}`);
  process.exit(99);
} else {
  console.log(`${rate2percent(res.rate)}% of tests succeeded for topic ${topic} (expected at least ${rate2percent(expected)}%)`);
  process.exit(0);
}


