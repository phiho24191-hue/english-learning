import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { qs, opts, ts } from "../src/data/articles.js";
import unit02 from "../src/data/unit02.js";
import unit03 from "../src/data/unit03.js";
import unit04 from "../src/data/unit04.js";
import comparisons from "../src/data/unit05Comparisons.js";
import agreement, { subjectPairs } from "../src/data/unit06.js";
import relativeClauses from "../src/data/unit07.js";
import wordOrder from "../src/data/unit08.js";
import {
  baseRules,
  buildSentence,
  endingRules,
  forms,
  mistakes,
  questions,
  subjects,
  translations,
  verbs,
} from "../src/data/unit05.js";

function checkQuiz(questions) {
  for (const [stem, options, index, why] of questions) {
    assert.ok(stem && why && Number.isInteger(index) && options[index], stem);
    assert.equal(new Set(options).size, options.length, stem);
  }
}
test("Article questions and translations", () => {
  assert.equal(qs.length, 20);
  assert.equal(ts.length, 10);
  checkQuiz(qs.map(([stem, key, why]) => [stem, opts, key, why]));
});
test("Unit 05 grammar, quiz and translations", () => {
  assert.equal(endingRules.length, 6);
  assert.equal(baseRules.length, 6);
  assert.equal(mistakes.length, 8);
  assert.equal(questions.length, 20);
  checkQuiz(questions);
  assert.equal(translations.length, 12);
  for (const [vi, en, why] of translations) assert.ok(vi && en && why);
});
test("Unit 05 changes agreement and keeps the base verb after auxiliaries", () => {
  assert.equal(subjects.length * verbs.length * Object.keys(forms).length, 500);
  for (const subject of subjects) {
    const [name, , thirdPerson] = subject;
    for (const verb of verbs) {
      const [base, third, , object] = verb;
      const inflected = thirdPerson ? third : base;
      for (const form of Object.keys(forms)) {
        const [en, vi, why] = buildSentence(subject, verb, form);
        assert.ok(vi && why && !why.includes("undefined"));
        const text = en.replace(/[\[\]]/g, "");
        if (form === "question") {
          assert.ok(text.startsWith(thirdPerson ? "Does " : "Do "));
          assert.ok(text.endsWith(` ${base} ${object}?`));
          assert.ok(!vi.includes("có có"));
        } else {
          const expected = {
            affirmative: inflected,
            negative: (thirdPerson ? "doesn’t " : "don’t ") + base,
            never: "never " + inflected,
            can: "can " + base,
          };
          assert.equal(text, `${name} ${expected[form]} ${object}.`);
        }
      }
    }
  }
});
test("Comparisons preserves the textbook sequence and separate practice", () => {
  const { groups, words, translations, discussion, notes } = comparisons;
  assert.deepEqual(
    groups.map(([, , items]) => items.length),
    [10, 4, 5, 10],
  );
  assert.equal(words.flatMap((word) => word[6]).length, 21);
  for (const [
    term,
    ipa,
    pos,
    meaning,
    family,
    phrases,
    examples,
    work,
  ] of words) {
    assert.ok(term && ipa && pos && meaning && family.length && phrases.length);
    for (const [en, vi] of [...examples, work]) assert.ok(en && vi, term);
  }
  for (const [, , questions] of groups)
    for (const [, options] of questions) assert.equal(options.length, 4);
  for (const [stem] of groups[1][2])
    assert.ok(
      groups[1][1].join(" ").includes("(" + parseInt(stem, 10) + ") ___"),
    );
  for (const [, rows] of notes)
    for (const [, , ...examples] of rows)
      for (const [en] of examples) assert.match(en, /\[[^\]]+\]/);
  assert.ok(translations.length >= 10 && discussion.length >= 7);
});
test("Agreement preserves the check-up, ETS, Parts 5–7 and separate practice", () => {
  const { groups, words, translations, discussion, notes } = agreement;
  assert.deepEqual(
    groups.map(([, , items]) => items.length),
    [12, 7, 10, 4, 5, 10],
  );
  assert.equal(words.flatMap((word) => word[6]).length, 11);
  for (const [
    term,
    ipa,
    pos,
    meaning,
    family,
    phrases,
    examples,
    work,
  ] of words) {
    assert.ok(term && ipa && pos && meaning && family.length && phrases.length);
    for (const [en, vi] of [...examples, work]) assert.ok(en && vi, term);
  }
  for (const [groupIndex, [, , questions]] of groups.entries()) {
    for (const [
      i,
      [stem, options, correct, , sentence],
    ] of questions.entries()) {
      assert.equal(options.length, groupIndex === 0 && i < 9 ? 5 : 4);
      assert.ok(stem.includes("___") || sentence, stem);
      if (groupIndex === 3)
        assert.ok(groups[3][1].join(" ").includes(`(${11 + i}) ___`));
      if (groupIndex === 4 && i === 3) {
        const [, email, issue] = groups[4][1];
        const shortlist = email.lines.find(Array.isArray);
        const [, author] = shortlist.find(([name]) => name === issue.title);
        assert.ok(options[correct].startsWith(author));
      }
    }
  }
  for (const [, rows] of notes)
    for (const [, , ...examples] of rows)
      for (const [en] of examples) assert.match(en, /\[[^\]]+\]/);
  for (const [singular, plural] of subjectPairs) {
    assert.equal(singular[1], plural[1]);
    assert.notEqual(singular[2], plural[2]);
  }
  assert.ok(translations.length >= 10 && discussion.length >= 7);
});
for (const [unit, prior, groupSizes, originalCount] of [
  [relativeClauses, agreement, [10, 4, 2, 2, 4, 10], 27],
  [wordOrder, relativeClauses, [10, 4, 5, 1, 10], 25],
]) {
  test(
    unit.title + " connects the warm-up, textbook and extra practice",
    () => {
      const {
        warmup,
        words,
        grammar,
        groups,
        translations,
        discussion,
        notes,
      } = unit;
      assert.equal(warmup.previous, prior.title);
      assert.ok(JSON.stringify(prior).includes(warmup.example[0]));
      assert.equal(warmup.example[0].split(warmup.focus).length, 2);
      assert.equal(warmup.items.length, 4);
      for (const [label, stem, options, key, vi, reason] of warmup.items) {
        assert.ok(label && options[key] && vi && reason);
        assert.equal(stem.split("___").length, 2);
      }
      assert.equal(words.flatMap((w) => w[6]).length, originalCount);
      for (const [
        term,
        ipa,
        pos,
        meaning,
        family,
        phrases,
        examples,
        work,
      ] of words) {
        assert.ok(
          term &&
            ipa &&
            pos &&
            meaning &&
            family.length &&
            phrases.length &&
            examples.length,
        );
        for (const [en, vi] of [...examples, work]) assert.ok(en && vi, term);
      }
      assert.deepEqual(
        groups.map((g) => g[2].length),
        groupSizes,
      );
      for (const [label, , questions] of groups) {
        for (const [stem, options, , , sentence] of questions) {
          assert.equal(options.length, label.startsWith("TIP") ? 2 : 4);
          assert.ok(stem.includes("___") || sentence, stem);
        }
      }
      for (const [stem] of groups[1][2])
        assert.ok(
          groups[1][1][0].lines
            .join(" ")
            .includes("(" + parseInt(stem, 10) + ") ___"),
        );
      assert.equal(grammar.length, 8);
      assert.equal(translations.length, 12);
      for (const [vi, en, why] of translations) assert.ok(vi && en && why);
      assert.ok(discussion.length >= 7);
      for (const [, rows] of notes)
        for (const [, , ...examples] of rows)
          for (const [en] of examples) assert.match(en, /\[[^\]]+\]/);
    },
  );
}
for (const [unit, wordCount, questionCount, noteCount] of [
  [unit02, 20, 10, 0],
  [unit03, 10, 50, 55],
  [unit04, 20, 35, 49],
  [comparisons, 20, 29, 50],
  [agreement, 10, 48, 49],
  [relativeClauses, 20, 32, 35],
  [wordOrder, 20, 30, 38],
]) {
  test(unit.title, () => {
    assert.equal(unit.words.length, wordCount);
    assert.equal(unit.artCaptions.length, wordCount);
    const questions = unit.groups.flatMap((group) => group[2]);
    assert.equal(questions.length, questionCount);
    checkQuiz(questions);
    const notes = unit.notes.flatMap((group) => group[1]);
    assert.equal(notes.length, noteCount);
    for (const [term, meaning, ...examples] of notes) {
      assert.ok(term && meaning && examples.length);
      for (const [en, vi] of examples) assert.ok(en && vi);
    }
    for (const [en, vi] of unit.speech) assert.ok(en && vi);
  });
}
test("Every source page builds as a standalone HTML document", () => {
  for (const file of readdirSync(".").filter((name) =>
    name.endsWith(".html"),
  )) {
    const html = readFileSync("dist/" + file, "utf8");
    assert.ok(
      html.includes('<script type="module">') && html.includes("<style>"),
      file,
    );
    assert.ok(
      !/<script[^>]+src=|<link[^>]+stylesheet|url\(["']?\/assets\//i.test(html),
      file,
    );
    if (
      file.startsWith("unit-") &&
      file !== "unit-05-present-simple-verbs.html"
    )
      assert.ok(html.includes("data:image/"), file);
  }
});
