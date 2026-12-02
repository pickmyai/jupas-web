import { WATCH_ARC, watchChoices, watchObjects } from "./watch-shop.mjs";

// Scene IDs belong to the story, independently of language, artwork and chosen companion.
export const termFiles = [
  "first-term",
  "spring",
  "societies",
  "enterprise",
  "placement",
  "exchange",
  "capstone",
  "finals",
];
export function readEpisodes(texts, decisionsText) {
  const decisions = readDecisions(decisionsText);
  if (decisions.length !== 24) throw Error("Missing decision");
  return texts.map((text, term) => {
    const rows = text
      .trim()
      .split(/\r?\n/)
      .map((line, i) => {
        const cells = line.split("|");
        if (
          cells.length !== (term ? 6 : 7) ||
          cells.some((cell) => cell.split("~").length !== 2)
        )
          throw Error("Incomplete episode");
        const [opening, a, b, turn, trial, ending] = cells.slice(term ? 0 : 1);
        return {
          decision: decisions[i],
          title: term ? null : cells[0],
          scenes: [opening, turn, trial, ending],
          a,
          b,
        };
      });
    if (rows.length !== 24) throw Error("A term needs 24 distinct episodes");
    return rows;
  });
}
export const people = {
  watchmaker: "何師傅~Mr Ho",
  ching: "阿澄~Ching",
  him: "阿謙~Him",
  sister: "家姐~Your sister",
  kit: "阿傑~Kit",
};
export const fields = {
  design: "設計~Design",
  business: "商科~Business",
  general: "跨學科~Interdisciplinary",
};
export const lives = {
  commute: "通勤~Commute",
  hall: "住宿舍~Live in hall",
  work: "固定兼職~Regular part-time job",
};
export const goals = {
  study: "學好一科~Master a subject",
  hobby: "完成作品~Make something",
  money: "靠自己儲錢~Build savings",
  family: "多陪家人~See family more",
};
export const phaseNames = [
  "開學~Arrivals",
  "第一次合作~Working together",
  "學會交接~Student societies",
  "試做生意~A first venture",
  "實習~Placement",
  "兩地交流~Exchange",
  "畢業專題~Final project",
  "交棒與畢業~Graduation",
];
const themes = [
  "hobby",
  "hobby",
  "hobby",
  "hobby",
  "study",
  "study",
  "hobby",
  "study",
  "money",
  "money",
  "money",
  "money",
  "social",
  "social",
  "family",
  "family",
  "social",
  "social",
  "hobby",
  "health",
  "hobby",
  "study",
  "hobby",
  "family",
];
export const blankBook = () => ({
  schema: 1,
  rev: 0,
  active: null,
  runs: [],
  seen: [],
  recent: [],
  scenes: [],
});
const bound = (n) => Math.max(0, Math.min(100, n));
export function random(run) {
  let n = run.rng >>> 0 || 1;
  n ^= n << 13;
  n ^= n >>> 17;
  n ^= n << 5;
  run.rng = n >>> 0;
  return run.rng / 4294967296;
}
function weighted(items, weights, r) {
  let n = r * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < items.length; i++)
    if ((n -= weights[i]) < 0) return items[i];
  return items.at(-1);
}
const copy = (obj) => JSON.parse(JSON.stringify(obj));
export function start(
  book,
  {
    seed,
    id,
    version,
    field = "design",
    life = "commute",
    goal = "hobby",
    course = "",
    pair = null,
    story = null,
  },
) {
  const original = pair && book.runs.find((r) => r.id === pair);
  if (original) {
    seed = original.seed;
    life = original.life;
    goal = original.goal;
    version = original.version;
  }
  const r = {
    id,
    seed,
    rng: seed,
    version,
    field,
    life,
    goal,
    course,
    pair: original?.id || null,
    term: 0,
    beat: 0,
    phase: "event",
    money: life === "work" ? 320 : life === "hall" ? 110 : 200,
    health: 70,
    mood: 65,
    study: 50,
    trust: { ching: 27, him: 27, kit: 20, sister: 58 },
    relations: {},
    work: {},
    moments: {},
    flags: {},
    revenue: 0,
    cost: 0,
    log: [],
    rewinds: {},
    alternate: null,
    promise: null,
    pending: null,
    undo: null,
  };
  const all = themes.map((_, i) => i);
  const valid = all.filter((i) => !book.recent.includes(i));
  const unseen = valid.filter((i) => !book.seen.includes(i));
  const pool = unseen.length ? unseen : valid;
  // Make an identical initial draw for paired runs, including the external occasion.
  const draw = random(r);
  if (original) r.arc = original.arc;
  else if (story === "watch-shop") r.arc = WATCH_ARC;
  else
    r.arc = weighted(
      pool,
      pool.map((i) => (themes[i] === goal ? 3 : 1)),
      draw,
    );
  if (r.arc === WATCH_ARC) r.trust.watchmaker = 25;
  if (!original) {
    if (!book.seen.includes(r.arc)) book.seen.push(r.arc);
    book.recent = [...book.recent.filter((arc) => arc !== r.arc), r.arc].slice(
      -20,
    );
  }
  book.active = id;
  book.runs.push(r);
  dispatch(book, r);
  return r;
}
export function weights(r) {
  return {
    friends:
      10 +
      (r.trust.ching + r.trust.him) / 2 +
      (r.flags.shared ? 18 : 0) +
      ((r.trust.watchmaker ?? 25) - 25) / 2,
    study: 10 + r.study + (r.flags.research ? 18 : 0),
    family: 10 + r.trust.sister + (r.goal === "family" ? 18 : 0),
    work:
      10 +
      Math.max(0, 65 - r.money / 6) +
      (r.flags.sample || r.life === "work" ? 20 : 0),
    rest: 10 + (100 - r.health) + (100 - r.mood) / 3,
  };
}
export function dispatch(book, r) {
  const w = weights(r);
  const roll = random(r),
    detail = random(r);
  const due = r.promise;
  const free =
    roll < 0.25
      ? "chance"
      : weighted(Object.keys(w), Object.values(w), (roll - 0.25) / 0.75);
  r.scene = {
    id: "campus." + (r.arc + 1) + "." + (r.term + 1) + "." + (r.beat + 1),
    focus: due ? "due" : free,
    follow: due ? null : r.pending,
    detail: Math.floor(detail * 3),
    due,
    collision: !!due && detail < 0.25,
  };
  if (!book.scenes.includes(r.scene.id)) book.scenes.push(r.scene.id);
  r.promise = null;
  if (!due) r.pending = null;
  r.phase = "event";
}
export const focusText = {
  friends: [
    "阿澄問你收工後可否留低，佢想聽你點諗。~Ching asks if you can stay and talk it through.",
    "阿傑留了兩個位，願意幫你試一次。~Kit saves two places and offers a trial run.",
    "阿謙記低了上次大家分歧的地方，想同你再試。~Him kept notes on last time and wants another try.",
  ],
  study: [
    "阿謙帶來一張空白記錄表，問這件事有沒有方法驗證。~Him brings a blank log. Could you test what is happening?",
    "導師放堂後有十分鐘，肯同你拆解今次的問題。~Your tutor has ten minutes after class for this problem.",
    "溫習組今日缺一個實例，大家都望住你手上的資料。~The study group needs a real example and looks your way.",
  ],
  family: [
    "家姐今日早收工，傳訊息問你一齊食飯好唔好。~Your sister finishes early and asks about dinner.",
    "屋企煮多了一份飯，家姐在等你覆。~There is an extra portion at home. Your sister is waiting to hear.",
    "家姐放工會經過學校，想你陪佢行去車站。~Your sister passes campus and wants company to the station.",
  ],
  work: [
    "有人問你可否順手做多一轉，有酬勞。~Someone offers you a paid extra shift.",
    "學會有筆小額工作費，可請一個人留低幫手。~The society can pay one person for the evening.",
    "兼職拍檔想搵人頂更，今晚就出糧。~A colleague needs shift cover and can pay tonight.",
  ],
  rest: [
    "你行到樓梯轉角要停一停，今晚仍有一段空檔。~You pause on the landing. One evening block is still free.",
    "行事曆連續幾格填滿，今晚有機會留空。~Your calendar has been packed. Tonight can stay empty.",
    "飯堂啱啱開窗，有個靜位可以坐低慢慢食。~A quiet canteen table opens up for an unhurried meal.",
  ],
  chance: [
    "落了一場過雲雨，大家擠在同一個有蓋入口。~A sudden shower brings everyone under one awning.",
    "活動室臨時空出半個鐘，門匙就在你手。~A room opens for half an hour. You have the key.",
    "尾班接駁車改了月台，你在站牌遇到另一組同學。~The last shuttle changes stops. You meet another group at the sign.",
  ],
};
export function reaction(r) {
  if (r.scene.focus === "due")
    return r.scene.collision
      ? "你約好見面，偏偏另一邊也正在等你答覆。~You have a promise to keep and someone else needs an answer tonight."
      : "上星期約好的時間到了，對方準時出現。~The person you promised to meet turns up on time.";
  return focusText[r.scene.focus][r.scene.detail];
}
export function readDecisions(text) {
  return text
    .trim()
    .split(/\r?\n/)
    .map((line) => {
      const [question, ...picks] = line.split("|");
      return {
        question,
        options: picks.map((cell) => {
          const index = cell.indexOf(":");
          return [cell.slice(0, index), cell.slice(index + 1)];
        }),
      };
    });
}
const paths = {
  tutor: [
    "帶一次有補貼的溫習組~Lead a paid study session",
    { money: 60, study: 4, health: -2 },
    "用累積的溫習經驗幫人，收到 $60；今晚要預留時間帶組。~Use your revision experience to help others and earn $60. The session takes your evening.",
    null,
  ],
  study: [
    "留一晚溫書~Set aside an evening to study",
    { study: 8, mood: -2 },
    "今次少咗放鬆時間；下次做專題可用返今晚的筆記。~Less downtime tonight. Your notes can help with the next assignment.",
    "notes",
  ],
  earn: [
    "接一更有薪工作~Take a paid shift",
    { money: 100, health: -4, study: -3 },
    "收入 $100，少一晚溫書。下次可用人工買材料。~Earn $100 and lose a study evening. Your pay can fund materials next time.",
    "fund",
  ],
  make: [
    "撥時間做自己的作品~Make time for a personal project",
    { mood: 5, study: -3 },
    "少一晚做功課；下次可以帶住作品搵人試。~One less evening for coursework. You will have work to show someone next time.",
    "show",
  ],
  family: [
    "留一晚陪家姐~Spend the evening with your sister",
    { sister: 8, mood: 4, study: -2 },
    "今次少了溫習時間；下星期家姐願意幫你留飯。~Less time to revise. Your sister will offer a meal next week.",
    "meal",
  ],
  friend: [
    "留低同朋友相處~Spend time with a friend",
    { contact: 7, mood: 4, study: -2 },
    "少一晚獨自做事；下次遇到難題可以搵拍檔。~Less solo work tonight. You can ask a friend for help next time.",
    "partner",
  ],
  help: [
    "答應下星期幫手~Make a commitment for next week",
    { contact: 5, mood: 2 },
    "對方預咗你會到，下個關鍵星期要決定點履約。~They are counting on you. The appointment comes up next week.",
    null,
  ],
  rest: [
    "今晚休息~Take the evening off",
    { health: 8, mood: 4 },
    "今晚沒有收入；下次有精神，可以挑戰較難的一步。~No earnings tonight. More energy lets you try a harder task next time.",
    "fresh",
  ],
  venture: [
    "出 $80 試做一批~Back a trial batch for $80",
    { money: -80, study: -2 },
    "支出 $80，取得實物樣辦。下次可以接單，收入視乎交收結果。~Pay $80 for physical samples. You can pitch next time, but the income depends on delivery.",
    "pitch",
  ],
  preorder: [
    "先收預訂~Collect preorders",
    { mood: 2, study: -2 },
    "今日支出 $0。下次可帶預訂紀錄傾生意，暫時未有實物。~Spend $0 today. You can pitch with reservations next time, without a sample.",
    "pitch",
  ],
  ching: [
    "約阿澄~Invite Ching",
    { ching: 5, mood: 3 },
    "阿澄會預留今晚。下一步由你決定以朋友定約會方式相處。~Ching saves the evening. You decide how to describe the invitation.",
    null,
  ],
  him: [
    "約阿謙~Invite Him",
    { him: 5, mood: 3 },
    "阿謙會預留今晚。下一步由你決定以朋友定約會方式相處。~Him saves the evening. You decide how to describe the invitation.",
    null,
  ],
  platonic: [
    "當朋友一齊睇戲~See the film as friends",
    { mood: 4 },
    "對方知道你重視友情；之後仍可相約做其他事。~Your companion knows you value the friendship. You can still make future plans.",
    "partner",
  ],
  date: [
    "問對方想唔想當係約會~Ask whether this could be a date",
    {},
    "你可以表達心意。對方會自己決定，亦可能想繼續做朋友。~You express interest. They may feel the same or prefer friendship.",
    null,
  ],
  keep: [
    "按時赴約~Keep the appointment",
    { contact: 9, study: -2 },
    "今次用一晚守約。下次可以請拍檔幫你分工。~You spend an evening keeping your word. Your partner can share a later task.",
    "partner",
  ],
  reschedule: [
    "提早交代，改用留言交接~Explain and arrange a written handover",
    { contact: 2, study: 3 },
    "留到時間做課業；這次少了一次見面。~You keep study time but lose this chance to meet.",
    null,
  ],
  pass: [
    "今次婉拒，留返時間畀自己~Decline and keep the evening free",
    { mood: 2 },
    "這個邀請會交給其他人，你可以改變下次的安排。~Someone else takes this invitation. Next week is still yours to shape.",
    null,
  ],
  notes: [
    "用之前的筆記完成專題~Use your notes on the assignment",
    { study: 7, health: 2 },
    "省回重做的時間，今晚仍可早點休息。~Avoid redoing work and finish a little earlier.",
    null,
  ],
  fund: [
    "用上次人工買材料~Use your pay to buy materials",
    { money: -80, mood: 3 },
    "付 $80 取得作品樣辦，下次可以攞去試。~Pay $80 for a prototype you can show next time.",
    "show",
  ],
  show: [
    "帶作品去搵合作機會~Show your work to a potential partner",
    { contact: 4, mood: 3 },
    "有實物容易傾合作。對方可能即場肯試，亦可能想你再改。~A prototype opens the conversation. They may try it now or ask for changes.",
    null,
  ],
  meal: [
    "接受家姐留的飯，騰出一晚~Take your sister’s meal and free up time",
    { health: 5, familyTime: 2, study: 4 },
    "今晚少了一件要張羅的事，可以兼顧休息同課業。~One less chore leaves time for rest and study.",
    null,
  ],
  partner: [
    "請熟悉的拍檔一齊做~Ask your partner to share the work",
    { contact: 4, health: 3, study: 4 },
    "有人分工，你可保留部份時間畀其他事。~Sharing the load frees up time for other things.",
    null,
  ],
  fresh: [
    "用恢復的精神試一件難事~Tackle a challenge with renewed energy",
    { study: 8, health: -3 },
    "集中力用在一次嘗試，今晚會攰少少。~You can focus on a difficult task, though you finish more tired.",
    null,
  ],
  pitch: [
    "帶樣辦或預訂去傾生意~Pitch with samples or preorders",
    { health: -3 },
    "有機會收到 $80 至 $240；亦可能要改期，今次收入 $0。~You might earn $80 to $240, or reschedule for no payment today.",
    null,
  ],
  handover: [
    "交棒畀下一位~Hand things on",
    { contact: 6, mood: 3 },
    "對方記得你分享過的經驗，下次可相約合作。~Someone remembers what you shared and can work with you later.",
    "partner",
  ],
  archive: [
    "留一份自己的作品~Keep an edition for yourself",
    { mood: 5, study: 2 },
    "下次要解釋自己做過甚麼，有作品可以出示。~You can show what you did the next time someone asks.",
    "show",
  ],
};
const fieldLabels = {
  business: "問兩位客人，試計成本~Interview two customers and cost the idea",
  design:
    "試兩個設計，睇人點用~Prototype two designs and watch someone use them",
  general: "用兩種方法試一次~Compare two ways of doing it",
};
const focusPaths = {
  friends: "friend",
  study: "study",
  work: "earn",
  family: "family",
  rest: "rest",
  chance: "make",
};
const themePaths = {
  hobby: "make",
  study: "study",
  money: "preorder",
  family: "family",
  social: "friend",
  health: "rest",
};
const questions = [
  "今個星期，你最想將時間留畀咩？~Where do you want this week’s time to go?",
  "機會同原本安排撞期，你會放低邊一邊？~An opportunity clashes with your plans. Which gets your evening?",
  "你之前做過的選擇，今次想點用？~How will you use what your earlier choices made possible?",
  "臨完學期，你想帶走咩？~What do you want to take away from this term?",
];
export function dilemma(r, ep) {
  if (r.scene.focus === "due")
    return "應承咗人，但今星期都好忙，點安排？~You gave your word, but this week is busy. What gets your time?";
  if (r.term === 0 && r.beat === 0) return ep.decision.question;
  if (r.term === 0 && r.arc === 0 && r.beat === 1)
    return "你會唔會用自己的錢試做第一批？~Would you risk your own cash on the first batch?";
  if (r.term === 0 && r.arc === 12 && r.beat === 1 && r.flags.guest)
    return "你想點樣約對方？~What kind of invitation do you want to make?";
  if (r.term === 7 && r.beat === 3)
    return "畢業之前，最後一晚想點過？~How would you spend your last evening before graduation?";
  return questions[r.beat];
}
function option(id, label) {
  const [defaultLabel, delta, future, unlock] = paths[id];
  return { id, label: label || defaultLabel, delta, future, unlock };
}
// At the placement a previous choice opens one invitation. Ties favour the earlier experience.
const placements = [
  {
    matches: ["make", "archive", "show"],
    label: "帶作品去試講~Present your own work",
    next: "你試過向人講解自己嘅作品，下次展示時有個具體例子。~You now have a specific example to talk through the next time you show your work.",
    future:
      "留一個下午展示作品，少咗時間做功課。~Set aside an afternoon to present your work. That leaves less time for coursework.",
    result:
      "導師睇完冇問你攞幾多分，只係指住你改過嗰一角：「點解最後揀咗呢個做法？」今次你有嘢可以親手指畀佢睇。~The supervisor doesn’t ask for your grade. They point to a change you made. “Why did you settle on this?” You can show them yourself.",
    delta: { contact: 4, study: -2 },
    unlock: "show",
    art: "studio",
  },
  {
    matches: ["study", "notes", "tutor"],
    label: "用舊筆記帶新人試做~Coach a newcomer using your notes",
    next: "新同學用得明呢份筆記。你下次可以用佢帶一次溫習組。~A newcomer could follow the notes. You can use them to lead a study session.",
    future:
      "花一晚準備，試清楚自己識做同教得明有咩分別。~Spend an evening preparing, then find out which parts you can explain to someone new.",
    result:
      "新人喺你以為最容易嗰步停低。你將筆記拆成兩步，佢終於自己做得完。~The newcomer gets stuck at the step you thought easiest. You divide it in two. This time they finish without you.",
    delta: { study: 5, health: -2 },
    unlock: "tutor",
    art: "library",
  },
  {
    matches: ["earn", "venture", "fund", "pitch", "preorder"],
    label: "跟主管核一張訂單~Review an order with the supervisor",
    next: "你留低一張計入包裝工時嘅表，下次唔使用估。~You keep a costing sheet that includes packing time for the next order.",
    future:
      "借一個下午查成本；同一晚嘅私人安排要改期。~Set aside the afternoon to check the costs and move your evening plans.",
    result:
      "你對過工時，發現張單漏咗包裝嗰半個鐘。主管將鉛筆交畀你：「呢行你補返。」~You check the hours and find half an hour of packing missing. The supervisor hands you the pencil. “Add that line yourself.”",
    delta: { study: 4, mood: -2 },
    unlock: "notes",
    art: "market",
  },
  {
    matches: [
      "family",
      "friend",
      "help",
      "keep",
      "partner",
      "meal",
      "handover",
      "ching",
      "him",
      "date",
      "platonic",
      "reschedule",
    ],
    label: "同拍檔一齊接見街坊~Meet a visitor alongside your partner",
    next: "拍檔記得今次點分工，下次遇到難題可以再搵對方。~Your partner remembers how you shared this interview and can help with a later task.",
    future:
      "用半日同人做訪談，返去要遲啲先開始做功課。~Spend half a day interviewing together and start your coursework later.",
    result:
      "對方話「冇問題」就收起張表。你留低等多陣，佢先講要趕尾班車。拍檔將下一次會面改早。~The visitor says everything is fine and folds the form. You give them a moment. They admit they need the last bus. Your partner moves the next meeting earlier.",
    delta: { contact: 5, study: -2 },
    unlock: "partner",
    art: "placement",
  },
  {
    matches: ["rest", "fresh", "pass"],
    label: "試跟一更早班~Try an early shift",
    next: "你而家知道自己幾點最有精神，下次可以預留嗰段時間試難題。~You know which hours suit your energy and can set them aside for a demanding task.",
    future:
      "留返今晚早瞓，親眼睇一次開工前點準備。~Keep tonight free for sleep and see how the team prepares before opening.",
    result:
      "天未光，你已經企喺第一個到嘅同事旁邊。開門前十分鐘，原來要做三件客人永遠睇唔到嘅事。~Before dawn you stand beside the first person in. In the ten minutes before opening you see three things customers never notice.",
    delta: { study: 4, mood: -1 },
    unlock: "fresh",
    art: "shift",
  },
];

function placementInvitation(r) {
  if (r.version < 3 || r.term !== 4 || r.scene.due || r.flags.placementSeen)
    return null;
  const past = r.log.filter((e) => e.term < 4);
  const signature = past.find((e) => e.watchSigned);
  if (signature)
    return {
      id: "placement",
      label: "帶親筆舊相去文物庫~Take the signed print to the archive",
      next: "館員記低咗相嘅出處。你下次展示作品，有何師傅親筆嗰句做根據。~The archivist records the source. Next time you show the photograph you can point to Mr Ho’s own words.",
      future:
        "用半日講清楚相嘅出處；今日少半日做其他功課。~Spend half a day explaining the print’s source, with less time for other coursework.",
      result:
        "館員冇問部相機幾貴，只問：「你點知相入面係邊個？」你將相翻到背面。何師傅嗰行鉛筆字，三年級第一次派上用場。~The archivist doesn’t ask about your camera. “How do you know who’s in the picture?” You turn the print over. For the first time in third year, Mr Ho’s pencilled line answers for you.",
      delta: { study: 5, mood: 3, health: -2 },
      unlock: "show",
      art: "watch-print",
      source: signature,
    };
  let best = null,
    score = 0,
    earliest = past.length;
  for (const offer of placements) {
    const matches = past.filter((e) => offer.matches.includes(e.action));
    if (!matches.length) continue;
    const first = past.indexOf(matches[0]);
    if (
      matches.length > score ||
      (matches.length === score && first < earliest)
    ) {
      best = { ...offer, id: "placement", source: matches[0] };
      score = matches.length;
      earliest = first;
    }
  }
  return best;
}

export function actions(r, ep) {
  if (r.phase !== "event") return [];
  const opts = [];
  function add(id, label) {
    if (!id || opts.some((o) => o.id === id)) return;
    if (["fund", "venture"].includes(id) && r.money < 80) return;
    opts.push(option(id, label));
  }
  const authored = watchChoices(r, ep);
  if (authored) {
    for (const [id, scene] of Object.entries(authored)) {
      const choice = option(id, scene.label);
      if (scene.future) choice.future = scene.future;
      choice.watch = scene;
      if (id === "pass" && r.scene.due)
        choice.delta = { ...choice.delta, contact: -5 };
      opts.push(choice);
    }
    if (opts.length < 3) {
      add(r.scene.follow?.id);
      add(focusPaths[r.scene.focus]);
    }
  } else if (r.scene.focus === "due") {
    add("keep");
    add("reschedule");
    add("pass");
    opts[2].delta = { ...opts[2].delta, contact: -5 };
  } else if (!r.term && !r.beat) {
    for (const [id, label] of ep.decision.options) add(id, label);
  } else if (!r.term && r.arc === 12 && r.beat === 1 && r.flags.guest) {
    add("platonic");
    if (!r.relations[r.flags.guest]) add("date");
    add("rest");
  } else if (!r.term && r.arc === 0 && r.beat === 1) {
    add("venture", "試印十張明信片~Print ten postcard samples");
    add("preorder", "先用船相收預訂~Collect preorders with the ferry photo");
    add(
      r.scene.follow?.id === "fund"
        ? "fund"
        : r.scene.follow?.id === "notes"
          ? "notes"
          : "study",
    );
  } else {
    if (r.scene.follow) add(r.scene.follow.id);
    if (r.beat === 3) add("handover");
    if (r.beat === 1) add("make", fieldLabels[r.field]);
    if (r.beat === 0) add(themePaths[themes[r.arc]]);
    add(focusPaths[r.scene.focus]);
    add(r.beat === 3 ? "archive" : r.beat === 2 ? "help" : "study");
  }
  for (const fallback of ["rest", "study", "family"])
    if (opts.length < 3) add(fallback);
  const invitation = placementInvitation(r);
  if (invitation) {
    // Keep a promised follow-up reachable alongside the invitation.
    const first = opts.slice(0, 2);
    const follow = opts.find((o) => o.id === r.scene.follow?.id);
    if (follow && !first.includes(follow)) first[1] = follow;
    return [invitation, ...first];
  }
  return opts.slice(0, 3);
}
export const impactLabels = {
  watchmaker: "何師傅的信任~Mr Ho’s trust",
  money: "現金~Cash",
  health: "健康~Health",
  mood: "心情~Happiness",
  study: "學業準備~Study readiness",
  sister: "親情~Family bond",
  familyTime: "親情~Family bond",
  ching: "阿澄的信任~Ching’s trust",
  him: "阿謙的信任~Him’s trust",
  kit: "拍檔信任~Partner trust",
};
function contact(r) {
  if (r.scene.due) return r.scene.due.person;
  if (r.arc === WATCH_ARC) return "watchmaker";
  if (r.arc === 12 && r.flags.guest) return r.flags.guest;
  if ([0, 1, 2, 9, 14, 18, 21].includes(r.arc)) return "ching";
  if ([4, 5, 7, 13, 16, 19, 23].includes(r.arc)) return "him";
  return "kit";
}
function effective(r, key, n) {
  if (key === "money") return n;
  const person = key === "familyTime" ? "sister" : key;
  const now = r.trust[person] ?? r[key];
  return bound(now + n) - now;
}
export function preview(r, o) {
  const out = {};
  for (const [key, n] of Object.entries(o.delta)) {
    const stat = key === "contact" ? contact(r) : key;
    const real = effective(r, stat, n);
    if (real !== 0) out[stat] = real;
  }
  return out;
}
export function choose(r, ep, id, sideStory) {
  const available = actions(r, ep);
  const o = available.find((x) => x.id === id);
  if (!o) return false;
  const { undo, ...previous } = r;
  r.undo = copy(previous);
  if (available.some((x) => x.id === "placement")) r.flags.placementSeen = true;
  const delta = preview(r, o);
  for (const [key, n] of Object.entries(delta)) {
    const k = key === "familyTime" ? "sister" : key;
    if (k in r.trust) r.trust[k] += n;
    else r[k] += n;
  }
  const receipts = {
    tutor:
      "你帶完溫習組，收到 $60 補貼，亦發現自己仲有一點未識解。~You finish leading the study group, earn $60 and find a topic you still need to learn.",
    study:
      "你溫完最弱的一課，枱面多了一頁可以再用的筆記。~You covered your weakest topic and left with a page of reusable notes.",
    earn: "這一更做完，收到 $100。原本預來溫習的晚上用咗揾錢。~The shift pays $100. The evening you could have spent revising went on work.",
    make: "你將第一份試作放入作品集，今晚餘下的課業要另找時間。~Your first attempt goes into your portfolio. The remaining coursework needs another evening.",
    family:
      "你趕得切返屋企食飯，家姐話下星期也會留你一份。~You make it home for dinner. Your sister offers to set aside a meal next week.",
    friend:
      "你留低聽對方講，離開前交換了下次合作的想法。~You stay to listen and leave with an idea for a future collaboration.",
    help: "對方記低了你的承諾，下個關鍵星期預了你的位置。~They note your promise and reserve time for you next week.",
    rest: "你留返今晚畀自己，身體回復了一點，手頭現金一樣。~You take the evening to recover. Your cash stays the same.",
    notes:
      "你翻開之前的筆記，省回由頭搵資料的時間。~Your earlier notes save a fresh search for the same evidence.",
    partner:
      "拍檔接過一部分工作，你準時完成又可以早點收工。~Your partner shares the work and you finish on time.",
    meal: "屋企已留好飯，你可以坐低食完，再慢慢做功課。~A meal is waiting. You eat before settling down to study.",
    fresh:
      "上次休息換來的精神，今次用在本來做不完的一段。~Rest gave you enough energy to finish a difficult stretch.",
    keep: "你準時出現，一齊完成了上星期應承的事。~You turn up on time and finish what you promised.",
    reschedule:
      "你預早同拍檔講，兩人同意以留言交接。~You explain early and both agree on a written handover.",
    archive:
      "你留低自己的版本，同下個學期的作品放在一起。~You file your version alongside the work you will build next term.",
    handover:
      "接手的同學收好你的經驗，之後可以再找對方合作。~The next student takes your work and offers to collaborate later.",
    platonic:
      "你講清楚今次以朋友身份一齊睇戲，對方為你留了個位。~You make it clear it is a friendly outing, and your companion saves you a seat.",
    ching:
      "阿澄收起相機，問你想揀邊場戲。~Ching puts her camera away and asks which screening you prefer.",
    him: "阿謙圈起放映時間，話片尾有樣嘢想同你傾。~Him circles a screening and wants to talk about the ending.",
  };
  let result = o.result || receipts[id] || o.label,
    why = o.future;
  r.pending = o.unlock ? { id: o.unlock, from: o.label } : null;
  if (id === "help") r.promise = { person: contact(r), label: o.label };
  if (id === "keep" || id === "partner" || id === "friend")
    r.flags.shared = true;
  if (id === "study" || id === "notes") r.flags.research = true;
  if (id === "make" || id === "archive" || id === "show")
    r.work[r.term] = o.label;
  if (id === "venture" || id === "fund") {
    r.cost += 80;
    r.flags.sample = true;
    r.work[r.term] =
      !r.term && r.arc === 0
        ? "十張尾班船明信片~Ten ferry postcards"
        : "第一件樣辦~A first prototype";
    result = r.work[r.term];
  }
  if (id === "preorder") {
    r.flags.preorder = true;
    r.work[r.term] = "第一頁預訂名單~The first preorder sheet";
    result = r.work[r.term];
  }
  if (id === "pitch") {
    const full = Math.max(
      0.25,
      Math.min(
        0.84,
        (r.flags.shared ? 0.65 : 0.38) +
          (r.flags.sample ? 0.1 : 0) +
          (r.health - 65) / 300,
      ),
    );
    const roll = random(r);
    const cash = roll < full ? 240 : roll < full + (1 - full) * 0.7 ? 80 : 0;
    r.money += cash;
    r.revenue += cash;
    if (cash) delta.money = cash;
    result =
      cash === 240
        ? "客人收齊全批，付了 $240。~The buyer takes the full batch and pays $240."
        : cash === 80
          ? "先交第一批，收到 $80。~The buyer takes part of the batch and pays $80."
          : "買家想遲些再傾，今次收入 $0。~The buyer wants more time. You earn $0 today.";
    why = r.flags.shared
      ? "之前有人同你分工，令如期交收的機會提高。~Earlier teamwork improved the chance of an on-time delivery."
      : "備貨同交收都由你負責，今次要自己承擔風險。~You handled preparation and delivery and carried the risk yourself.";
  }
  if (id === "show" && !o.watch) {
    const yes = random(r) < 0.28 + (r.trust[contact(r)] + r.study) / 340;
    result = yes
      ? "對方想試用你的作品，約了下星期見。~Someone wants to try your work and sets a date for next week."
      : "對方指出一個要修改的地方，你帶住意見返去。~They suggest one change. You leave with feedback.";
    if (yes) r.promise = { person: contact(r), label: o.label };
  }
  if (id === "ching" || id === "him") r.flags.guest = id;
  if (id === "platonic") r.relations[r.flags.guest] ??= "friend";
  if (id === "date") result = invite(r, r.flags.guest);
  if (id === "pass" && sideStory && r.term === 0) result = sideStory;
  if (r.scene.focus === "due" && id === "pass") {
    result =
      "對方臨時另找幫手。~Your partner has to find someone else at short notice.";
  }
  if (
    r.scene.follow &&
    r.scene.follow.id !== id &&
    !r.pending &&
    !r.promise &&
    !r.flags.guest
  )
    r.pending = r.scene.follow;
  if (r.scene.follow?.id === id) why = r.scene.follow.from;
  if (o.watch) {
    result = o.watch.result;
    if (o.watch.item && ["make", "show", "fresh", "keep"].includes(id))
      r.work[r.term] = watchObjects[o.watch.item].title;
  }
  const person = Object.keys(delta).find(
    (k) => k in r.trust || k === "familyTime",
  );
  if (person) {
    r.moments ??= {};
    r.moments[person === "familyTime" ? "sister" : person] = result;
  }
  r.log.push({
    term: r.term,
    beat: r.beat,
    scene: r.scene.id,
    focus: r.scene.focus,
    action: id,
    label: o.label,
    ...(o.source && {
      placement: {
        term: o.source.term,
        beat: o.source.beat,
        label: o.source.label,
        art: o.art,
      },
    }),
    result,
    why,
    delta,
    future: o.watch?.next || o.next || o.future,
    follow: r.scene.follow?.id === id,
    ...(o.watch && { watchShot: o.watch.shot, watchSpeaker: o.watch.speaker }),
    ...(o.watch?.item && { watchItem: o.watch.item }),
    ...(o.watch?.signed && { watchSigned: true }),
  });
  r.phase = "result";
  return true;
}

export function invite(r, person) {
  if (!["ching", "him"].includes(person) || r.relations[person]) return "";
  const mutual = random(r) < 0.16 + Math.min(0.65, r.trust[person] / 125);
  r.relations[person] = mutual ? "dating" : "friend";
  return mutual
    ? person === "ching"
      ? "阿澄答應了，提議散場去影海旁夜景。~Ching says yes and suggests a harbour walk with her camera."
      : "阿謙答應了，想同你散場後傾埋個結局。~Him says yes and wants to talk about the ending afterwards."
    : "對方想繼續做朋友，仍然為你留了一個位。~They want to stay friends and still save you a seat.";
}
const habits = {
  study: ["study", "notes", "fresh"],
  work: ["earn", "venture", "preorder", "fund", "pitch"],
  craft: ["make", "archive", "show"],
  people: [
    "family",
    "meal",
    "friend",
    "help",
    "keep",
    "partner",
    "handover",
    "ching",
    "him",
    "platonic",
    "date",
  ],
  rest: ["rest", "pass"],
};
const termPayoffs = {
  study: [
    "你幾次留低溫書，溫習組想請你帶一次練習。~You protected study time several times. The study group now asks you to lead a session.",
    "tutor",
  ],
  work: [
    "你實際試過賺錢或接單，下次可以帶紀錄找人談合作。~You tried paid work or a small venture. Your record can open another conversation with a buyer.",
    "pitch",
  ],
  craft: [
    "你花幾晚做作品，手頭有東西可以帶去見合作對象。~Several evenings of making left you with work to show a potential partner.",
    "show",
  ],
  people: [
    "你幾次願意留時間畀人，下次遇到忙碌的一週可以請人分工。~You made time for people several times. You can ask someone to share a busy week.",
    "partner",
  ],
  rest: [
    "你幾次保留私人時間，回復的精神可以用在下一件難事。~You kept several evenings free. The energy you recovered offers room for a harder task.",
    "fresh",
  ],
};
export function termImpact(r) {
  const logs = r.log.filter((x) => x.term === r.term);
  const counts = Object.keys(habits)
    .map((k) => [k, logs.filter((x) => habits[k].includes(x.action)).length])
    .sort((a, b) => b[1] - a[1]);
  if (counts[0][1] < 2 || counts[0][1] === counts[1][1])
    return {
      text: "這學期你把時間分給幾件事，可以從其中一個經驗再行一步。~You spread your time across interests. You can build on any of these experiences.",
      unlock: null,
    };
  const [text, unlock] = termPayoffs[counts[0][0]];
  return { text, unlock };
}
export function advance(book, r) {
  if (r.phase === "result") {
    if (r.beat === 3) {
      r.phase = r.term === 7 ? "graduated" : "report";
      return;
    }
    r.beat++;
    dispatch(book, r);
    return;
  }
  if (r.phase === "report") {
    const payoff = termImpact(r);
    if (payoff.unlock) r.pending = { id: payoff.unlock, from: payoff.text };
    r.term++;
    r.beat = 0;
    r.study = Math.round(35 + r.study * 0.35);
    r.health = bound(r.health + 6);
    if (r.life === "work") r.money += 90;
    r.lastMethod = null;
    r.undo = null;
    dispatch(book, r);
  }
}
export function rewind(r) {
  if (
    !r.undo ||
    r.rewinds[r.term] ||
    !["result", "report", "graduated"].includes(r.phase)
  )
    return false;
  const record = r.log.at(-1),
    saved = copy(r.undo),
    used = { ...r.rewinds, [r.term]: true };
  Object.assign(r, saved, {
    undo: null,
    rewinds: used,
    alternate: { term: r.term, result: record.result },
  });
  return true;
}
