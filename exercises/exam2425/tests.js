import assert from "assert";
import { findFirstIndex, takeChars, split} from "./open1.js";
import { parseTime, difference, toSeconds, fromSeconds, createTime } from "./open2.js";
import { convertTableData } from "./open3.js";

describe("Exam", function () {
  describe("File V1", function () {

    const sentence = "Aardbei Banaan Citroen";
    const enumeration = "Aardbei,Banaan,Citroen";

    describe("findFirstIndex", function () {
      it("First", function () {
        assert.strictEqual(findFirstIndex(sentence, "A"), 0);
      });
      it("Middle", function () {
        assert.strictEqual(findFirstIndex(sentence, "B"), 8);
      });
      it("(Somewhat) End", function () {
        assert.strictEqual(findFirstIndex(sentence, "C"), 15);
      });
      it("Not found", function () {
        assert.strictEqual(findFirstIndex(sentence, "D"), -1);
      });
    });


    describe("takeChars", function () {
      it("First", function () {
        assert.strictEqual(takeChars(sentence, 0, 7), "Aardbei");
      });
      it("Rest", function () {
        assert.strictEqual(takeChars(sentence, 8, sentence.length), "Banaan Citroen");
      });
      it("Rest with space", function () {
        assert.strictEqual(takeChars(sentence, 7, sentence.length), " Banaan Citroen");
      });
      it("Middle", function () {
        assert.strictEqual(takeChars(sentence, 8, 14), "Banaan");
      });
      it("Last", function () {
        assert.strictEqual(takeChars(sentence, 15, sentence.length), "Citroen");
      });
    });


    describe("split", function () {

      it("Simple space", function () {
        assert.deepStrictEqual(split(sentence, " "), ["Aardbei", "Banaan", "Citroen"]);
      });

      it("Simple comma", function () {
        assert.deepStrictEqual(split(enumeration, ","), ["Aardbei", "Banaan", "Citroen"]);
      });

      it("Not present comma", function () {
        assert.deepStrictEqual(split(sentence, ","), [sentence]);
      });

    });
  });


  describe("File V2", function () {
    describe("Create", function () {
      it("Simple", function () {
        assert.deepStrictEqual(createTime(1,2,3), {h:1,m:2,s:3});
      });
      it("Missing seconds", function () {
        assert.strictEqual(createTime(1,2), null);
      });

      it("Illegal seconds", function () {
        assert.strictEqual(createTime(1,2, -3), null);
      });

      it("Illegal minutes", function () {
        assert.strictEqual(createTime(1,"two", 3), null);
      });

      it("Illegal minutes (II)", function () {
        assert.strictEqual(createTime(1,60, 3), null);
      });

      it("Illegal hours", function () {
        assert.strictEqual(createTime(25,2, 3), null);
      });

    });
    describe("parse", function () {
      it("3 parts", function () {
        assert.deepStrictEqual(parseTime("1:2:3"), {h:1,m:2,s:3});
      });
      it("2 parts", function () {
        assert.deepStrictEqual(parseTime("1:2"), {h:1,m:2,s:0});
      });
      it("1 parts", function () {
        assert.deepStrictEqual(parseTime("1"), null);
      });
      it("Non ints", function () {
        assert.deepStrictEqual(parseTime("pm 1:2:3"), null);
      });
    });

    describe("toSeconds/fromSeconds", function () {
      it("toSeconds fromSeconds", function () {
        assert.deepStrictEqual(toSeconds(fromSeconds(10000)), 10000);
      });

      it("toSeconds", function () {
        assert.deepStrictEqual(toSeconds({h:1,m:2,s:3}), 3723);
      });

      it("fromSeconds", function () {
        assert.deepStrictEqual(fromSeconds(3723), {h:1,m:2,s:3});
      });
    });

    describe("difference", function (){
      it ("A second more", function (){
        assert.deepStrictEqual(difference({h:1,m:2,s:2},{h:1,m:2,s:3}), {h:0,m:0,s:1});
      });
      it ("A second less", function (){
        assert.deepStrictEqual(difference({h:1,m:2,s:3},{h:1,m:2,s:2}), {h:0,m:0,s:1});
      });

      it ("A minute more", function (){
        assert.deepStrictEqual(difference({h:1,m:3,s:3},{h:1,m:2,s:3}), {h:0,m:1,s:0});
      });
      it ("A minute less", function (){
        assert.deepStrictEqual(difference({h:1,m:1,s:3},{h:1,m:2,s:3}), {h:0,m:1,s:0});
      });

      it ("An hour more", function (){
        assert.deepStrictEqual(difference({h:2,m:2,s:3},{h:1,m:2,s:3}), {h:1,m:0,s:0});
      });
      it ("An hour less", function (){
        assert.deepStrictEqual(difference({h:0,m:2,s:3},{h:1,m:2,s:3}), {h:1,m:0,s:0});
      });

      it ("Spill over", function (){
        assert.deepStrictEqual(difference({h:5,m:0,s:0},{h:4,m:59,s:59}), {h:0,m:0,s:1});
        assert.deepStrictEqual(difference( {h:4,m:59,s:59}, {h:5,m:0,s:0}), {h:0,m:0,s:1});
      });

      it ("combo more", function (){
        assert.deepStrictEqual(difference({h:5,m:23,s:38},{h:3,m:13,s:40}), {h:2,m:9,s:58});
      });
      it ("Combo less", function (){
        assert.deepStrictEqual(difference({h:3,m:13,s:40},{h:5,m:23,s:38}), {h:2,m:9,s:58});
      });
    });


  });

  describe("File V3", function () {

    const testData = [
      ["Alice", "1234-70", "08:30:34", "10:10:11", "C"],
      ["Bob", "8456-17", "08:32:00", "11:00:12", "B"],
      ["Carol", "5463-31", "08:45:12", "12:30:00", "A"],
      ["Karol", "5463-32", "08:45:12", "12:30:00", "A"],
    ];

    it ("Data is not longer array of arrays", function (){
      const result = convertTableData(testData);
      for(const elem of result) {
        assert.ok(!Array.isArray(elem));
      }
    });

    it ("Karol is a fake student", function (){
      const result = convertTableData(testData);
      assert.equal(result.length, 3);
      for(const elem of result) {
        assert.ok(elem.studentNumber); // there is a studentNumber and it is not false.
      }
    });

    it ("Names are in same order", function (){
      const result = convertTableData(testData);
      assert.equal(result[0].name, "Alice");
      assert.equal(result[1].name, "Bob");
      assert.equal(result[2].name, "Carol");
    });

    it ("Scores are ints", function (){
      const result = convertTableData(testData);
      assert.strictEqual(result[0].score, 13);
      assert.strictEqual(result[1].score, 16);
      assert.strictEqual(result[2].score, 19);
    });

    it ("Duration is computed", function (){
      const result = convertTableData(testData);
      assert.deepStrictEqual(result[0].duration, {h:1,m:39,s:37});
      assert.deepStrictEqual(result[1].duration, {h:2,m:28,s:12});
      assert.deepStrictEqual(result[2].duration, {h:3,m:44,s:48});
    });
  });
});
