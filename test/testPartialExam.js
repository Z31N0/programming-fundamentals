import {createTestCase} from "./utils.js";
import path from "path";


const ex1 = '*-******-********-**********-**************-******************-********************';
const ex5 = "*-******-*****-**********-**************-***************-**************-****************-****************-*****************-****************-********************--*-******-*******-**********-**************-***************-****************-*****************-******************-*******************-********************-*********************";

describe("Partial Exam", function () {
  const p = path.join(path.resolve(), `./exercises/partialexam/solution.js`);
  this.slow(250);

  describe("Do nothing just print twice", function () {
    it("Do nothing just print twice", createTestCase(p)
      .withInput(0)
      .andExpectedOutput(...(ex1+"--"+ex1).split("-")));
  });

  describe("The hardest one", function () {
    it("The hardest one", createTestCase(p)
      .withInput(4)
      .andExpectedOutput(...(ex5).split("-")));
  });
});



