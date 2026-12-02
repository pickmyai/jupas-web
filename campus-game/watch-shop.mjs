// The second story occupies the same slot and scene IDs in every edition.
export const WATCH_ARC = 1;
const owner = "何師傅~Mr Ho";
const student = "你~You";
const photos = {
  door: "半開的鐘錶舖，何師傅扶住青綠色鐵閘~Mr Ho lifts the turquoise shutter of the watch shop",
  bench:
    "何師傅在工作枱旁，指住舊相入面的手錶~Mr Ho points out the wristwatch in the photograph at his workbench",
  street:
    "入夜後的鐘錶舖，鐵閘底透出燈光~Light spills under the watch shop shutter at dusk",
  print:
    "黑白舊相，開舖當日的錶匠戴住手錶拉閘~An old print of a watchmaker raising the shutter with a watch on his wrist",
  group:
    "何師傅放下相機，和街坊站在舊舖前合照~Mr Ho stands with his neighbours in front of the old shop for a group photograph",
  handover:
    "清晨，新學徒在何師傅身旁拉起新舖鐵閘~At dawn the new apprentice lifts the shutter, with Mr Ho at her side",
};
export const watchShots = Object.fromEntries(
  Object.entries(photos).map(([id, alt]) => ["watch-" + id, alt]),
);
export const watchObjects = {
  print: {
    title: "鐵閘下的一張舊相~The print beneath the shutter",
    art: "watch-print",
    back: "相背得一道摺痕。相中人一手扶住鐵閘，手腕有隻圓錶。~There is a crease on the back. The man in the picture has one hand on the shutter and a round watch on his wrist.",
    signed:
      "何師傅親筆：「我阿爸，開舖第一日。隻錶後來畀咗我。」~In Mr Ho’s hand: “Dad on opening day. He gave me that watch years later.”",
    interview:
      "「你點樣核實相中人嘅身份？」~“How did you check the identity of the man in this print?”",
  },
  street: {
    title: "你影嘅鐵閘~Your shutter photograph",
    art: "watch-street",
    back: "你寫低：「鐵閘落到最底之前，地上仲有一線燈光。」~Your note reads, “Just before it closed, a line of light still fell across the pavement.”",
    interview:
      "「你點解要等到鐵閘就快關上，先撳快門？」~“Why did you wait until the shutter was almost closed to take this photograph?”",
  },
  words: {
    title: "師傅口述嘅一頁~A page of oral history",
    art: "watch-bench",
    back: "何師傅話：「我阿爸每日開門前，都會對一次錶。」你讀咗一次畀佢聽，佢點頭。~“Dad checked his watch before he opened up every day.” You read the line back to Mr Ho and he nodded.",
    interview:
      "「將一段口述寫成展板，你點樣保留講者把聲？」~“How would you turn an interview into an exhibition label and still keep the speaker’s voice?”",
  },
  group: {
    title: "街坊定時合照~The timer photograph",
    art: "watch-group",
    back: "師傅上鏡前執正條圍裙。你喺相背記低，定時器響咗三聲，大家先一齊望過嚟。~Mr Ho straightened his apron before stepping in. Your note says it took three beeps before everyone looked at the lens.",
    interview:
      "「本來揸相機嘅人，點樣都可以出現喺張相入面？」~“How did you include the person who was usually behind the camera?”",
  },
};
export function watchCollection(r) {
  return [
    ...new Set(
      r.log
        .map((entry) => entry.watchItem)
        .filter((key) => Object.hasOwn(watchObjects, key)),
    ),
  ];
}
export function selectWatchPortfolio(r, key) {
  if (
    r.arc !== WATCH_ARC ||
    r.phase !== "graduated" ||
    !watchCollection(r).includes(key)
  )
    return false;
  r.flags.watchPortfolio = key;
  return true;
}

const firstFriday = {
  help: {
    label: "約定下次一齊認相~Make a date to identify the print",
    future:
      "收低舊相，下次要預半日返舖。~Keep the print and set aside another half-day to return.",
    result:
      "「我晒多咗一張，畀你。下次帶返嚟，我同你慢慢睇。」師傅拉開抽屜，將舊相交到你手上。~“I made a spare. It’s yours. Bring it back and we’ll look together.” Mr Ho opens a drawer and slips you a print.",
    next: "何師傅留起父親嗰隻錶，等你下次帶相返嚟。~Mr Ho sets aside his father’s watch for your next visit.",
    shot: "watch-print",
    speaker: owner,
    item: "print",
  },
  make: {
    label: "留低影鐵閘最後一線光~Wait for the light under the shutter",
    future:
      "用今晚做一張自己嘅作品，功課要押後。~Spend the evening making your own photograph. Your coursework will have to wait.",
    result:
      "你退到街對面。師傅拉低鐵閘嘅一刻，地上仲有條金線。你撳低快門。~You cross the street. A line of gold still touches the pavement as the shutter falls. You release the shutter on your camera.",
    next: "下次見何師傅，你可以畀佢睇你眼中嘅舊舖。~Next time, you can show Mr Ho the shop through your eyes.",
    shot: "watch-street",
    speaker: student,
    item: "street",
  },
  rest: {
    label: "同師傅道別，今晚早啲返屋企~Say goodnight and head home early",
    future:
      "留返精神畀自己，今晚嘅一格菲林影唔到。~Recover some energy. This evening’s frame will pass.",
    result:
      "你同師傅揮手道別。家姐已經盛好飯，你收起相機，今晚終於可以慢慢食。~You wave goodbye. Your sister has set a bowl of rice aside. You put the camera away and take your time over dinner.",
    next: "下次經過，你仍然可以入去聽師傅講故事。~You can still come back to hear his story.",
    shot: "home",
    speaker: student,
  },
};
const secondFriday = {
  help: {
    keep: {
      label: "赴約，請師傅翻過張相~Return and turn over the print together",
      future:
        "留低半日聽師傅講，做功課嘅時間會少咗。~Spend half a day listening, with less time for coursework.",
      result:
        "「隻錶係我阿爸嘅！開舖第一日，佢就係戴住呢隻。」何師傅用鉛筆將呢句寫喺你張相背面。~“That was Dad’s watch! He wore it the day we opened.” Mr Ho turns over your print and writes the memory in pencil.",
      next: "你張舊相有咗可以核實嘅出處。翻去相背就睇得到。~The print now has a first-hand source. Turn it over to read his words.",
      shot: "watch-bench",
      speaker: owner,
      signed: true,
    },
    reschedule: {
      label:
        "先交功課，留言同師傅改期~Finish your assignment and send a message",
      future:
        "今次留到功課時間，相背嘅來歷暫時留白。~Keep the afternoon for coursework. The print’s story will have to wait.",
      result:
        "「收到，你得閒先嚟。」電話嗰頭傳嚟一聲鐘響。你攤開功課，將相夾返入手記。~“Of course. Come when you have time.” A clock chimes down the line. You tuck the print away and open your assignment.",
      next: "舊相仲喺你手。第時展示，要講清楚邊部分仍然未知。~The print is yours. If you exhibit it, be clear about what you still don’t know.",
      shot: "library",
      speaker: owner,
    },
    pass: {
      label: "提早辭約，等師傅另約街坊~Cancel so Mr Ho can invite a neighbour",
      future:
        "騰返半日，今次由街坊陪師傅認相。~Free up the afternoon. A neighbour will take your place.",
      result:
        "「咁我去問隔籬阿叔。」師傅收起支鉛筆。你張相仍然冇寫名。~“I’ll ask the man next door.” Mr Ho puts away his pencil. Your copy still has no names on it.",
      next: "你保留咗舊相，但未親耳聽過相中人嘅來歷。~You have the print, but haven’t heard the story of the man in it.",
      shot: "watch-door",
      speaker: owner,
    },
  },
  make: {
    show: {
      label: "畀師傅睇你影嗰線光~Show him the light you photographed",
      future:
        "預半日傾相，你可以記低店主自己點睇間舖。~Set aside half a day to hear how the owner sees his shop.",
      result:
        "「你影收舖。我反而記得開門：我阿爸每日開門前，都會對一次錶。」你讀返呢句畀師傅聽，佢點點頭。~“You caught closing time. I remember opening: Dad checked his watch before opening every day.” You read the line back and Mr Ho nods.",
      next: "手記除咗你影嘅相，亦多咗一頁師傅核對過嘅口述。~You now have both your own photograph and a page of his checked recollections.",
      shot: "watch-bench",
      speaker: owner,
      item: "words",
    },
    archive: {
      label:
        "獨自揀相，寫低拍攝位置~Edit your picture and note where you stood",
      future:
        "保留自己嘅視角，今次聽唔到店主講法。~Keep your own perspective. You’ll miss the owner’s account today.",
      result:
        "你試過裁走街角，最後照用原幅。嗰條光要連埋條街一齊睇先見得到。~You try cropping away the street corner, then keep it. The strip of light only makes sense with the lane around it.",
      next: "你可以帶住呢張街景，解釋自己點樣取景。~You can use this street frame to explain your composition.",
      shot: "watch-street",
      speaker: student,
    },
    study: {
      label: "今晚收好相機，返圖書館~Put the camera away and revise",
      future:
        "趕完呢課，遲啲再處理張相。~Catch up on class and leave the picture for later.",
      result:
        "你將相收好，趕得切同同學對今課嘅筆記。~You file the photograph and reach the library in time to compare notes.",
      next: "你保留原相，同時有一頁可以再用嘅溫習筆記。~You keep the original photograph and a page of reusable revision notes.",
      shot: "library",
      speaker: student,
    },
  },
  rest: {
    fresh: {
      label: "趁精神好，入舖聽一段口述~Use your energy to record his story",
      future:
        "用今個下午核對說話，手記可以有一頁口述。~Spend the afternoon checking his words and keep a page of oral history.",
      result:
        "「我阿爸每日開門前，都會對一次錶。」你將呢句讀返畀何師傅聽，佢聽清楚先點頭。~“Dad checked his watch before opening every day.” You read it back. Mr Ho listens carefully before he nods.",
      next: "你冇影到當晚嘅相，但保留咗師傅核對過嘅說話。~That first photograph passed, but his checked account is now yours to keep.",
      shot: "watch-bench",
      speaker: owner,
      item: "words",
    },
    earn: {
      label: "接一更補習~Take a tutoring shift",
      future:
        "今次收入 $100，今個下午留唔到喺舖頭。~Earn $100. The afternoon at the shop will pass.",
      result:
        "你同學生做完一份練習，收到呢更嘅 $100。收工嗰陣，舊舖已經落閘。~You finish the exercises with your student and earn $100. The watch shop has shut for the day by the time you leave.",
      next: "下一次做作品可以用呢筆人工買材料。~The pay can fund materials for your next project.",
      shot: "library",
      speaker: student,
    },
    study: {
      label: "留喺圖書館溫書~Stay in the library and revise",
      future:
        "今課追得上，今次嘅訪問留畀其他人。~Catch up in class and leave this interview to someone else.",
      result:
        "你留喺窗邊對筆記。最後一題終於做得出，隔籬間舊舖嘅故事要下次先聽。~You go through your notes by the window. The last problem finally clicks. The shop’s stories can wait.",
      next: "筆記可以帶去下次專題，手記今次冇加相片。~Your notes will help with your next assignment. No photograph is added today.",
      shot: "library",
      speaker: student,
    },
  },
};

const laterVisits = [
  null,
  [
    "樓梯底的招牌~The sign under the stairs",
    "watch-street",
    "師傅遞嚟拉尺。你記低招牌闊度，搵到一幅夠闊嘅牆。~He hands you a tape measure. You take the width and find a wall that fits.",
    "隔籬舖主推開紙箱，試着騰出一面牆。~The neighbour shifts some boxes to try the sign on the wall.",
  ],
  [
    "街坊口述~Neighbourhood voices",
    "watch-bench",
    "「我阿爸每日開門前，都會對一次錶。」你讀返呢句，師傅話可以記落手記。~“Dad checked his watch before opening every day.” You read the line back and he agrees to let you keep it.",
    "學徒記得嘅年份唔同。你將兩個版本分開記低。~The apprentice remembers a different year. You record both accounts separately.",
  ],
  [
    "招牌拓印~Rubbing the old sign",
    "watch-street",
    "你輕輕印出木紋，終於見到刻字嘅邊。~You lift a light rubbing and find the outline of the carving.",
    "師傅試印第一行字，木章比預期淺。~Mr Ho makes a test impression. The stamp is shallower than expected.",
  ],
  [
    "文物庫~At the archive",
    "watch-bench",
    "你將檢查、拆件同裝嵌分開排好。一宗維修終於串得返。~You sort the slips by inspection, disassembly and repair. One job finally makes sense.",
    "你用紙蓋住地址再影。工單可以畀人睇，客人地址仍然收好。~You cover the addresses before taking a picture. The slips can be seen without exposing the customers’ addresses.",
  ],
  [
    "異地的修錶人~A watchmaker overseas",
    "watch-print",
    "一張拆件圖寄返嚟。你終於明邊件零件頂住個齒輪。~A parts sketch arrives. You can finally see which piece holds the gear.",
    "師傅對住咪讀咗兩次，你將兩個讀音都保存。~He says the name twice into the microphone. You keep both pronunciations.",
  ],
  [
    "展覽前夕~Before the exhibition",
    "watch-print",
    "你逐張收據對日期，將可以證實嘅年份寫上年表。~You check the receipts and add the years you can confirm to the timeline.",
    "你畀兩位受訪者讀返各自嗰段，兩個年份並排印出。~Both interviewees read their accounts back. Their dates appear side by side.",
  ],
  [
    "最後一次交接~The final handover",
    "watch-door",
    "學徒接過有編號嘅底片套，對啱抽屜先收好。~The apprentice matches the numbered negatives to their drawer.",
    "你陪學徒逐件讀工具名，佢終於搵到師傅嗰把幼鑷。~You label the tools together. The apprentice finds Mr Ho’s fine tweezers.",
  ],
];
const groupPlans = {
  make: {
    label: "校好定時器，預師傅個位~Set the timer and leave him a place",
    future:
      "花時間架好相機，等師傅都可以入鏡。~Spend time setting up so the photographer can step into the picture.",
    result:
      "定時器響到第三聲，何師傅啱啱企好。今次張街坊合照終於有埋成日揸機嗰個人。~On the third beep, Mr Ho steps into place. The person who takes everyone’s pictures is in this one at last.",
    next: "你保留咗一張有師傅在場嘅街坊合照。~You keep a group portrait with the photographer in it.",
    shot: "watch-group",
    speaker: student,
    item: "group",
  },
  help: {
    label: "約師傅收舖前再影一格~Book the last frame before closing",
    future:
      "留多啲時間畀師傅準備，下次要返到舖頭。~Give him time to get ready and commit to coming back.",
    result:
      "「咁我着返開舖嗰條圍裙。」師傅收好最後一格菲林，等你下次過嚟。~“Then I’ll wear my old work apron.” He saves the last exposure for your next visit.",
    next: "臨落閘嗰日，由你決定趕唔趕返去影。~When the shutter comes down, you will decide whether to return.",
    shot: "watch-bench",
    speaker: owner,
  },
};
const lastFrame = {
  keep: {
    label: "返舖赴約，幫街坊合照~Return for the promised portrait",
    future:
      "今次守約要用一晚，街坊同師傅可以一齊入鏡。~Give up an evening so Mr Ho and his neighbours can be in the frame together.",
    result:
      "「好彩你嚟得切。」師傅企返入人群，你調好定時，最後一格留住晒大家。~“You made it.” He steps into the group. You set the timer and the last exposure holds everyone.",
    next: "呢張相可以夾入手記，一路帶到畢業。~The picture can stay in your journal all the way to graduation.",
    shot: "watch-group",
    speaker: owner,
    item: "group",
  },
  reschedule: {
    label: "預先教街坊校定時~Talk a neighbour through the timer",
    future:
      "留到時間做功課，呢張合照由街坊保管。~Keep time for coursework. The neighbours will keep this print.",
    result:
      "你打電話逐步教。聽筒傳嚟三下短聲，跟住成班人笑咗出嚟。底片留返畀街坊。~Over the phone you explain each step. Three short beeps, then laughter. The neighbours keep the negative.",
    next: "你幫佢哋完成合照，自己手記冇多到一張相。~You helped them make the portrait. This copy belongs to them.",
    shot: "watch-street",
    speaker: student,
  },
  pass: {
    label: "提早辭約，讓街坊接手~Cancel early and hand the shoot over",
    future:
      "今晚騰得出，但最後一格會交畀其他人。~Keep the evening free. Someone else will take the last frame.",
    result:
      "「知道喇，我去隔籬借腳架。」師傅收起電話，留意住鐵閘底最後嗰線光。~“Understood. I’ll borrow the tripod next door.” He puts down the phone as the light under the shutter fades.",
    next: "你留返今晚畀自己，菲林由街坊帶走。~You keep the evening for yourself. The neighbours take the film.",
    shot: "watch-street",
    speaker: owner,
  },
};
const handoverNight = {
  handover: {
    label: "陪學徒拉起第一朝嘅鐵閘~Help the apprentice open up",
    future:
      "天光前要到新舖，畢業合照要遲啲先影。~Reach the new shop at dawn and take your graduation photographs later.",
    result:
      "學徒接過鎖匙，一口氣拉起鐵閘。何師傅隻手郁咗一下，見佢做得到，就笑住放低。~The apprentice takes the keys and raises the shutter. Mr Ho moves to help, sees she has it, then lets his hand fall with a smile.",
    next: "你見證咗舊舖嘅手藝點樣傳落去。~You see the craft pass to a new pair of hands.",
    shot: "watch-handover",
    speaker: student,
  },
  family: {
    label: "同屋企人影畢業相~Meet your family for graduation photos",
    future:
      "留返呢朝陪屋企人，由學徒自己開舖。~Keep the morning for family while the apprentice opens up herself.",
    result:
      "家姐行開兩步幫你整理袍領。你望向鏡頭嗰陣，電話收到師傅話新舖已開門。~Your sister straightens your gown. As you look into the lens, a message from Mr Ho says the new shop has opened.",
    next: "你留到一朝畀屋企人，亦收到師傅嘅近況。~You keep a morning for your family and hear the news from the shop.",
    shot: "graduation",
    speaker: student,
  },
};
function openingAction(r) {
  return r.log.find((entry) => entry.term === 0 && entry.beat === 0)?.action;
}
// Each authored choice uses the existing game's costs, promises and statistics.
export function watchChoices(r, ep) {
  if (r.arc !== WATCH_ARC) return null;
  if (r.term === 0 && r.beat === 0) return firstFriday;
  if (r.term === 0 && r.beat === 1)
    return secondFriday[openingAction(r)] || null;
  if (r.term === 0 && r.beat === 2 && !r.scene.due) return groupPlans;
  if (r.term === 0 && r.beat === 3 && r.scene.due) return lastFrame;
  if (r.term === 7 && r.beat === 3 && !r.scene.due) return handoverNight;
  if (r.scene.due || r.beat !== 0 || !r.term) return null;
  const [, shot, a, b] = laterVisits[r.term];
  return {
    make: {
      label: ep.a,
      result: a,
      shot,
      speaker: student,
      ...(r.term === 2 && { item: "words" }),
    },
    friend: { label: ep.b, result: b, shot: "watch-bench", speaker: student },
  };
}
export function watchScene(r, ep) {
  if (r.term === 0 && r.beat === 0)
    return {
      place: "深水埗 · 鐘錶舖~Sham Shui Po · The watch shop",
      shot: "watch-door",
      speaker: owner,
      line: "「我下個月就搬。你相機入面嗰間舖，以後唔係咁樣㗎喇。」~“I move out next month. The shop in your camera won’t look like this again.”",
      question:
        "落閘之前，你想點用呢半日？~How will you spend the hours before closing?",
    };
  if (r.term === 0 && r.beat === 1) {
    const previous = openingAction(r);
    if (previous === "help")
      return {
        place: "約定的下午~The afternoon you promised",
        shot: "watch-door",
        speaker: owner,
        line: "「我連阿爸嗰隻錶都搵返出嚟。你今日拎張相過嚟嗎？」~“I’ve found Dad’s watch, too. Are you bringing the print over today?”",
        question:
          "上次嘅約，你打算點安排？~What will you do about your promise?",
      };
    if (previous === "make")
      return {
        place: "沖印之後~After the photograph is developed",
        shot: "watch-street",
        speaker: owner,
        line: "「你嗰晚喺街對面，影到啲咩呀？」~“What did you see from across the road that night?”",
        question: "你會點用自己影嘅相？~What will you do with your photograph?",
      };
    return {
      place: "再經過街口~Back at the corner",
      shot: "watch-door",
      speaker: owner,
      line: "「上次走得早。今日得閒坐一陣嗎？」~“You had to go early last time. Have you got a moment today?”",
      question:
        "精神好返啲，下午想點用？~With more energy, how will you spend today?",
    };
  }
  if (r.term === 0) {
    return {
      place: "舊舖最後幾個星期~The shop’s last weeks",
      shot: r.beat === 2 ? "watch-bench" : "watch-street",
      speaker: null,
      line: ep.scenes[r.beat],
      question:
        r.beat === 2
          ? "師傅企咗喺鏡頭後面。張合照點影？~Mr Ho is behind the camera. How will you take the portrait?"
          : "最後一格菲林，你點安排？~What will you do with the last frame?",
    };
  }
  if (r.term === 7 && r.beat === 3 && !r.scene.due)
    return {
      place: "退休前一晚~The night before retirement",
      shot: "watch-street",
      speaker: owner,
      line: "「聽朝由學徒開門。你畢業，得閒先嚟。」~“The apprentice will open up tomorrow. It’s your graduation. Come only if you have time.”",
      question:
        "畢業嗰朝，你想喺邊度？~Where will you be on graduation morning?",
    };
  const [place, shot] = laterVisits[r.term];
  return { place, shot, speaker: null, line: ep.scenes[r.beat] };
}
export function watchReactionShot(entry, scene) {
  if (entry.watchShot) return entry.watchShot;
  const byAction = {
    study: "library",
    notes: "library",
    tutor: "library",
    family: "home",
    meal: "home",
    rest: "watch-street",
    pass: "watch-street",
    earn: "shift",
    archive: "watch-bench",
    help: "watch-door",
    keep: "watch-bench",
    friend: "watch-bench",
    partner: "watch-bench",
    make: "watch-bench",
    handover: "watch-door",
    show: "watch-bench",
  };
  return byAction[entry.action] || scene.shot;
}
