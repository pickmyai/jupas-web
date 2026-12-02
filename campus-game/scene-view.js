// The same three photographs, preview and commit controls drive every playable week.
const actionArt = {
  tutor: "library",
  study: "library",
  notes: "library",
  reschedule: "library",
  earn: "shift",
  fund: "market",
  venture: "market",
  preorder: "market",
  pitch: "market",
  make: "studio",
  archive: "studio",
  show: "studio",
  fresh: "court",
  help: "pier",
  handover: "placement",
  friend: "band",
  partner: "placement",
  ching: "pier",
  him: "cinema",
  date: "cinema",
  platonic: "cinema",
  keep: "pier",
  family: "home",
  meal: "home",
  rest: "home",
  pass: "home",
};
const watchOpeningTitles = {
  help: "約師傅認相~Identify the print",
  make: "影低最後一線光~Catch the last light",
  rest: "返屋企食飯~Go home for dinner",
};

function sceneStage(r, shot, place, speaker, line) {
  const stage = watchStage(shot, place, terms(r.term) + " · " + week(r));
  stage.classList.add("story-stage");
  const time = stage.querySelector(".watch-time");
  const progress = group("week-frames");
  progress.setAttribute("aria-hidden", "true");
  for (let beat = 0; beat < 4; beat++)
    progress.append(node("i", null, beat <= r.beat ? "elapsed" : ""));
  time.append(progress);
  const dialogue = group("dialogue");
  if (speaker) dialogue.append(node("span", t(speaker), "speaker"));
  const speech = node("p", t(line), "scene-line");
  speech.tabIndex = -1;
  dialogue.append(speech);
  stage.append(dialogue);
  return stage;
}

function vitality(r, delta) {
  const hud = node("dl", null, "vitals");
  for (const key of ["money", "health", "mood"]) {
    const item = group("vital " + key);
    const label = node("dt", t(stats[key]));
    const icon = node("i", null, "vital-icon");
    icon.setAttribute("aria-hidden", "true");
    label.prepend(icon);
    item.append(label, node("dd", key === "money" ? "HK$" + r[key] : r[key]));
    if (key !== "money") {
      const track = node("span", null, "meter");
      track.setAttribute("aria-hidden", "true");
      const fill = node("i");
      fill.style.width = r[key] + "%";
      if (delta?.[key]) {
        fill.style.setProperty("--from", r[key] - delta[key] + "%");
        fill.classList.add("changed");
      }
      track.append(fill);
      item.append(track);
    }
    hud.append(item);
  }
  return hud;
}

function deltas(delta) {
  const list = node("ul", null, "stat-changes");
  for (const [key, amount] of Object.entries(delta)) {
    const item = node("li", null, amount > 0 ? "gain" : "loss");
    item.append(
      node("span", t(impactLabels[key])),
      node(
        "b",
        (amount > 0 ? "+" : "−") +
          (key === "money" ? "$" : "") +
          Math.abs(amount),
      ),
    );
    list.append(item);
  }
  return list;
}

function choiceDeck(panel, r, ep, question) {
  const options = actions(r, ep);
  const form = node("fieldset", null, "decision");
  form.append(node("legend", t(question)));
  const hand = group("photo-hand");
  const previews = group("exposures");
  const opening = r.arc === WATCH_ARC && r.version >= 2 && !r.term && !r.beat;
  let selected = options[0];
  const select = (index) => {
    selected = options[index];
    Array.from(hand.children).forEach((card, i) => {
      card.classList.toggle("picked", i === index);
      const active = i === index;
      previews.children[i].classList.toggle("visible", active);
      previews.children[i].setAttribute("aria-hidden", String(!active));
    });
  };
  options.forEach((option, index) => {
    const card = node("label", null, "decision-photo");
    card.dataset.action = option.id;
    const radio = node("input");
    radio.type = "radio";
    radio.name = "this-week";
    radio.value = option.id;
    radio.checked = index === 0;

    radio.setAttribute("aria-describedby", "preview-" + index);
    radio.onchange = () => select(index);
    const shot =
      option.art || option.watch?.shot || actionArt[option.id] || artKey(r);
    const frame = group("decision-image");
    frame.append(photo(shot, ""), node("span", null, "selected-mark"));
    const cardTitle = opening ? watchOpeningTitles[option.id] : option.label;
    card.append(radio, frame, node("b", t(cardTitle), "photo-title"));
    hand.append(card);

    const exposure = group("exposure");
    exposure.id = "preview-" + index;
    if (option.source)
      exposure.append(
        node(
          "small",
          terms(option.source.term) + " · " + t(option.source.label),
          "source-choice",
        ),
      );
    exposure.append(node("p", t(option.future)));
    const direct = deltas(preview(r, option));
    if (direct.childElementCount) exposure.append(direct);
    previews.append(exposure);
  });
  select(0);
  form.append(hand, previews);
  panel.append(
    form,
    button(
      t("確認選擇~Commit to this choice"),
      () => save((_, x) => choose(x, ep, selected.id, SIDE_STORIES[x.arc])),
      "turn-button",
      "",
      "commit-choice",
    ),
  );
}

function inspectObject(stage, r, shot) {
  const thread = threads[r.arc];
  const watch = r.arc === WATCH_ARC && r.version >= 2;
  const inspect = node("button", null, "inspect-object");
  inspect.type = "button";
  inspect.dataset.action = "inspect";
  inspect.setAttribute("aria-haspopup", "dialog");
  inspect.setAttribute(
    "aria-label",
    t("細看~Inspect") + " · " + t(thread.item),
  );
  const paper = group("object-thumb");
  if (watch) paper.append(photo("watch-print", ""));
  else paper.append(node("i"));
  inspect.append(
    paper,
    node("span", t(watch ? "睇舊相~View print" : "細看物件~Inspect")),
  );

  const dialog = node("dialog", null, "object-dialog");
  dialog.setAttribute("aria-labelledby", "object-name");
  const title = heading(t(thread.item));
  title.id = "object-name";
  const close = node("button", t("返去揀~Back to my choice"), "object-close");
  close.type = "button";
  close.onclick = () => dialog.close();
  const copy = group("object-copy");
  copy.append(title, node("p", t(thread.clue)), close);
  dialog.append(watch ? watchPrint(r, "print") : photo(shot, ""), copy);
  inspect.onclick = () => {
    const paper = dialog.querySelector('.watch-paper[aria-pressed="true"]');
    if (paper) paper.click();
    dialog.showModal();
  };
  dialog.onclose = () => inspect.focus({ preventScroll: true });
  dialog.onclick = (event) => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (
      event.clientX < b.left ||
      event.clientX > b.right ||
      event.clientY < b.top ||
      event.clientY > b.bottom
    )
      dialog.close();
  };
  stage.classList.add("has-object");
  stage.append(inspect, dialog);
}

// Only advertise a carried choice if the next playable scene actually offers it.
function nextHook(r, ep, entry) {
  if (r.beat === 3) return "";
  if (r.term === 0 && r.beat === 0 && (r.arc !== WATCH_ARC || r.version >= 2)) {
    const invitation =
      r.arc === WATCH_ARC && r.version >= 2 && watchInvitations[entry.action];
    return t(invitation || threads[r.arc].question);
  }
  if (!r.pending && !r.promise) return "";
  const next = structuredClone(r);
  advance({ scenes: [] }, next);
  const carried = next.scene.due ? "keep" : next.scene.follow?.id;
  const option = actions(next, ep).find((o) => o.id === carried);
  return option ? t(option.label) : "";
}

function storyScreen(r, watch) {
  const ep = episode(r);
  const story = watch ? watchScene(r, ep) : null;
  const entry = r.phase === "result" ? r.log.at(-1) : null;
  const shot =
    entry?.placement?.art ||
    (watch
      ? entry
        ? watchReactionShot(entry, story)
        : story.shot
      : artKey(r));
  const place = entry?.placement
    ? t("大三 · 實習~Year 3 · Placement")
    : watch
      ? t((entry && shotPlaces[shot]) || story.place)
      : title(r);
  const opening = r.term === 0 && r.beat === 0;
  const callback = r.term === 0 && r.beat === 1 ? firstReply(r) : null;
  let line = story?.line || ep.scenes[r.beat];
  if (watch && opening)
    line =
      "「你睇相入面個後生仔。認唔認得佢手上隻錶？」何師傅扶住半落嘅鐵閘，將舊相推到你面前。~“See the young man in the picture? Recognise his watch?” Mr Ho holds the shutter halfway down and slides you a print.";
  if (callback) line = callback;
  if (entry)
    line =
      !watch && entry.result === entry.label ? ep.scenes[r.beat] : entry.result;
  const stage = sceneStage(
    r,
    shot,
    place,
    watch ? (entry ? entry.watchSpeaker : story.speaker) : null,
    line,
  );
  if (opening && !entry) inspectObject(stage, r, shot);
  const layout = group("story-layout");
  const panel = group("play-panel");
  layout.append(stage, panel);
  root.append(layout);
  if (entry) {
    panel.append(
      node("p", t(entry.label), "chosen-action"),
      heading(t("之後有咩影響？~What does this change?")),
    );
    panel.append(
      node(
        "p",
        t(entry.action === "pitch" ? entry.why : entry.future),
        "after-choice",
      ),
    );
    if (!watch && entry.follow)
      panel.append(
        node(
          "p",
          t("你之前揀咗~You previously chose") + "「" + t(entry.why) + "」",
          "scene-note",
        ),
      );
    const gains = deltas(entry.delta);
    if (gains.childElementCount) panel.append(gains);
    const item = entry.watchItem || (entry.watchSigned ? "print" : null);
    if (watch && item) panel.append(watchPrint(r, item));
    const next =
      r.beat !== 3
        ? "去下一個星期~Next week"
        : r.term === 7
          ? "打開畢業手記~Open the graduation journal"
          : "打開學期手記~Open the term journal";
    const hook = nextHook(r, ep, entry);
    panel.append(
      button(
        t(next),
        () => save((b, x) => advance(b, x)),
        hook ? "turn-button next-turn" : "turn-button",
        hook,
        "next",
      ),
    );
    if (r.undo && !r.rewinds[r.term])
      panel.append(
        button(
          t("返去試另一個選擇~Try another choice"),
          () => save((_, x) => rewind(x)),
          "plain rewind",
          "",
          "rewind",
        ),
      );
  } else {
    if (r.scene.due && !(watch && r.term === 0 && r.beat === 1))
      panel.append(
        node(
          "p",
          t("上次你應承咗~Last time you promised") +
            "「" +
            t(r.scene.due.label) +
            "」",
          "scene-note",
        ),
      );
    else if (
      r.scene.follow &&
      actions(r, ep).some((o) => o.id === r.scene.follow.id)
    )
      panel.append(
        node(
          "p",
          t("你之前揀咗~You previously chose") +
            "「" +
            t(r.scene.follow.from) +
            "」",
          "scene-note",
        ),
      );
    choiceDeck(panel, r, ep, story?.question || dilemma(r, ep));
  }
  panel.append(vitality(r, entry?.delta));
}
