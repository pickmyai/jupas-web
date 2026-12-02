const watchIllustrations = {
  ...watchShots,
  graduation:
    "維港海旁，同學在畢業禮後拋起四方帽~Graduates throw their mortarboards into the air by Victoria Harbour",
  library: "大學圖書館窗邊的書枱~A desk beside the university library window",
  home: "家人圍住飯枱吃晚飯~The family gathers for dinner",
  shift: "學生在店內上班~A student working a shift",
};
const shotPlaces = {
  "watch-print": "手上的舊相~The print in your hand",
  "watch-street": "街角 · 鐵閘前~The shutter at the street corner",
  "watch-bench": "何師傅的工作枱~Mr Ho’s workbench",
  "watch-group": "街坊的合照~The neighbourhood portrait",
  "watch-handover": "清晨 · 新舖門口~Dawn · The new shop",
  home: "屋企 · 晚飯~Home · Dinner",
  graduation: "海旁 · 畢業禮~The harbour · Graduation",
  library: "校園 · 溫習枱~Campus · Study desk",
  shift: "兼職收工前~At the end of the shift",
};
async function enterWatch(fromLink = false) {
  const matches = (r) =>
    r?.arc === WATCH_ARC &&
    r.version >= 2 &&
    (fromLink ||
      (r.field === draft.field &&
        r.life === draft.life &&
        r.goal === draft.goal &&
        r.course === draft.course));
  const current = run();
  const saved = matches(current)
    ? current
    : [...book.runs].reverse().find(matches);
  if (saved) {
    if (book.active !== saved.id) {
      const next = structuredClone(book);
      next.active = saved.id;
      next.rev++;
      try {
        await host.commit(next);
      } catch (error) {
        if (error.message !== "STALE") throw error;
        book = await host.read();
        goto("shelf");
        flash(
          t(
            "其他畫面剛剛存檔，請揀想繼續嘅故事。~Another window just saved. Choose the story you want to continue.",
          ),
        );
        return;
      }
      book = next;
    }
    featured = false;
    if (saved.version !== EDITION) await host.openVersion(saved.version);
    else goto("play");
    return;
  }
  featured = true;
  pair = null;
  goto("new");
}
function watchStage(shot, place, caption) {
  const stage = node("figure", null, "watch-stage");
  stage.dataset.shot = shot;
  const img = photo(shot, watchIllustrations[shot]);
  img.className = "watch-image";
  const text = node("figcaption");
  text.append(
    node("span", place, "watch-location"),
    node("span", caption, "watch-time"),
  );
  stage.append(img, text);
  return stage;
}
function watchPrint(r, key) {
  const item = watchObjects[key];
  const signed = key === "print" && r.log.some((entry) => entry.watchSigned);
  const block = group("watch-object");
  const paper = node("button", null, "watch-paper");
  paper.type = "button";
  paper.dataset.object = key;
  const face = photo(item.art, watchIllustrations[item.art]);
  face.className = "watch-paper-face";
  const reverse = node(
    "span",
    t(signed ? item.signed : item.back),
    "watch-paper-back",
  );
  const legend = node("span", null, "watch-paper-legend");
  const action = node("span");
  legend.append(node("strong", t(item.title)), action);
  const flip = (turned) => {
    paper.setAttribute("aria-pressed", String(turned));
    face.setAttribute("aria-hidden", String(turned));
    reverse.setAttribute("aria-hidden", String(!turned));
    action.textContent = t(
      turned ? "睇正面 ↶~Front ↶" : "翻到背面 ↷~Turn over ↷",
    );
    paper.setAttribute(
      "aria-label",
      [
        t(item.title),
        turned ? reverse.textContent : face.alt,
        action.textContent,
      ].join("。"),
    );
  };
  paper.append(face, reverse, legend);
  paper.onclick = () => flip(paper.getAttribute("aria-pressed") !== "true");
  flip(false);
  block.append(paper);
  return block;
}
function watchNotebook(body, r, graduating) {
  const keys = watchCollection(r);
  if (!keys.length) return;
  const shelf = node("section", null, "watch-album");
  shelf.append(
    node(
      "h3",
      t(
        graduating
          ? "面試時，想帶邊件作品？~What will you bring to an interview?"
          : "你珍藏的物件~Your keepsakes",
      ),
    ),
  );
  const prints = group("watch-prints");
  for (const key of keys) {
    const block = watchPrint(r, key);
    if (graduating) {
      const selected = r.flags.watchPortfolio === key;
      const select = button(
        t(
          selected
            ? "已揀做面試作品~Selected for your portfolio"
            : "揀呢件做面試作品~Choose this for your portfolio",
        ),
        async () => {
          if (selected) return;
          await save((_, x) => selectWatchPortfolio(x, key), false);
          root
            .querySelector('[data-portfolio="' + key + '"]')
            ?.focus({ preventScroll: true });
        },
        "watch-select",
      );
      select.dataset.portfolio = key;
      select.setAttribute("aria-pressed", String(selected));
      block.append(select);
    }
    prints.append(block);
  }
  shelf.append(prints);
  if (graduating && keys.includes(r.flags.watchPortfolio)) {
    const selected = r.flags.watchPortfolio,
      prompt = group("watch-prompt");
    prompt.setAttribute("role", "status");
    prompt.append(
      node(
        "small",
        t("模擬面試 · 面試官問~Practice interview · The interviewer asks"),
      ),
      node("p", t(watchObjects[selected].interview)),
    );
    if (selected === "print")
      prompt.append(
        node(
          "p",
          t(
            r.log.some((e) => e.watchSigned)
              ? "你可以翻到相背，講返何師傅點樣認出父親隻錶。~You can turn over the print and explain how Mr Ho recognised his father’s watch."
              : "你張相背仍然空白。可以講你觀察到咩，同埋仲要向邊個核實。~The back of the print is blank. You can explain what you observed and who could confirm it.",
          ),
          "minor",
        ),
      );
    shelf.append(prompt);
  }
  body.append(shelf);
}
function watchPlay(r) {
  const ep = episode(r);
  const scene = watchScene(r, ep);
  const result = r.phase === "result" ? r.log.at(-1) : null;
  const shot = result ? watchReactionShot(result, scene) : scene.shot;
  const stage = watchStage(
    shot,
    t((result && shotPlaces[shot]) || scene.place),
    terms(r.term) + " · " + week(r),
  );
  const layout = group("watch-layout");
  const panel = group("body watch-panel");
  layout.append(stage, panel);
  root.append(layout);
  const speaker = result ? result.watchSpeaker : scene.speaker;
  if (speaker) panel.append(node("p", t(speaker), "watch-speaker"));
  const speech = node(
    "p",
    t(result ? result.result : scene.line),
    "watch-speech",
  );
  panel.append(speech);
  if (result) {
    const item = result.watchItem || (result.watchSigned ? "print" : null);
    if (item) panel.append(watchPrint(r, item));
    panel.append(
      node(
        "p",
        t(result.action === "pitch" ? result.why : result.future),
        "watch-after",
      ),
    );
    const changes = Object.entries(result.delta).map(
      ([key, n]) =>
        t(impactLabels[key]) +
        " " +
        (n > 0 ? "+" : "−") +
        (key === "money" ? "$" : "") +
        Math.abs(n),
    );
    if (changes.length)
      panel.append(node("p", changes.join("　"), "watch-deltas"));
    const next =
      r.beat === 3
        ? r.term === 7
          ? "打開畢業手記~Open the graduation journal"
          : "打開學期手記~Open the term journal"
        : "去下一個星期~Next week";
    panel.append(
      button(
        t(next),
        () => save((b, x) => advance(b, x)),
        "action primary watch-next",
        "",
        "next",
      ),
    );
    if (r.undo && !r.rewinds[r.term])
      panel.append(
        button(
          t("返去試另一個選擇~Try another choice"),
          () => save((_, x) => rewind(x)),
          "plain",
          "",
          "rewind",
        ),
      );
    return;
  }
  panel.append(heading(t(scene.question || dilemma(r, ep))));
  const options = actions(r, ep);
  if (r.scene.due && !(r.term === 0 && r.beat === 1))
    panel.append(
      node(
        "p",
        t("上次你應承咗~Last time you promised") +
          "「" +
          t(r.scene.due.label) +
          "」",
        "watch-after",
      ),
    );
  else if (r.scene.follow && options.some((o) => o.id === r.scene.follow.id))
    panel.append(
      node(
        "p",
        t("你之前揀咗~You previously chose") +
          "「" +
          t(r.scene.follow.from) +
          "」",
        "watch-after",
      ),
    );
  const list = group("stack watch-paths");
  for (const o of options)
    list.append(
      button(
        t(o.label),
        () => save((_, x) => choose(x, ep, o.id, SIDE_STORIES[x.arc])),
        "action watch-choice",
        t(o.future),
        o.id,
      ),
    );
  panel.append(list, statStrip(r));
}
