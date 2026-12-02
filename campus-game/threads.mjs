// One object seen on arrival. Each reply belongs to a specific recorded first decision.
export const threads = [
  {
    item: "尾班船船票~Last-ferry ticket",
    clue: "阿澄喺船票背面畫咗個小框。框入面淨係得隻揮緊嘅手，冇影到塊面。~Ching has drawn a frame on the ticket. There’s a waving hand inside it, but no face.",
    question: "邊個想留低張船相？~Who wants a copy of the ferry picture?",
    replies: {
      make: "你影到嗰隻手嘅主人搵到市集嚟。「可唔可以印多張？我想貼喺船艙。」印相要八十蚊。~The deckhand finds your market stall. “Could you print one for my cabin?” The first batch costs $80.",
      study:
        "你冇去碼頭。阿澄帶張船相嚟圖書館，將報價放喺你本筆記上面。「八十蚊十張，你覺得值唔值？」~Ching finds you in the library and lays a ferry print and a quote on your notes. “Eighty dollars for ten. Worth it?”",
      earn: "補習嗰一百蚊啱啱到手，阿澄就傳嚟船相。「間舖肯印十張，八十蚊。想唔想預一份？」~Your $100 tutoring pay lands just as Ching sends the ferry picture. “Ten prints for $80. Fancy going in?”",
    },
  },
  {
    item: "相中人嘅手錶~The watch in the print",
    clue: "黑白相入面，後生仔一隻手扶住鐵閘，另一隻手戴住皮帶錶。相背有兩道鉛筆印，寫名嗰行空白。~In the print a young man holds up a shutter. A leather watch circles his other wrist. Two pencil marks cross the back. The name line is empty.",
    question: "張相背面，會寫上邊個名？~Whose name belongs on the back?",
    replies: {
      help: "「帶咗張相嚟呀？我搵到隻錶喇。坐低先，我想你聽我親口講。」~“You brought the print? I found the watch. Sit with me. I want to tell you this myself.”",
      make: "「你張相影到落閘前嗰線光。我第一眼望到嘅，反而係朝早開門嗰陣。想唔想知點解？」~“You caught the light at closing. Funny, I see the morning we opened. Want to know why?”",
      rest: "「你家姐叫你問我，點解開門前要對錶？佢細個成日經過，原來一直有留意。」~“Your sister asked why I checked the time before opening? She used to pass by as a kid. I never knew she noticed.”",
    },
  },
  {
    item: "一邊靜咗嘅耳機~The silent earpiece",
    clue: "同學拎起耳機。你以為要撳播放，佢先除低一邊：「你聽，海面而家都有聲。」~Your classmate lifts the headphones, then uncovers one ear before you press play. “Listen. The water’s making a sound already.”",
    question:
      "同一段引擎聲，三個人聽到咩？~What do three people hear in the same engine?",
    replies: {
      friend:
        "一齊行過碼頭嗰位同學認得條聲軌。「我聽到返屋企。」身後有人細聲問：「唔係風扇咩？」~Your walking companion recognises the track. “I hear home.” Someone behind you whispers, “Isn’t it a fan?”",
      make: "你交嗰段引擎聲播完，三張試聽紙分別寫住「風扇」、「街市」同「屋企」。你抹走展品上面個標準答案。~Three listeners label your engine recording “fan”, “market” and “home”. You rub the answer off the exhibit label.",
      study:
        "你交完功課先到。門口三個人為同一段錄音拗緊，你未睇標籤，反而可以做第四個試聽者。~You arrive after finishing classwork. Three listeners disagree about a recording. You haven’t seen the label, so they offer you the fourth listen.",
    },
  },
  {
    item: "留白嘅四小節~Four empty bars",
    clue: "鉛筆譜最後四格乜都冇寫。隔籬再彈一次，又停喺完全相同嘅位。~The last four bars of the pencilled score are empty. Next door, the player stops at exactly the same place again.",
    question:
      "交換生走之前，尾段由邊個接？~Who will play the ending before the exchange flight?",
    replies: {
      help: "琴凳已經拉開咗兩張。對方將機票夾喺譜架：「我下星期飛，今晚得呢一次。」~Two stools are waiting. Your partner props a plane ticket on the stand. “I fly next week. Tonight’s our one take.”",
      make: "你錄嘅四小節傳返嚟，多咗一條琴軌。檔名係「起飛前最後一晚」。~Your four-bar recording comes back with a second piano track. The file is called “Last night before the flight”.",
      rest: "你休息嗰晚，隔籬留咗張字條喺譜架：「多謝你留四格空白。我走之前想同你彈完佢。」~While you were resting, someone left a note on the stand. “Thanks for the four empty bars. Can we finish them before I go?”",
    },
  },
  {
    item: "兩張答案紙~Two answer slips",
    clue: "兩邊分子一樣，分母畀杯咖啡遮住咗。~The numerators match. A coffee cup covers the denominators.",
    question:
      "點解兩邊對住同一份數據都話自己啱？~How did both sides make the same data fit?",
    replies: {
      study:
        "你重算自己最弱嗰題，先發覺其中一張紙冇寫分母。另一張將兩個年級加埋。~Reworking your weakest problem, you spot the missing denominator. The other slip quietly pools two year groups.",
      friend:
        "阿謙將自己張紙推埋嚟。你哋遮住個答案，只讀第一行假設，已經知道點解唔同。~Him slides over his notes. You cover both answers and read only the first assumptions. The difference is already there.",
      help: "你帶組嗰日，一位師妹將兩個分母圈起。「你話兩邊都啱，係咪要先講計邊班？」~At the session you promised to lead, a junior circles both denominators. “Before we say who’s right, which class are we counting?”",
    },
  },
  {
    item: "有摺痕嘅路線圖~A folded route map",
    clue: "「屋企」同「大學」之間有道摺痕。攤開睇，入面仲有個鉛筆畫嘅細圈。~A crease runs between “home” and “university”. Unfold it and there’s a tiny pencilled circle inside.",
    question: "多出嚟嗰四十分鐘，喺邊度？~Where do the extra forty minutes go?",
    replies: {
      study:
        "你對過時間，四十分鐘冇填錯。受訪同學喺問卷兩格之間寫多一格「細佬間小學」。~Your checks confirm the forty minutes. Between the survey’s two boxes, the respondent writes “my brother’s primary school”.",
      friend:
        "你陪佢行到小學門口。細佬入咗閘，佢先轉身：「好，而家先到我返學。」~You walk together to a primary school. Once the little boy is inside, your companion turns. “Right. Now my commute starts.”",
      rest: "第二朝你再望張圖，同學傳嚟一個校門位置。「我每日先送細佬，唔係行錯路。」~In the morning a school gate pin arrives. “I take my brother first. That extra distance wasn’t a wrong turn.”",
    },
  },
  {
    item: "被擦走嘅吸氣位~An erased breath mark",
    clue: "第一句對白前面有個細圈。拍檔話嗰度本來要吸一口氣，後來畀人擦走咗。~A small circle precedes the first line. Your partner says a breath was marked there, then erased.",
    question:
      "播返兩條聲軌，邊條似有人喺度？~Which take sounds like someone is there?",
    replies: {
      make: "你第一次入咪嗰口氣竟然留低咗。剪走再播，同一句突然似讀緊告示。~Your first breath survived the recording. Cut it and play the line again. Suddenly it sounds like a public notice.",
      study:
        "返本系之後，配音同學寄嚟兩條聲軌。你冇睇過拍攝，反而一聽就分到邊條有人喺度等答案。~Back in your department, two takes arrive. Without seeing the recording, you can hear which speaker was waiting for an answer.",
      friend:
        "放學見面，拍檔只播第一秒畀你聽。原來你哋鍾意嘅都係嗰口未開聲嘅氣。~After class your partner plays just the first second. You both picked the breath before the words.",
    },
  },
  {
    item: "師妹張參觀紙~A visitor’s question sheet",
    clue: "「讀呢科會做咩」下面，有一行細字：「如果我最鍾意嗰樣，原來好少做呢？」~Below “What will I do on this course?” she has added “What if the part I like hardly ever comes up?”",
    question:
      "師妹最想問嗰樣，你自己試過未？~Have you tried the part she cares about?",
    replies: {
      help: "你帶師妹行完整層樓，佢停喺你從來冇入過嘅房門前：「不如一齊問？」~At the end of your tour she stops at the one room you’ve never visited. “Shall we ask together?”",
      family:
        "食晚飯時你提起師妹條問題。家姐問：「你報之前，有冇人答過你？」第二朝你約返師妹。~Over dinner your sister asks who answered that question for you before you applied. In the morning you call the visitor back.",
      study:
        "你拎自己啱啱交嘅功課畀師妹睇。佢指住你用得最少嗰頁：「可唔可以講呢部分？」~You show her the assignment you just finished. She points to the page you used least. “Could you tell me about this bit?”",
    },
  },
  {
    item: "九張取餐飛~Nine collection slips",
    clue: "最後一張飛寫住九點十分。隔籬張尾班車時間表寫九點零五分。~The last slip says 9:10. The last shuttle on the timetable alongside leaves at 9:05.",
    question:
      "飯盒有人買，點解冇人攞？~Who paid for dinner but couldn’t collect it?",
    replies: {
      venture:
        "你畀咗錢嗰批宵夜仲暖，車已經開咗。一位同學隔住車窗舉起取餐飛。~Your paid-for trial batch is still warm when the shuttle leaves. A student holds their collection slip against the bus window.",
      preorder:
        "你將預訂時間排埋一齊，九個人原來分搭兩班車。廚師問你應該幾點留火。~Lining up the preorders reveals two different buses. The cook wants to know when to keep the stove on.",
      earn: "你收工有人工落袋，同車個同學就攞住張冇用到嘅取餐飛。「我畀咗錢，但等埋就冇車。」~You board after your paid shift. The student next to you has an unused meal slip. “I paid, but if I wait I miss this bus.”",
    },
  },
  {
    item: "最後一格借傘記錄~The last umbrella entry",
    clue: "最後三把傘同一分鐘還晒，簽名卻係三個人。~Three umbrellas came back in the same minute, under three different names.",
    question:
      "記錄齊晒，啲傘去咗邊？~If every return was logged, where are the umbrellas?",
    replies: {
      help: "你當值嗰朝，司機指住山下成排濕傘：「佢哋趕車，全部放咗喺我呢邊。」~On your promised shift the driver points to a row of wet umbrellas downhill. “They were rushing for my bus.”",
      make: "你帶新傘架上山，一把傘都冇得試。司機叫你搭一個站，山下有成排等緊。~You carry the new rack uphill and find nothing to test it with. The driver takes you one stop down to a whole row.",
      rest: "你早走嗰班巴士，最尾個位濕咗。第二朝你認得站頭嗰把係山頂櫃嘅傘。~On the bus you took home early, the back seat was wet. In the morning you recognise the umbrella at the stop as one from the hill.",
    },
  },
  {
    item: "得一格嘅作者欄~The single author box",
    clue: "表格底部寫住「壞咗請聯絡作者」。兩個名邊個寫喺前面，原來關乎邊個會接到電話。~The small print says to contact the author for repairs. Name order decides whose phone rings.",
    question: "有人要用件工具，會打畀邊個？~Who will the first user call?",
    replies: {
      friend:
        "拍檔坐低第一句係：「我下學期去實習。人哋打畀我，我未必聽到。」張表終於有咗另一個問題。~Your partner sits down. “I’m on placement next term. If they call me, I might not pick up.” The form now asks a different question.",
      make: "你嗰部分準時做好。第一個試用者望住冇寫低嘅另一半：「咁壞咗搵邊個？」~Your part is ready on time. The first user points to the uncredited half. “Who do I call if this breaks?”",
      study:
        "你溫完書先覆訊息。拍檔已經打好兩個聯絡方法，只係個欄位仍然得一行。~After revision you open the messages. Your partner has drafted two contact details, but the form still has just one line.",
    },
  },
  {
    item: "工枱旁嘅凳仔~A stool by the bench",
    clue: "張凳仔嘅高度啱啱望到枱面。客人一路企住，連自己盞燈點拆都睇唔到。~From the stool you can see the bench. Standing behind everyone, the lamp’s owner cannot see it being opened.",
    question:
      "下次壞燈，邊個會拎起螺絲批？~Who picks up the screwdriver next time?",
    replies: {
      earn: "你做完有薪嗰更，客人帶朋友返嚟。兩個人望住你，但枱面得一支螺絲批。~After your paid shift the customer returns with a friend. Both look to you. There is one screwdriver.",
      friend:
        "你教過嗰位一坐低就將凳仔讓畀朋友。「上次我坐呢度，今次你試。」~The person you taught offers the stool to a friend. “I sat here last time. Now you try.”",
      make: "你個示範品上面多咗個手指印。原來第一位客人啱啱用佢教朋友認零件。~There’s a fingerprint on your demonstration model. Your first customer has been using it to point the parts out to a friend.",
    },
  },
  {
    item: "兩張未劃位嘅戲飛~Two unassigned tickets",
    clue: "最後一排剩兩個位，一個靠走廊。阿澄想散場影招牌，阿謙想留到片尾字幕完。~Two back-row seats are left, one on the aisle. Ching wants to photograph the marquee afterwards. Him stays for every last credit.",
    question: "散場嗰陣，邊個會等你？~Who stays with you after the credits?",
    replies: {
      ching:
        "阿澄揀走廊位，手機已經開好相機。「散場幫我扶一扶道門？個舊招牌啱啱會著燈。」~Ching takes the aisle seat, camera ready. “Will you hold the door afterwards? That old sign lights up just then.”",
      him: "阿謙將中間個位留畀你。「字幕尾有句多謝，我想睇清楚個名。你陪唔陪我等？」~Him saves you the middle seat. “Someone is thanked right at the end. Will you wait while I read the name?”",
      rest: "第二朝你經過戲院，見到阿澄影嘅招牌相，下面係阿謙留低嘅片尾感想。你揀咗自己嘅一晚，亦仲可以覆佢哋。~Next morning Ching’s marquee photograph appears with Him’s note about the credits. Last night was yours. You can still write back.",
    },
  },
  {
    item: "差八個鐘嘅便條~A time-zone note",
    clue: "便條兩面都寫住「今晚」。將其中一面反轉，先發覺原來係另一個人嘅朝早。~Both sides of the note say “tonight”. Turn it over and it is somebody else’s morning.",
    question:
      "考試撞正朋友第一次上台，你點陪？~How will you be there when the show and your exam collide?",
    replies: {
      help: "你準時打過去，對面一片黑。朋友喺側台壓低把聲：「未開場，我得兩分鐘。」~You call on time. The screen is dark. Backstage your friend whispers, “Two minutes before I’m on.”",
      friend:
        "你錄低日常嗰段留言有回音。朋友聽完喺側台撳咗錄音，尾段傳嚟第一下掌聲。~Your voice letter gets a reply from backstage. Right at the end you can hear the first clap.",
      rest: "你瞓醒先收到訊息：「你尋晚叫我照上台。上咗喇。」你仲有時間喺考試前回一句。~You wake to a message. “You said I should go on even if you were asleep. I did.” There is time to reply before your exam.",
    },
  },
  {
    item: "舊校服袋~An old uniform pocket",
    clue: "校服摺得好平，得個口袋凸起一角。家姐冇掉，寫咗個問號喺紙箱。~The uniform is neatly folded except for one bulging pocket. Your sister marks the box with a question mark.",
    question:
      "個口袋入面，邊樣嘢值得搬走？~What in the pocket deserves a place in the new flat?",
    replies: {
      family:
        "你同家姐一齊打開個袋。細個畫嗰張屋企平面圖，仲標住兩個人各自想坐嘅窗邊位。~You open the pocket together. On your childhood floor plan both of you marked a favourite seat by the window.",
      earn: "拍攝收工，人工同一張相一齊入手機。家姐影低舊校服袋入面張平面圖：「你仲記唔記得？」~Your pay lands after the shoot along with a picture from your sister. She found the childhood floor plan. “Remember this?”",
      friend:
        "拍檔接咗半場，你趕得切返去。家姐已經揾到張圖，但留返最後一個摺位等你開。~Your partner covers half the shoot. When you arrive, your sister has found the plan and left the last fold for you.",
    },
  },
  {
    item: "飯盒底嘅膠紙~Tape under a lunchbox",
    clue: "盒蓋冇名，盒底貼住細細張膠紙，寫嘅唔係人名，係收工時間。~There is no name on the lid. Underneath, a strip of tape gives a shift-end time.",
    question:
      "雪櫃熄燈之後，仲有邊個未食飯？~Who still needs dinner after the lights go out?",
    replies: {
      help: "你夜晚返去當值，親眼見到有人拎住工作證嚟攞飯。個盒一直都有人等。~During the shift you promised, someone arrives wearing a work badge to collect the meal. The box did have an owner.",
      family:
        "屋企留畀你嗰碗飯仲熱。你諗起活動室個盒，第二朝見到夜更同學喺門口等開門。~Your dinner at home is still warm. Next morning a night-shift student is waiting outside the common room for theirs.",
      study:
        "你溫完書經過活動室，已經夜咗。日頭冇人認領個盒，嗰刻先有人嚟攞。~You pass after revising late. The box nobody claimed all afternoon is being collected now.",
    },
  },
  {
    item: "夾住車飛嘅議程~The agenda and bus ticket",
    clue: "議程最後一項係投票。夾住嗰張尾班車飛，時間早七分鐘。~Voting is last on the agenda. The last bus on the ticket leaves seven minutes earlier.",
    question:
      "差嗰一票，可唔可以坐住巴士投？~Can the missing vote come from the bus?",
    replies: {
      help: "你預早開會，兼職嗰位反而未收工。你望住議程，第一次將「投票」移上第一行。~You start early and the working student is still on shift. For the first time, you move “vote” to the top of the agenda.",
      friend:
        "你帶住早走同學段留言返嚟。到投票時，主席第一次聽到尾班車上面個聲音。~You bring back a commuter’s message. At the vote the chair finally hears someone on the last bus.",
      earn: "你留咗喺舖頭開工。投票截咗之後，群組先收到你張收工紙。~You keep your paid shift. Your clock-out slip reaches the group just after voting closes.",
    },
  },
  {
    item: "寫錯房號嘅蛋糕單~The cake delivery slip",
    clue: "收件名完全一樣，只有房號最後一個數字畀朱古力遮住。~The names are identical. A chocolate smear covers the last digit of the room number.",
    question:
      "邊位壽星其實想靜靜食？~Which birthday guest would rather skip the song?",
    replies: {
      friend:
        "食飯嗰陣朋友同你講，隔籬房嗰位都係今日生日，但一聽到唱歌就想匿。走廊已經開始數三聲。~Over dinner your friend tells you the other birthday guest hides when people sing. Out in the hall someone starts counting to three.",
      make: "你送上親手整嘅禮物，朋友細聲話：「可唔可以幫隔籬嗰個包埋一件？佢怕俾人唱歌。」~You hand over your gift. “Could you wrap a slice for next door too? They hate being sung to.”",
      family:
        "你返到屋企先見到朋友留嘅相。兩個同名嘅人分咗蛋糕，其中一份連蠟燭都冇點。~At home you see your friend’s picture. Two people with the same name have shared the cake. One slice has an unlit candle.",
    },
  },
  {
    item: "反字衫嘅領標~The reversed shirt label",
    clue: "件衫包喺膠袋入面，個字全部倒轉。對面玻璃門反而讀得出。~Every word reads backwards through the wrapping. Across the room, the reflection in the glass door reads perfectly.",
    question:
      "邊個會想要一件印反嘅衫？~Who would actually want a backwards shirt?",
    replies: {
      make: "你將新設計著上身對鏡。第一個想訂嘅同學指住反字：「可唔可以留返呢個版本？」~You try the design in a mirror. The first buyer points at the backwards text. “Could I keep this version?”",
      venture:
        "你出錢整嗰批樣辦擺埋一齊，有人淨係揀反字嗰件。後面已落訂嗰位就搖頭。~The samples you paid for go side by side. Someone picks the reversed shirt. A student who already paid shakes their head.",
      help: "你逐個覆已落訂嘅同學。第一個話攞去照鏡好玩，第二個只想要本來個款。~You contact the people you promised to follow up. One likes the mirror trick. The next wants exactly what they ordered.",
    },
  },
  {
    item: "場邊戰術板~The touchline board",
    clue: "白板畫滿箭嘴，左邊一小格乾乾淨淨，一筆都冇。~Arrows cover the board except for one clean patch down the left.",
    question:
      "下一次換人，左邊嗰格畀邊個試？~Who gets to try that space on the left?",
    replies: {
      make: "你喺場邊練嗰個轉身，啱啱好入到張圖左邊個空位。隊長將後備背心遞返畀你。~The turn you practised by the sideline fits the gap on the left. The captain hands back your bib.",
      friend:
        "你同隊友重睇三次，左邊都冇人走。隊友指住換人牌：「下次我幫你叫。」~You and a teammate replay it three times. Nobody runs left. “I’ll call it next time,” they say, pointing at the substitution board.",
      rest: "你休息完返嚟，張圖仲喺度。今次坐耐咗，一眼睇到大家三次都漏咗同一邊。~Fresh after your break, you look at the board again. From the bench you can see the same side was missed three times.",
    },
  },
  {
    item: "冇填歌名嘅點唱紙~A request with no song title",
    clue: "歌名嗰行係空嘅，下面只畫咗一長兩短三粒音。~The song-title line is blank. Under it are three notes, one long and two short.",
    question:
      "下一個打上嚟嘅人，會點唱嗰三粒音？~How will the next caller sing those three notes?",
    replies: {
      make: "你第一次播返錄音，電話即刻響。「我阿媽唔係咁唱㗎。」對方接住唱，副歌變咗。~You play your recording. A caller rings at once. “Mum sang it differently.” They sing on, and the chorus changes.",
      help: "你赴約做第二集，拍檔一開咪就有三個街坊打入嚟，每個都話自己嗰段先係副歌。~You turn up to co-host. Three neighbours call as soon as the mic opens, each with a different “correct” chorus.",
      rest: "你第二朝瞓醒，電話有三段街坊寄嚟嘅哼唱。戴住耳機聽，原來三個尾音都唔同。~After a full night’s sleep there are three humming recordings on your phone. In headphones, you hear three different endings.",
    },
  },
  {
    item: "摺凳底嘅星圖~The sky map under the chair",
    clue: "星圖有日期，冇畫方向。一轉張凳，同一粒星就似去咗另一邊。~The chart has a date but no compass mark. Turn the chair and the same star seems to change sides.",
    question:
      "隔住一層樓，大家睇到嘅係咪同一粒星？~Did the two floors see the same star?",
    replies: {
      friend:
        "你陪到雲散，見到一粒星。落到樓下，大家份圖畫喺另一個角。你哋將兩張圖轉到同一個方向。~You stay until a star appears. Downstairs it is drawn in another corner. Together you turn the charts to face the same way.",
      study:
        "你溫完測驗打開群組，一上一下兩張星圖。你喺兩張紙都加返方向，粒星終於對得上。~After revision you find maps from upstairs and downstairs. Adding a compass mark to both makes the star line up.",
      rest: "你提早走嗰班車經過山腳，收到樓上張星相。樓下同學就傳嚟三個星座故事畀你聽。~On the early bus, the rooftop group sends a star picture. Downstairs sends three constellation stories instead.",
    },
  },
  {
    item: "貼咗紅線嘅捲尺~The red mark on a tape measure",
    clue: "紅線係場地門闊。劇團架車嘅尾門，比條紅線窄一隻手掌。~The red line is the stage doorway. The community troupe’s van is a handspan narrower.",
    question:
      "散場之後，個舞台上唔上到車？~Will the set fit in the van after the show?",
    replies: {
      make: "你砌嗰塊景過到場門，去到貨車就卡住。你第一次諗，要唔要為下一班演員留一道接縫。~Your set clears the stage door and sticks at the van. For the first time you consider leaving a seam for the next cast.",
      help: "你應承咗散場幫手，劇團交畀你嘅第一樣嘢係條捲尺。「未拆之前，度一度架車先。」~You show up for the shift you promised and get handed the tape measure. “Before we take it apart, measure the van.”",
      earn: "你收工趕返嚟，其他人仲喺車尾度緊條紅線。你趕唔切睇戲，趕得切幫手抬。~You arrive after your shift. The others are still measuring the red line at the van. You missed the show but made it for the lift.",
    },
  },
  {
    item: "寄早咗嘅信封~The early envelope",
    clue: "信封有兩個日期，一個係今日嘅郵戳，另一個係你親手寫嘅學期尾。~The envelope carries two dates: today’s postmark and the end of term in your own writing.",
    question:
      "信提到嗰個人，而家喺邊？~Where is the person you mentioned in the letter?",
    replies: {
      make: "你重開擱低嘅作品檔，作者欄仲有嗰位同學嘅名。再見面時，佢拎住自己一直冇刪嗰份。~You reopen the unfinished project. Your classmate’s name is still in the credits. When you meet, they have kept their copy too.",
      family:
        "食飯時你讀咗信入面一句。家人記得你成日提嗰位同學，食完嗰餐你終於傳咗第一句訊息。~You read a line at dinner. Your family remembers the classmate you used to mention. Afterwards you send the first message.",
      study:
        "你清完欠交嗰份功課，手上終於有一晚空白。信提過嗰位同學啱啱覆：「我都保留咗個檔。」~You clear the overdue work and finally free an evening. The classmate from your letter replies. “I kept the file too.”",
    },
  },
];

export const watchInvitations = {
  help: "師傅留咗個位，等你帶相返嚟。~Mr Ho has kept a seat for you and the print.",
  make: "師傅想睇你影嗰線光。佢見到嘅同你一唔一樣？~Mr Ho wants to see your frame. Will he see what you saw?",
  rest: "家姐問：「何師傅而家開門前，仲會唔會對錶？」~Your sister asks, “Does Mr Ho still check his watch before he opens?”",
};

export function firstReply(run) {
  if (run.arc === 1 && run.version === 1) return null;
  const first = run.log[0];
  return first && threads[run.arc].replies[first.action];
}
