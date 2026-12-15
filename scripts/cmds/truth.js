const truthList = [
  "Tumar sobcheye boro secret ki jeta ekhono kauke boloni?",
  "Kokhono karo mobile chupichupi dekhecho? Ki peyechile?",
  "Tumar crush er nam bolo (ekhono thakle).",
  "Sobcheye oddhut shopno konta dekhecho?",
  "Konodin mithya bole paar peyecho? Ki niye?",
  "Groupe kar sathe sobcheye beshi adda dite bhalo lage?",
  "Tumar sobcheye osostikor muhurto konta?",
  "Kokhono kauke gopone stalk korecho?",
  "Prothom crush koto bochor boyose ar ke chilo?",
  "Konodin kauke block kore abar unblock korecho?",
  "Tumar sobcheye boro bhoy ki?",
  "Kokhono porikkhay nokol korecho?",
  "Sobcheye lojjajonok message konta pathiyecho?",
  "Konodin bhule karo nam bhul bolecho?",
  "Tumar phone e sobcheye beshi khola app konta?",
  "Kokhono like na diye scroll korecho karo poste?",
  "Sobcheye kharap gift konta peyecho?",
  "Konodin kauke gopone chobi tulecho?",
  "Tumar sobcheye pachonder khabar ki?",
  "Kokhono kauke 'ami byasto' bole eriye gecho?",
  "Prothom chumu kokhon ar kar sathe chilo (jodi hoye thake)?",
  "Konodin online e karo sathe bhuya ID diye kotha bolecho?",
  "Tumar sobcheye boro regret ki?",
  "Kokhono kauke date er jonno reject korecho?",
  "Sobcheye oddhut ovvash konta tomar?",
  "Konodin mithya ojuhat diye school/college e jaoni?",
  "Group er kar sathe sobcheye kom kotha bolo ar keno?",
  "Tumar phone e gopon album ache?",
  "Kokhono kauke stalk korecho social media te?",
  "Sobcheye lojjajonok gaan konta geyecho publicly?",
  "Konodin karo secret fansh korecho?",
  "Tumar sobcheye pachonder cinema/series ki?",
  "Kokhono kauke gopone pachondo korecho kintu boloni?",
  "Sobcheye kharap date oviggota konta?",
  "Konodin bhule kauke bhul name call korecho?",
  "Tumar sobcheye boro shopno ki?",
  "Kokhono kauke block kore abar message pathiyecho?",
  "Sobcheye oddhut khabar konta kheyacho?",
  "Konodin online e fake account baniyecho?",
  "Tumar sobcheye pachonder rong ki ar keno?",
  "Kokhono kauke 'ami ghumacchi' bole online theke gecho?",
  "Sobcheye lojjajonok story konta upload korecho?",
  "Konodin karo message delete korecho pore?",
  "Tumar sobcheye boro ohongkar ki?",
  "Kokhono kauke gopone gift pathiyecho?",
  "Sobcheye kharap haircut konta korecho?",
  "Konodin mithya bole kauke prothabito korecho?",
  "Tumar phone e sobcheye purono chobi konta?",
  "Kokhono kauke screenshot niye onnoke dekhiyecho?",
  "Sobcheye oddhut nam konta rekhecho pete?",
  "Konodin kauke 'ami tomake pachondo kori' bolecho bhule?",
  "Tumar sobcheye pachonder jayga kothay?",
  "Kokhono kauke unfollow kore abar follow korecho?",
  "Sobcheye lojjajonok voice note konta pathiyecho?",
  "Konodin karo status dekhe irsha hoyeche?",
  "Tumar sobcheye boro durbolota ki?",
  "Kokhono kauke mithya proshongsha korecho?",
  "Sobcheye kharap cinema konta dekhecho shesh porjonto?",
  "Konodin online e karo sathe jhogra korecho?",
  "Tumar sobcheye pachonder gaan ki ekhon?",
  "Kokhono kauke 'ami byasto' bole game khelecho?",
  "Sobcheye oddhut shopne ki dekhecho somprotiti?",
  "Konodin kauke gopone help korecho kintu krititto naoni?",
  "Tumar sobcheye boro bhoy konta rate?",
  "Kokhono kauke block list e rekhecho dirghodin?",
  "Sobcheye lojjajonok comment konta korecho?",
  "Konodin mithya bole baba-make kichu lukiyacho?",
  "Tumar sobcheye pachonder TV show ki?",
  "Kokhono kauke 'ami online e nei' bole online theke gecho?",
  "Sobcheye kharap photo konta tulecho nijer?",
  "Konodin karo sathe bhuya ojuhat diye meeting cancel korecho?",
  "Tumar sobcheye boro orjon ki e porjonto?",
  "Kokhono kauke gopone crush korecho groupe?",
  "Sobcheye oddhut ovvash konta tomar poribarer?",
  "Konodin kauke 'ami tomake miss kori' bolecho bhule?",
  "Tumar phone e sobcheye beshi search kora jinish ki?",
  "Kokhono kauke screen record korecho gopone?",
  "Sobcheye lojjajonok dance konta korecho?",
  "Konodin mithya bole kauke shahajjo korecho?",
  "Tumar sobcheye pachonder season konta?",
  "Kokhono kauke unfriend kore abar add korecho?",
  "Sobcheye kharap joke konta bolecho?",
  "Konodin karo message poreo reply daoni icchakrito bhabe?",
  "Tumar sobcheye boro secret talent ki?",
  "Kokhono kauke 'ami ghumacchi' bole onner sathe kotha bolecho?",
  "Sobcheye oddhut khabar combination konta kheyacho?",
  "Konodin kauke gopone support korecho online e?",
  "Tumar sobcheye pachonder rongin jinish ki?",
  "Kokhono kauke block kore abar unblock kore message pathiyecho?",
  "Sobcheye lojjajonok status konta diyecho?",
  "Konodin mithya bole kauke khushi korecho?",
  "Tumar sobcheye boro regret kon somporko niye?",
  "Kokhono kauke screenshot niye nijer kache rekhecho?",
  "Sobcheye kharap outfit konta porecho baire?",
  "Konodin karo sathe bhuya name kotha bolecho?",
  "Tumar sobcheye pachonder hobby ki?",
  "Kokhono kauke 'ami byasto' bole ghumiyecho?",
  "Sobcheye oddhut shopne kar sathe dekha hoyeche?",
  "Konodin kauke gopone help cheyecho kintu boloni?",
  "Tumar sobcheye boro bhoy kon samajik poristhitite?"
];

const finalTruths = [...new Set(truthList)].slice(0, 100);

const usedTruths = new Map();
const lastUse = new Map();
const COOLDOWN = 12 * 1000;

function getRandomTruth(threadID) {
  if (!usedTruths.has(threadID)) usedTruths.set(threadID, new Set());
  const used = usedTruths.get(threadID);

  if (used.size >= finalTruths.length) {
    used.clear();
  }

  let idx;
  let attempts = 0;
  do {
    idx = Math.floor(Math.random() * finalTruths.length);
    attempts++;
  } while (used.has(idx) && attempts < 50);

  used.add(idx);
  return finalTruths[idx];
}

function hasEmoji(text) {
  return /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2300}-\u{23FF}\u{2B50}\u{2764}\u{FE0F}\u{200D}\u{1FA00}-\u{1FAFF}]/u.test(text);
}

module.exports = {
  config: {
    name: "truth",
    aliases: ["t", "tr", "true"],
    version: "1.1.0",
    author: "ST | Custom",
    countDown: 5,
    role: 0,
    description: {
      en: "Truth questions (Banglish) for Truth or Dare. Trigger: T/tr/truth + emoji, or !truth"
    },
    category: "game",
    guide: {
      en: "{pn} — Get a random truth\nOr type: T 🔥 / tr ❤️ / truth 😂 (with any emoji)"
    }
  },

  ST: async function ({ message, event }) {
    const userID = event.senderID;
    const now = Date.now();
    if (lastUse.has(userID) && now - lastUse.get(userID) < COOLDOWN) {
      return;
    }
    lastUse.set(userID, now);

    const q = getRandomTruth(event.threadID);
    return message.reply(
      `🔴 𝗧𝗥𝗨𝗧𝗛 🔴\n━━━━━━━━━━━━━━\n${q}\n━━━━━━━━━━━━━━\n💡 Sotota sathe uttor dao!`
    );
  },

  onChat: async function ({ event, message }) {
    const body = (event.body || "").trim();
    if (!body) return;

    const isTrigger =
      /^(t|tr|truth)\b/i.test(body) &&
      (hasEmoji(body) || body.length <= 12);

    if (!isTrigger) return;
    if (body.split(/\s+/).length > 4) return;

    const userID = event.senderID;
    const now = Date.now();
    if (lastUse.has(userID) && now - lastUse.get(userID) < COOLDOWN) {
      return;
    }
    lastUse.set(userID, now);

    const q = getRandomTruth(event.threadID);
    return message.reply(
      `🔴 𝗧𝗥𝗨𝗧𝗛 🔴\n━━━━━━━━━━━━━━\n${q}\n━━━━━━━━━━━━━━\n💡 Sotota sathe uttor dao!`
    );
  }
};
