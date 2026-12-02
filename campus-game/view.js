"use strict";
const host = window.parent.CampusHost;
let book,
  screen = "play",
  busy = false,
  source = null,
  pair = null,
  featured = false,
  timer;
let draft = { field: "design", life: "commute", goal: "hobby", course: "" };
const root = document.querySelector("main");
const t = (s) => {
  if (s == null) return "";
  const [z, en] = String(s).split("~");
  if (host.lang === "en") return en || z;
  if (host.lang === "zh-Hans") return [...z].map((c) => HANS[c] || c).join("");
  return z;
};
const terms = (i) =>
  host.lang === "en"
    ? "Year " + (1 + Math.floor(i / 2)) + " · Term " + ((i % 2) + 1)
    : ["大一", "大二", "大三", "大四"][Math.floor(i / 2)] +
      " · " +
      (i % 2 ? t("下學期~Spring") : t("上學期~Autumn"));
const week = (r) =>
  (host.lang === "en" ? "Week " : "第") +
  [2, 5, 9, 12][r.beat] +
  (host.lang === "en" ? "" : t("週~"));
const stats = {
  money: "現金~Cash",
  health: "健康~Health",
  mood: "心情~Happiness",
  study: "學業準備~Study readiness",
};
const run = () => book?.runs.find((r) => r.id === book.active);
const episode = (r) => STORIES[r.term][r.arc];
const title = (r) => t(STORIES[0][r.arc].title);
function node(tag, text, cls) {
  const n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function group(cls) {
  return node("div", null, cls);
}
function button(label, fn, cls = "action", hint = "", id = "") {
  const b = node("button", null, cls);
  b.type = "button";
  const g = node("span");
  g.append(node("b", label));
  if (hint) g.append(node("small", hint));
  b.append(g);
  if (id) b.dataset.action = id;
  b.onclick = async () => {
    if (busy) return;
    busy = true;
    try {
      await fn();
    } catch (e) {
      try {
        book = (await host.read()) || blankBook();
        render();
      } catch (_) {}
      flash(
        t(
          e.message === "STALE"
            ? "另一個畫面已存檔，已讀回最新進度。~Another window saved first. Latest progress loaded."
            : "未能完成，請重試。~Could not finish. Please retry.",
        ),
      );
    } finally {
      busy = false;
    }
  };
  return b;
}
function flash(s) {
  const m = document.querySelector("#message");
  m.textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => (m.textContent = ""), 3400);
}
function goto(name) {
  screen = name;
  render();
  window.scrollTo(0, 0);
}
async function save(change, scroll = true, redraw = true) {
  const next = structuredClone(book);
  const r = next.runs.find((x) => x.id === next.active);
  change(next, r);
  next.rev++;
  await host.commit(next);
  book = next;
  if (scroll) window.scrollTo(0, 0);
  if (redraw) {
    render();
    if (scroll)
      root.querySelector(".scene-line, h2")?.focus({ preventScroll: true });
  }
}
function photo(key, alt) {
  const image = node("img", null, "photo");
  image.src = ART[key];
  image.alt = t(alt);
  return image;
}
function heading(label) {
  const h = node("h2", label);
  h.tabIndex = -1;
  return h;
}
function details(label) {
  const d = node("details");
  d.append(node("summary", label));
  return d;
}
function tags(labels, current, changed) {
  const g = group("pills");
  for (const [k, label] of Object.entries(labels)) {
    const b = button(t(label), () => changed(k), "pill");
    b.setAttribute("aria-pressed", String(k === current));
    g.append(b);
  }
  return g;
}
function selectRow(label, labels, key) {
  const f = node("fieldset");
  f.append(node("legend", t(label)));
  f.append(
    tags(labels, draft[key], (k) => {
      draft[key] = k;
      render();
      document.querySelector("#setup").open = true;
    }),
  );
  return f;
}
function artKey(r) {
  if (r.phase === "graduated") return "graduation";
  if (r.version >= 2 && r.arc === WATCH_ARC)
    return watchScene(r, episode(r)).shot;
  if (r.term === 5 && r.beat === 0) return "exchange";
  if (r.term === 4 && r.beat === 0) return "placement";
  if (r.term === 0 && r.arc === 0) return r.beat ? "market" : "pier";
  if ([12, 13].includes(r.arc))
    return r.flags.guest === "ching" ? "pier" : "cinema";
  if ([14, 15, 17, 23].includes(r.arc) || r.scene.focus === "family")
    return "home";
  if ([3, 6, 20].includes(r.arc)) return "band";
  if (r.arc === 19) return "court";
  if ([1, 2, 10, 11, 18, 22].includes(r.arc)) return "studio";
  if (r.scene.focus === "work") return "shift";
  if (themes[r.arc] === "money") return "market";
  return themes[r.arc] === "study" || r.scene.focus === "study"
    ? "library"
    : "pier";
}
function newSeed() {
  return crypto.getRandomValues(new Uint32Array(1))[0] || 1;
}
async function playNew(other = null) {
  const nextVersion = other?.version || host.latest;
  if (nextVersion !== EDITION) {
    host.intent = { newLife: true, pair: other?.id };
    await host.openVersion(nextVersion);
    return;
  }
  pair = other;
  featured = false;
  draft = {
    field: other
      ? other.field === "design"
        ? "business"
        : "design"
      : "design",
    life: other?.life || "commute",
    goal: other?.goal || "hobby",
    course: "",
  };
  goto("new");
}
function cover() {
  const r = run(),
    old = pair;
  const stack = group("stack");
  const stage = watchStage(
    featured ? "watch-door" : "pier",
    t(
      featured
        ? "深水埗 · 黃昏~Sham Shui Po · Dusk"
        : "維港 · 放學後~Victoria Harbour · After class",
    ),
    t(
      old
        ? "同一起點 · 學科比較~Same start · Subject comparison"
        : "香港校園 · 互動故事~Hong Kong · Interactive story",
    ),
  );
  stage.classList.add("story-stage", "cover-stage");
  const caption = group("dialogue");
  caption.append(
    node(
      "h1",
      t(
        featured
          ? "趁鐵閘仲未落低~Before the shutter falls"
          : old
            ? "試另一科~Try another subject"
            : "大學人生~Campus Life",
      ),
    ),
  );
  stage.append(caption);
  const body = group("body cover-copy");
  body.append(
    node(
      "p",
      t(
        featured
          ? "菲林筒入面嗰間舖，就喺眼前。何師傅扶住鐵閘，等你行近。~The shop from your film roll is right in front of you. Mr Ho holds up the shutter as you approach."
          : old
            ? "帶住相同嘅人物、資源同第一件事，再過一次星期五。原本嗰局會留喺存檔。~Replay Friday with the same people, resources and opening event. Your original life stays in your saves."
            : "今晚去溫書、返兼職，定陪屋企人？每次揀一樣，睇吓之後嘅生活有咩唔同。~Study, take a shift, or go home for dinner? Make one choice and see how the next week changes.",
      ),
    ),
  );
  root.append(stage, body);
  const d = details(
    t("揀學科、生活安排同目標~Choose a subject, routine and goal"),
  );
  d.id = "setup";
  if (old || source) d.open = true;
  d.append(
    selectRow("虛構學科體驗~Fictional subject experience", fields, "field"),
  );
  if (!old) {
    d.append(
      selectRow("平日安排~Usual routine", lives, "life"),
      selectRow("今學期重視~This term I value", goals, "goal"),
    );
  }
  if (host.native)
    d.append(
      button(
        draft.course
          ? t("已選課程~Selected course") + " " + draft.course
          : t("從 App 揀課程~Choose an app programme"),
        async () => {
          const selected = await host.action("pick");
          if (selected?.code) {
            draft.course = selected.code;
            draft.field = selected.field || "general";
            source = true;
            render();
          }
        },
        "plain",
      ),
    );
  const v = old?.version || host.latest;
  stack.append(
    button(
      featured
        ? t("行入鐘錶舖~Step inside the shop")
        : old
          ? t("開始配對體驗~Start the paired life")
          : t("開始我的星期五~Start my Friday"),
      async () => {
        await save((b) =>
          start(b, {
            ...draft,
            version: v,
            seed: newSeed(),
            id: crypto.randomUUID(),
            pair: old?.id,
            story: featured ? "watch-shop" : null,
          }),
        );
        pair = null;
        featured = false;
        source = null;
        screen = "play";
        if (v !== EDITION) await host.openVersion(v);
        else goto("play");
      },
      "action primary",
      t(fields[draft.field]) + " · " + t(lives[draft.life]),
      "start",
    ),
  );
  if (!old && !featured && host.latest >= 2)
    stack.append(
      button(
        t("走入鐘錶舖~Visit the watch shop"),
        enterWatch,
        "action quiet",
        t("菲林筒入面嗰間舖~The shop inside the film roll"),
        "watch",
      ),
    );
  if (r)
    stack.append(
      button(
        t("返回原來的人生~Return to my life"),
        async () => {
          featured = false;
          if (r.version !== EDITION) await host.openVersion(r.version);
          else goto("play");
        },
        "plain",
      ),
    );
  body.append(
    stack,
    d,
    node(
      "p",
      t(
        "四年八學期的虛構體驗。每次選擇自動儲存在這部裝置。~A fictional four-year experience. Each choice is saved on this device.",
      ),
      "minor",
    ),
  );
}
const relationName = (s) =>
  t(
    s === "dating"
      ? "交往中~Dating"
      : s === "friend"
        ? "朋友~Friends"
        : "認識中~Getting to know each other",
  );
function journal(r, report) {
  const end = r.phase === "graduated";
  const body = group("body");
  const watch = r.arc === WATCH_ARC && r.version >= 2;
  if (watch && report) {
    const shot = end
      ? r.log.at(-1)?.watchShot === "watch-handover"
        ? "watch-handover"
        : "graduation"
      : artKey(r);
    root.append(
      watchStage(
        shot,
        t(shotPlaces[shot] || watchScene(r, episode(r)).place),
        terms(r.term),
      ),
    );
  } else if (report)
    root.append(
      photo(end ? "graduation" : artKey(r), "校園生活手記~Campus journal"),
    );
  root.append(body);
  body.append(
    node("p", terms(r.term) + " · " + t(phaseNames[r.term]), "eyebrow"),
    heading(
      t(
        end && report
          ? "畢業手記~Graduation journal"
          : report
            ? "學期手記~Term journal"
            : "學生手記~Student journal",
      ),
    ),
  );
  const now = r.log.filter((e) => e.term === r.term);
  body.append(
    node(
      "p",
      title(r) +
        " · " +
        t(fields[r.field]) +
        (r.course ? " · " + r.course : ""),
    ),
    node("p", t("今學期目標~Your goal") + " · " + t(goals[r.goal]), "minor"),
  );
  if (end && report) {
    const earned = r.log.filter((e) => e.action === "earn").length,
      work = Object.keys(r.work).length;
    body.append(
      node(
        "p",
        (watch
          ? t("打開手記，入面有~Your journal holds") +
            " " +
            watchCollection(r).length +
            " " +
            t("件可以翻看的物件。你做過~keepsakes. You took")
          : t("這四年你留下~Across four years you kept") +
            " " +
            work +
            " " +
            t("份作品，做過~pieces of work and took")) +
          " " +
          earned +
          " " +
          t("次有薪工作。~paid shifts."),
        "note",
      ),
    );
  }
  const first = r.log[0];
  if (end && report && first) {
    const memory = details(
      t("記唔記得第一個星期五？~Remember your first Friday?"),
    );
    memory.className = "first-memory";
    memory.append(
      node("h3", t(threads[r.arc].item)),
      node("strong", t(first.label)),
      node("p", t(firstReply(r) || first.result)),
    );
    const placement = r.log.find((e) => e.placement);
    if (placement)
      memory.append(
        node("strong", terms(placement.term) + " · " + t(placement.label)),
        node("p", t(placement.result)),
      );
    body.append(memory);
  }
  if (watch) watchNotebook(body, r, end && report);
  if (report) {
    body.append(
      node("h3", t("幾次選擇加埋，有咩變化？~What added up this term?")),
      node("p", t(termImpact(r).text), "note"),
    );
    const link = now.find((e) => e.follow);
    if (link)
      body.append(
        node(
          "p",
          t("你用到之前的選擇~An earlier choice paid off") +
            " · " +
            t(link.label),
          "minor",
        ),
      );
    const top = group("stack");
    if (!end)
      top.append(
        button(
          t("開始下一個學期~Start next term"),
          () => save((bk, x) => advance(bk, x)),
          "action primary",
          "",
          "next-term",
        ),
      );
    top.append(
      button(
        t("同一起點試另一科~Try a different subject from this start"),
        () => playNew(r),
        "action",
        "",
        "pair",
      ),
    );
    if (end)
      top.append(
        button(
          t(
            watch
              ? "由同一個黃昏再行入舊舖~Replay from the same evening"
              : "返到第一日，試另一個選擇~Replay the first day and choose differently",
          ),
          () =>
            save((b) =>
              start(b, {
                id: crypto.randomUUID(),
                pair: r.id,
                field: r.field,
                course: r.course,
              }),
            ),
          "action",
          t(
            "呢份畢業手記會留喺存檔。~This graduation journal stays in your saves.",
          ),
          watch ? "replay-watch" : "replay",
        ),
      );
    body.append(top);
  }
  const more = report
    ? details(
        t("睇數值、關係同每週選擇~See stats, relationships and weekly choices"),
      )
    : body;
  if (report) body.append(more);
  const grid = group("grid");
  for (const [k, label] of Object.entries(stats)) {
    const s = group("stat");
    s.append(
      node("small", t(label)),
      node("b", k === "money" ? "HK$" + r[k] : r[k] + " / 100"),
    );
    grid.append(s);
  }
  more.append(grid);
  if (r.revenue || r.cost)
    more.append(
      node(
        "p",
        t("項目收入~Project income") +
          " $" +
          r.revenue +
          " · " +
          t("印製成本~Print costs") +
          " $" +
          r.cost,
        "minor",
      ),
    );
  if (r.work[r.term])
    more.append(
      node(
        "p",
        t("你留下的作品~What you made") + " · " + t(r.work[r.term]),
        "note",
      ),
    );
  if (r.alternate?.term === r.term)
    more.append(
      node(
        "p",
        t("回帶前的結果~Before replaying") + " · " + t(r.alternate.result),
        "minor",
      ),
    );
  function records(log, parent) {
    for (const e of log) {
      const item = group("record");
      item.append(
        node("strong", week(e) + " · " + t(e.label)),
        node("small", t(e.result)),
      );
      if (e.why) item.append(node("small", t(e.why)));
      parent.append(item);
    }
  }
  if (now.length) {
    more.append(node("h3", t("這學期的選擇~Your choices this term")));
    records(now, more);
  }
  const past = r.log.filter((e) => e.term < r.term);
  if (past.length) {
    const d = details(t("之前學期的手記~Earlier terms"));
    for (let i = 0; i < r.term; i++) {
      d.append(node("h3", terms(i)));
      records(
        past.filter((e) => e.term === i),
        d,
      );
    }
    more.append(d);
  }
  const friends = details(t("親情同社交~Family and friends"));
  for (const [k, v] of Object.entries(r.trust)) {
    const rel = r.relations[k],
      label =
        k === "sister"
          ? t("家人~Family")
          : rel
            ? relationName(rel)
            : t(
                v >= 55
                  ? "可以傾心事~Confidant"
                  : v >= 35
                    ? "逐漸熟絡~Getting closer"
                    : "剛認識~New acquaintance",
              );
    friends.append(node("p", t(people[k]) + " · " + label + " (" + v + ")"));
    if (r.moments?.[k]) friends.append(node("small", t(r.moments[k]), "minor"));
    if (!rel && ["him", "ching"].includes(k) && v >= 35 && !report) {
      friends.append(
        button(
          t("同對方做朋友~Keep it as friendship"),
          () =>
            save((_, x) => {
              x.relations[k] = "friend";
            }, false),
          "plain",
        ),
        button(
          t("問對方想唔想約會~Ask them on a date"),
          async () => {
            let result;
            await save((_, x) => {
              result = invite(x, k);
            }, false);
            flash(t(result));
          },
          "plain",
        ),
      );
    }
  }
  more.append(friends);
  const stack = group("stack");
  if (!report)
    stack.append(
      button(
        t("返回故事~Return to the story"),
        () => goto("play"),
        "action primary",
        "",
        "return",
      ),
    );
  if (report && r.undo && !r.rewinds[r.term])
    stack.append(
      button(
        t("重玩最後一個星期~Replay the last week"),
        () => save((_, x) => rewind(x)),
        "action",
      ),
    );
  if (r.course && host.native) {
    for (const [action, label] of [
      ["detail", "查看課程詳情~Programme details"],
      ["compare", "開啟課程比較~Compare programmes"],
    ])
      stack.append(
        button(
          t(label),
          () => host.action(action, { code: r.course }),
          "action",
        ),
      );
    const note = details(t("寫入我的課程筆記~Write a programme note")),
      input = node("textarea");
    input.maxLength = 450;
    input.setAttribute("aria-label", t("我的心得~My reflection"));
    input.value = "";
    note.append(
      input,
      button(
        t("加到課程筆記~Append to programme notes"),
        async () => {
          if (!input.value.trim()) return;
          const result = await host.action("note", {
            code: r.course,
            note: input.value.trim(),
          });
          if (result?.ok) {
            input.value = "";
            flash(t("已加入筆記~Note added"));
          }
        },
        "action",
      ),
    );
    stack.append(note);
  }
  body.append(stack);
}
function shelf() {
  const b = group("body");
  root.append(b);
  b.append(
    heading(t("我的大學人生~My campus lives")),
    button(
      t("另開新人生~Start a new life"),
      () => playNew(),
      "action primary",
      "",
      "new",
    ),
  );
  for (const r of [...book.runs].reverse())
    b.append(
      button(
        title(r),
        async () => {
          await save((bk) => (bk.active = r.id), true, false);
          screen = "play";
          if (r.version !== EDITION) await host.openVersion(r.version);
          else goto("play");
        },
        "action",
        terms(r.term) +
          " · " +
          t(fields[r.field]) +
          (r.phase === "graduated" ? " · " + t("已畢業~Graduated") : ""),
      ),
    );
}
function render() {
  root.replaceChildren();
  const current = run();
  root.className = !current || screen === "new" ? "cover" : "";
  const watch =
    (screen === "new" && featured) ||
    (screen !== "new" &&
      screen !== "shelf" &&
      current?.arc === WATCH_ARC &&
      current.version >= 2);
  root.classList.toggle("watch-game", Boolean(watch));
  document.documentElement.classList.toggle("watch-world", Boolean(watch));
  root.classList.toggle(
    "in-scene",
    current && screen === "play" && ["event", "result"].includes(current.phase),
  );
  const head = node("header");
  if (host.native)
    head.append(
      button(
        t("‹ 返回 App~‹ Back to app"),
        () => host.action("exit"),
        "plain",
        "",
        "exit",
      ),
    );
  else head.append(node("span", t("大學人生~Campus Life"), "game-title"));
  if (book.runs.length) {
    head.append(
      button(
        t(screen === "shelf" ? "返回故事~Back to story" : "我的存檔~My saves"),
        () => goto(screen === "shelf" ? "play" : "shelf"),
        "plain",
        "",
        "saves",
      ),
    );
    if (
      current &&
      screen === "play" &&
      !["report", "graduated"].includes(current.phase)
    )
      head.append(
        button(
          t("學生手記~Journal"),
          () => goto("journal"),
          "plain",
          "",
          "journal",
        ),
      );
  }
  root.append(head);
  if (screen === "shelf") shelf();
  else if (!current || screen === "new") cover();
  else if (
    screen === "journal" ||
    ["report", "graduated"].includes(current.phase)
  )
    journal(current, screen !== "journal");
  else storyScreen(current, watch);
}
(async () => {
  document.documentElement.lang = host.lang;
  const media = matchMedia("(prefers-color-scheme: dark)");
  function theme() {
    document.documentElement.classList.toggle(
      "dark",
      host.dark ? host.dark === "dark" : media.matches,
    );
  }
  theme();
  media.addEventListener("change", theme);
  book = (await host.read()) || blankBook();
  if (host.watchLink) {
    host.watchLink = false;
    await enterWatch(true);
  } else if (host.intent) {
    const compare = book.runs.find((r) => r.id === host.intent.pair);
    host.intent = null;
    await playNew(compare || null);
  } else if (host.suggested) {
    if (EDITION !== host.latest) {
      await host.openVersion(host.latest);
      return;
    }
    host.suggested = false;
    screen = "new";
    source = true;
  }
  // A shelf switch to an archived edition must retain its running engine.
  render();
})().catch(() => {
  root.textContent = t(
    "讀取存檔失敗，請重新開啟。~Could not load your save. Please reopen the game.",
  );
});
