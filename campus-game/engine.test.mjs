import assert from "node:assert/strict";
import test from "node:test";
import { threads, firstReply } from "./threads.mjs";
import { readFileSync } from "node:fs";
import {
  WATCH_ARC,
  watchCollection,
  selectWatchPortfolio,
} from "./watch-shop.mjs";
import {
  start,
  advance,
  choose,
  actions,
  blankBook,
  termFiles,
  readEpisodes,
  dispatch,
  rewind,
  weights,
  invite,
  preview,
  termImpact,
} from "./engine.mjs";

const read = (file) =>
  readFileSync(new URL("./" + file, import.meta.url), "utf8");
const library = readEpisodes(
  termFiles.map((s) => read(s + ".txt")),
  read("decisions.txt"),
);
const ep = (r) => library[r.term][r.arc];
const begin = (book, id, extra = {}) =>
  start(book, { seed: (id + 9) * 3571, version: 2, id: String(id), ...extra });
const first = (arc, money = 200) => {
  const b = blankBook(),
    r = begin(b, 1);
  r.arc = arc;
  r.money = money;
  dispatch(b, r);
  return [b, r];
};
for (const prefer of [
  ["study", "notes", "tutor"],
  ["earn", "preorder", "pitch"],
  ["rest", "pass", "platonic"],
]) {
  test("twenty complete distinct lives when prioritising " + prefer[0], () => {
    const b = blankBook(),
      recent = [],
      seen = new Set(),
      text = new Set();
    for (let i = 0; i < 48; i++) {
      const r = begin(b, i, { goal: "study", field: "business" });
      assert.ok(!recent.slice(-20).includes(r.arc));
      recent.push(r.arc);
      if (i % 2 === 0)
        Object.assign(r, { money: 0, health: 1, mood: 4, study: 2 });
      while (r.phase !== "graduated") {
        if (r.phase !== "event") {
          advance(b, r);
          continue;
        }
        if (i < 20) {
          assert.ok(!seen.has(r.scene.id));
          seen.add(r.scene.id);
          const s = ep(r).scenes[r.beat];
          assert.ok(!text.has(s));
          text.add(s);
        }
        const opts = actions(r, ep(r));
        assert.equal(opts.length, 3);
        assert.equal(new Set(opts.map((o) => o.id)).size, 3);
        assert.ok(
          opts.every((o) => o.label.includes("~") && o.future.includes("~")),
        );
        const pick =
          prefer.find((id) => opts.some((c) => c.id === id)) || opts.at(-1).id;
        assert.ok(choose(r, ep(r), pick));
        assert.equal(choose(r, ep(r), pick), false);
        assert.ok(r.money >= 0);
        for (const k of ["health", "mood", "study"])
          assert.ok(r[k] >= 0 && r[k] <= 100);
      }
      assert.equal(r.log.length, 32);
    }
    assert.equal(seen.size, 640);
    assert.equal(text.size, 640);
  });
}
test("pay, time tradeoff, actual future opportunity and save are consistent", () => {
  const [b, r] = first(0);
  let options = actions(r, ep(r));
  const paid = options.find((o) => o.id === "earn");
  assert.deepEqual(preview(r, paid), { money: 100, health: -4, study: -3 });
  assert.match(paid.future, /\$100/);
  choose(r, ep(r), "earn");
  assert.equal(r.money, 300);
  const log = JSON.parse(JSON.stringify(r)).log;
  assert.equal(choose(r, ep(r), "earn"), false);
  assert.deepEqual(r.log, log);
  advance(b, r);
  assert.equal(r.scene.follow.from, paid.label);
  assert.ok(actions(r, ep(r)).some((o) => o.id === "fund"));
  choose(r, ep(r), "fund");
  assert.equal(r.money, 220);
  assert.equal(r.cost, 80);
  assert.ok(r.log.at(-1).follow);
});
test("low cash, promises, uncertain contracts and mutually chosen relationships", () => {
  const [b, r] = first(0, 40);
  r.beat = 1;
  dispatch(b, r);
  assert.ok(!actions(r, ep(r)).some((x) => x.id === "venture"));
  assert.ok(choose(r, ep(r), "preorder"));
  advance(b, r);
  assert.ok(choose(r, ep(r), "pitch"));
  assert.ok([0, 80, 240].includes(r.revenue));
  r.promise = { person: "kit", label: "合辦~Work together" };
  r.beat = 1;
  dispatch(b, r);
  assert.equal(r.scene.focus, "due");
  assert.deepEqual(
    actions(r, ep(r)).map((x) => x.id),
    ["keep", "reschedule", "pass"],
  );
  const initial = r.trust.kit;
  choose(r, ep(r), "pass");
  assert.equal(r.trust.kit, initial - 5);
  for (const guest of ["ching", "him"]) {
    const [story, hero] = first(12);
    choose(hero, ep(hero), guest);
    advance(story, hero);
    assert.ok(choose(hero, ep(hero), "platonic"));
    assert.equal(hero.relations[guest], "friend");
    assert.equal(invite(hero, guest), "");
  }
});
test("rewind and paired course keep receipts and do not consume another main story", () => {
  const [b, r] = first(0);
  choose(r, ep(r), "earn");
  assert.ok(rewind(r));
  assert.equal(r.money, 200);
  choose(r, ep(r), "study");
  assert.ok(!rewind(r));
  const pair = begin(b, 2, { pair: r.id, field: "business" });
  assert.equal(pair.arc, r.arc);
  assert.equal(pair.seed, r.seed);
  assert.equal(b.recent.length, 1);
  assert.equal(b.runs[0].log[0].action, "study");
  const seen = [];
  for (let i = 3; i < 23; i++) seen.push(begin(b, i).arc);
  assert.equal(new Set(seen).size, 20);
});
test("repeated choices have a concrete next-term payoff", () => {
  const [b, r] = first(4);
  r.log = [
    { term: 0, action: "study" },
    { term: 0, action: "notes" },
  ];
  r.phase = "report";
  assert.equal(termImpact(r).unlock, "tutor");
  advance(b, r);
  assert.ok(actions(r, ep(r)).some((c) => c.id === "tutor"));
});
test("the watch shop remembers the frame you kept and the account you actually checked", () => {
  const cases = [
    ["help", "keep", ["print"], true],
    ["help", "reschedule", ["print"], false],
    ["help", "pass", ["print"], false],
    ["make", "show", ["street", "words"], false],
    ["make", "archive", ["street"], false],
    ["make", "study", ["street"], false],
    ["rest", "fresh", ["words"], false],
    ["rest", "earn", [], false],
    ["rest", "study", [], false],
  ];
  for (const [first, second, items, signed] of cases) {
    const book = blankBook();
    const r = begin(book, 10, { story: "watch-shop" });
    assert.equal(r.arc, WATCH_ARC);
    choose(r, ep(r), first);
    advance(book, r);
    assert.equal(actions(r, ep(r)).length, 3);
    assert.ok(choose(r, ep(r), second));
    assert.deepEqual(watchCollection(r), items);
    assert.equal(
      r.log.some((entry) => entry.watchSigned),
      signed,
    );
    assert.equal(r.trust.ching, 27);
    assert.equal(r.money, second === "earn" ? 300 : 200);
    assert.equal(selectWatchPortfolio(r, "street"), false);
    assert.ok(rewind(r));
    assert.equal(
      r.log.some((entry) => entry.watchSigned),
      false,
    );
    assert.equal(r.log.length, 1);
  }
});
test("graduation can use only owned evidence and a replay starts with an empty notebook", () => {
  const book = blankBook(),
    r = begin(book, 1, { story: "watch-shop" });
  choose(r, ep(r), "rest");
  advance(book, r);
  choose(r, ep(r), "study");
  while (r.phase !== "graduated") {
    if (r.phase !== "event") {
      advance(book, r);
      continue;
    }
    const options = actions(r, ep(r));
    const choice =
      r.term === 2 && r.beat === 0
        ? "make"
        : (options.find((o) => o.id === "study") || options.at(-1)).id;
    assert.ok(choose(r, ep(r), choice));
  }
  assert.deepEqual(watchCollection(r), ["words"]);
  assert.equal(selectWatchPortfolio(r, "print"), false);
  assert.equal(selectWatchPortfolio(r, "words"), true);
  assert.equal(r.flags.watchPortfolio, "words");
  const again = begin(book, 2, { pair: r.id, field: r.field });
  assert.equal(again.seed, r.seed);
  assert.deepEqual(watchCollection(again), []);
  assert.deepEqual(book.recent, [WATCH_ARC]);
  for (let i = 0; i < 20; i++)
    assert.notEqual(begin(book, 100 + i).arc, WATCH_ARC);
});
test("higher trust changes observed event frequency while campus surprises stay near a quarter", () => {
  const sample = (trust) => {
    const b = blankBook(),
      r = begin(b, 2);
    r.trust.ching = r.trust.him = trust;
    const n = {};
    for (let i = 0; i < 20000; i++) {
      dispatch(b, r);
      n[r.scene.focus] = (n[r.scene.focus] || 0) + 1;
    }
    const w = weights(r);
    assert.ok(Math.abs(n.chance / 20000 - 0.25) < 0.015);
    assert.ok(
      Math.abs(
        n.friends / 20000 -
          (0.75 * w.friends) / Object.values(w).reduce((a, b) => a + b, 0),
      ) < 0.015,
    );
    return n.friends;
  };
  assert.ok(sample(80) > sample(20) * 1.8);
});

test("all 72 opening choices have distinct replies that follow the current save", () => {
  const seen = new Set();
  for (const [arc, story] of library[0].entries()) {
    for (const [id] of story.decision.options) {
      const [book, r] = first(arc);
      r.version = 3;
      if (arc === WATCH_ARC) r.trust.watchmaker = 25;
      assert.ok(choose(r, ep(r), id));
      advance(book, r);
      assert.equal(firstReply(r), threads[arc].replies[id]);
      seen.add(firstReply(r));
      assert.equal(r.beat, 1);
      assert.equal(r.log.length, 1);
    }
  }
  assert.equal(seen.size, 72);
});

test("placement invitations use recorded experience, respect promises, and rewind atomically", () => {
  for (const [opening, art] of [
    ["make", "studio"],
    ["study", "library"],
    ["earn", "market"],
    ["family", "placement"],
    ["rest", "shift"],
    ["keep", "watch-print"],
  ]) {
    const [book, r] = first(0);
    r.version = 3;
    const evidence = {
      term: 0,
      beat: 1,
      label: "開學時的選擇~An opening choice",
      action: opening,
      ...(opening === "keep" && { watchSigned: true }),
    };
    r.log = [evidence];
    r.term = 4;
    r.beat = 0;
    r.promise = { person: "ching", label: evidence.label };
    dispatch(book, r);
    assert.ok(!actions(r, ep(r)).some((o) => o.id === "placement"));
    assert.ok(choose(r, ep(r), "keep"));
    advance(book, r);
    const opts = actions(r, ep(r));
    assert.equal(opts.length, 3);
    const invitation = opts.find((o) => o.id === "placement");
    assert.equal(invitation.art, art);
    assert.deepEqual(invitation.source, evidence);
    const predicted = preview(r, invitation);
    assert.ok(choose(r, ep(r), "placement"));
    assert.deepEqual(r.log.at(-1).delta, predicted);
    assert.equal(r.log.at(-1).placement.label, evidence.label);
    assert.equal(r.log.at(-1).future, invitation.next);
    assert.ok(rewind(r));
    assert.ok(actions(r, ep(r)).some((o) => o.id === "placement"));
    assert.ok(choose(r, ep(r), opts[1].id));
    advance(book, r);
    assert.ok(!actions(r, ep(r)).some((o) => o.id === "placement"));
  }
});
