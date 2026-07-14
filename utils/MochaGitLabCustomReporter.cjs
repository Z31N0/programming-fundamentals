const mocha = require("mocha");
const JUnit = require("mocha-junit-reporter");
const Dot = mocha.reporters.Dot;
const Base = mocha.reporters.Base;

function setOutputFile(options){
  if (options.reporterOptions && options.reporterOptions.mochaFile) {
    console.log("// outputFile is already set.",options.files[0]);
    return;
  }
  if( options.files.length>1){
    console.log("// More than one test file, outputFile should not be set (default).")
    return;
  }

  let file = path2filename(options.files[0]);
  if (!file.startsWith("testTopic") || !file.endsWith(".js")) {
    console.log("// Unexpected test file, outputFile should not be set (default).", file);
    return;
  }

  let nr = file.replace("testTopic", "").replace(".js", "");
  let outputFile = `test-results-v${nr}.xml`;

  console.log("setOutputFile",nr);

  if (!options.reporterOptions) options.reporterOptions = {};
  options.reporterOptions.mochaFile = outputFile;

}

function path2filename(path){
  let parts = path.split("/");
  return parts[parts.length - 1];
}

function MochaGitLabCustomReporter(runner, options) {
  Base.call(this, runner, options);
  setOutputFile(options);
  this._junitReporter = new JUnit(runner, options);
  this._dotReporter = new Dot(runner, options);
  return this;
}
MochaGitLabCustomReporter.prototype.__proto__ = Base.prototype;

module.exports = MochaGitLabCustomReporter;
