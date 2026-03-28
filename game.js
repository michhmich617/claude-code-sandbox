// Word list: common 5-letter words
const WORDS = [
  "about","above","abuse","actor","acute","admit","adopt","adult","after","again",
  "agent","agree","ahead","alarm","album","alert","alien","align","alive","alley",
  "allow","alone","along","alter","ample","angel","anger","angle","angry","anime",
  "ankle","annex","antic","apart","apple","apply","arena","argue","arise","armor",
  "array","aside","asset","atlas","attic","audio","audit","avoid","await","awake",
  "award","aware","badge","badly","baker","basic","basin","basis","batch","beach",
  "beard","beast","begin","being","below","bench","berry","birth","black","blade",
  "blame","bland","blank","blast","blaze","bleed","blend","bless","blind","block",
  "blood","bloom","blown","board","boast","bonus","boost","booth","bound","brain",
  "brand","brave","bread","break","breed","brick","bride","brief","bring","broad",
  "broke","brook","brush","buddy","build","bunch","burst","buyer","cabin","candy",
  "cargo","carry","catch","cater","cause","chain","chair","chalk","champ","chaos",
  "charm","chart","chase","cheap","check","cheek","cheer","chess","chest","chief",
  "child","chill","china","chord","chunk","civic","civil","claim","clash","class",
  "clean","clear","clerk","click","cliff","climb","cling","clock","clone","close",
  "cloth","cloud","coach","coast","color","comet","comic","coral","count","court",
  "cover","crack","craft","crane","crash","crazy","cream","crest","crime","crisp",
  "cross","crowd","crown","crude","crush","curve","cycle","daily","dance","death",
  "debug","decay","decor","decoy","delay","delta","dense","depot","depth","derby",
  "devil","diary","dirty","disco","ditch","dizzy","dodge","doubt","dough","draft",
  "drain","drama","drank","drape","drawn","dream","dress","dried","drift","drill",
  "drink","drive","drone","drops","drown","drunk","dryer","dying","eager","early",
  "earth","eaten","eight","elbow","elder","elect","elite","email","empty","enemy",
  "enjoy","enter","entry","equal","equip","error","essay","event","every","exact",
  "exams","exile","exist","extra","faint","fairy","faith","false","fancy","fatal",
  "fault","feast","fence","ferry","fever","fiber","field","fifth","fifty","fight",
  "final","first","fixed","flame","flash","flask","fleet","flesh","float","flood",
  "floor","flora","flour","fluid","flush","focal","focus","force","forge","forth",
  "forum","found","frame","frank","fraud","fresh","front","frost","fruit","fully",
  "fungi","gauge","ghost","giant","given","glass","gleam","glide","globe","gloom",
  "glory","gloss","glove","going","grace","grade","grain","grand","grant","graph",
  "grasp","grass","grave","great","greed","green","greet","grief","grind","groan",
  "groom","gross","group","grove","grown","guard","guess","guest","guide","guild",
  "guilt","guise","gummy","habit","happy","harsh","hasn","haste","hatch","haven",
  "heart","heavy","hence","herbs","hiker","hitch","hobby","honor","horse","hotel",
  "house","human","humor","hurry","hyper","ideal","image","imply","index","indie",
  "reign","inner","input","intro","irony","issue","ivory","japan","jelly","jewel",
  "joint","joker","judge","juice","juicy","jumbo","karma","kayak","khaki","knack",
  "kneel","knife","knock","known","label","labor","lance","large","laser","latch",
  "later","laugh","layer","learn","lease","leave","legal","lemon","level","light",
  "liked","limit","linen","liner","liver","local","lodge","logic","login","loose",
  "lover","lower","loyal","lunar","lunch","lying","lyric","magic","major","maker",
  "manor","maple","march","match","mayor","media","merit","metal","meter","midst",
  "might","miner","minor","minus","mixed","model","money","month","moral","motif",
  "motor","mount","mouse","mouth","movie","mural","music","naive","nerve","never",
  "newly","night","noble","noise","north","noted","novel","nurse","nylon","occur",
  "ocean","offer","often","olive","onset","opera","opted","orbit","order","organ",
  "other","ought","outer","outdo","owned","owner","oxide","ozone","paint","panel",
  "panic","paper","party","pasta","paste","patch","pause","peace","peach","pearl",
  "pedal","penny","phase","phone","photo","piano","piece","pilot","pinch","pitch",
  "pixel","pizza","place","plain","plane","plant","plate","plaza","plead","pluck",
  "plumb","plume","plump","plunge","point","polar","posed","pound","power","press",
  "price","pride","prime","prince","print","prior","prize","probe","prone","proof",
  "prose","proud","prove","proxy","pulse","punch","pupil","purse","queen","query",
  "quest","queue","quick","quiet","quota","quote","radar","radio","raise","rally",
  "range","rapid","ratio","reach","react","ready","realm","rebel","recon","refer",
  "relax","relay","renal","renew","repay","reply","rider","ridge","rifle","right",
  "rigid","risky","rival","river","robin","robot","rocky","rogue","roman","roost",
  "rough","round","route","royal","rugby","ruler","rumor","rural","sadly","saint",
  "salad","sauce","scale","scare","scene","scent","scope","score","scout","scrap",
  "sense","serve","setup","seven","shade","shaft","shake","shall","shame","shape",
  "share","shark","sharp","sheep","sheer","sheet","shelf","shell","shift","shine",
  "shirt","shock","shoot","shore","short","shout","sight","sigma","silly","since",
  "sixth","sixty","sized","skate","skill","skull","slate","slave","sleep","sleek",
  "slice","slide","slope","smart","smell","smile","smoke","snake","solar","solid",
  "solve","sorry","sound","south","space","spare","spark","speak","speed","spend",
  "spent","spice","spike","spine","split","spoke","spoon","sport","spray","squad",
  "stack","staff","stage","stain","stair","stake","stale","stall","stamp","stand",
  "stark","start","state","stave","stays","steak","steal","steam","steel","steep",
  "steer","stern","stick","stiff","still","stock","stone","stood","store","storm",
  "story","stout","stove","strip","stuck","study","stuff","style","sugar","suite",
  "super","surge","swamp","swear","sweat","sweep","sweet","swept","swift","swing",
  "sworn","table","taste","teach","tempo","tenth","theme","there","thick","thing",
  "think","third","those","three","threw","throw","thumb","tidal","tiger","tight",
  "timer","tired","title","toast","token","topic","torch","total","touch","tough",
  "towel","tower","toxic","trace","track","trade","trail","train","trait","trash",
  "treat","trend","trial","tribe","trick","tried","troop","truck","truly","trump",
  "trunk","trust","truth","tumor","tuner","twist","ultra","uncle","under","union",
  "unite","unity","until","upper","upset","urban","usage","usual","utter","vague",
  "valid","value","valve","vault","venue","verse","video","vigor","vinyl","viola",
  "viral","virus","visit","vital","vivid","vocal","vodka","voice","voter","waist",
  "waste","watch","water","weary","weave","weird","wheat","wheel","where","which",
  "while","white","whole","whose","wider","witch","women","world","worry","worse",
  "worst","worth","would","wound","wrath","write","wrong","wrote","yacht","yield",
  "young","youth","zebra"
];

// Valid guesses: includes WORDS plus extra accepted words
const VALID_GUESSES = new Set([
  ...WORDS,
  "aahed","aalii","abaci","aback","abaft","abase","abash","abate","abbey","abbot",
  "abeam","abhor","abide","abler","abode","abort","abyss","acerb","acids","acing",
  "acmes","acned","acorn","acres","acrid","acted","added","adder","addle","adept",
  "adieu","adios","adlib","admin","admix","adobe","adore","adorn","aegis","aeons",
  "affix","afire","afoot","afore","agave","agate","agave","agaze","aggie","agile",
  "aging","aglow","agony","aider","aided","aimed","aimer","aired","aisle","aitch",
  "algae","alibi","alien","allay","aloft","aloha","alpha","amass","amaze","amber",
  "amble","amino","amiss","amity","among","amour","andes","angst","annoy","anvil",
  "aorta","aphid","apple","arbor","ardor","argon","aroma","arose","arrow","arson",
  "artsy","ascii","ashen","ashes","askew","atoms","atone","augur","aunts","aural",
  "avail","avert","avian","avowed","axial","axion","axles","azure","babel","badge",
  "bagel","baggy","baits","baked","balls","banal","bands","bangs","banjo","banks",
  "barge","baron","bars","bases","baste","baton","bathe","batty","beads","beaks",
  "beams","beans","bears","beats","beech","beers","beets","began","begun","beige",
  "bells","belly","belts","bends","bikes","bills","binds","bingo","biome","birch",
  "birds","bites","blare","bleat","blimp","bliss","blitz","bloat","blobs","blogs",
  "bloke","blond","blots","blown","blows","blues","bluff","blunt","blurb","blurs",
  "blurt","blush","boats","bogus","bolts","bombs","bonds","bones","books","booms",
  "boots","bored","borax","borne","boron","bossy","botch","bowed","bowel","bowls",
  "boxer","boxes","boyar","brace","brags","braid","brake","brand","brash","brass",
  "brawl","brawn","bread","briar","bribe","bride","brine","brink","briny","brisk",
  "brits","broil","bronx","brood","broth","brown","brows","brunt","brush","brute",
  "bucks","budge","buggy","bugle","bulbs","bulge","bulky","bully","bumps","bumpy",
  "bunks","bunny","buoys","burns","burps","burro","burrs","burst","buses","bushy",
  "butts","buyer","bylaw","bytes","cabal","cable","cadet","cadre","caged","cages",
  "cairn","cakes","calls","calms","camel","cameo","camps","canal","canes","canoe",
  "canon","caper","cards","cared","cares","cargo","carol","carve","cases","catch",
  "caulk","caves","cease","cedar","cells","cents","chafe","chaff","chain","chant",
  "chaps","chard","charm","chars","chasm","chewy","chick","chide","chili","chimp",
  "china","chips","choke","chord","chore","chose","churn","cider","cigar","cinch",
  "cited","cites","clack","clads","clamp","clams","clang","clank","clans","claps",
  "clasp","claws","clays","clips","cloak","clomp","close","clots","clown","clubs",
  "cluck","clued","clues","clump","clung","coals","cobra","cocoa","coils","coins",
  "cokes","colds","colon","colts","combo","comes","comet","comfy","comma","condo",
  "cones","cooks","coped","copes","copse","cords","cores","corgi","corps","couch",
  "cough","could","coupe","coups","coves","cower","cowls","crabs","crate","crave",
  "crawl","craze","creak","creep","crews","cribs","crick","crops","cruel","crumb",
  "crux","crypt","cubed","cubes","cubic","cupid","curds","cured","cures","curly",
  "curry","curse","curvy","cyber","cynic","daddy","daffy","dally","dames","damns",
  "damps","dandy","dared","dares","darks","darns","darts","dated","dates","datum",
  "dawns","deals","dealt","deans","debit","decal","deeds","delay","denim","dense",
  "dents","desks","deter","deuce","dials","diary","diets","digit","dimly","dimes",
  "dined","diner","disco","discs","dives","dizzy","docks","dodge","doing","dolls",
  "domes","donor","donut","dooms","doors","dopey","doses","dotes","dotty","douse",
  "doves","downs","downy","dozed","dozen","dozer","drags","drains","drape","drawl",
  "draws","dread","dried","drier","drily","droit","drool","droop","drops","dross",
  "drove","drugs","drums","drung","dryly","ducks","duels","duets","dully","dummy",
  "dumps","dumpy","dunes","dunks","duped","dupes","dusty","dwarf","dwell","dying",
  "eagle","eared","earls","earns","eased","easel","eaten","eater","eaves","ebbed",
  "ebony","edged","edges","edict","edits","eerie","egged","eight","elder","elfin",
  "elide","elite","elope","elude","elves","embed","ember","emcee","emits","emote",
  "ended","endow","enema","enemy","enfin","enjoy","ennui","enrage","ensue","envoy",
  "epoch","equip","erase","erode","erred","erupt","essay","ethic","etude","evade",
  "exalt","excel","exert","exile","expat","expel","exude","fable","faced","faces",
  "facts","faded","fades","fails","faked","faker","fakes","falls","false","famed",
  "fames","fangs","farce","farms","fatal","fatty","fauna","favors","feast","feats",
  "feign","fella","felon","femur","fends","feral","ferry","fetch","fetid","fetus",
  "feud","fever","fewer","fiber","fibre","fiery","figs","filed","files","fills",
  "filmy","films","filth","final","finch","finds","fined","finer","fines","fired",
  "fires","firms","first","fishy","fists","fixed","fixer","fixes","fizzy","fjord",
  "flack","flags","flair","flake","flaky","flame","flank","flaps","flare","flash",
  "flask","flats","flaws","fleas","fleck","flees","fleet","flick","flier","flies",
  "fling","flint","flips","flirt","float","flock","flogs","flood","flops","flora",
  "floss","flour","flows","flubs","fluff","fluid","fluke","flung","flunk","flush",
  "flute","foams","foamy","focal","foils","folds","folio","folks","folly","fonts",
  "foods","fools","foray","force","forge","forgo","forge","forks","forms","forte",
  "forts","forty","forum","fossil","fouls","found","foxes","foyer","frail","frame",
  "frank","frays","freak","freed","fresh","friar","fries","frill","frisk","fritz",
  "frizz","frock","frogs","front","froth","froze","frugal","fruit","frump","fuels",
  "fully","fumes","funds","funky","funny","furry","fused","fuses","fussy","futile",
  "fuzzy","gaily","gains","gaits","gales","games","gamma","gangs","gapes","garbs",
  "gases","gasps","gates","gauge","gaunt","gauze","gauzy","gavel","gazer","gears",
  "gecko","geese","genes","genie","genre","genus","germs","getup","giddy","gifts",
  "gilds","gills","given","giver","gives","gizmo","glade","gland","glare","glass",
  "glaze","gleam","glean","glide","glint","glitz","gloat","globe","gloom","glory",
  "gloss","glove","glows","glued","glues","glyph","gnarly","gnash","gnome","goads",
  "goals","goats","godly","going","golds","golfs","goner","gongs","goods","gooey",
  "goofs","goofy","goose","gorge","gory","gouge","gourd","gowns","grabs","grace",
  "grade","graft","grail","grain","grams","grand","grape","graph","grasp","grass",
  "grate","grave","gravy","grays","graze","great","greed","greek","green","greet",
  "grief","grill","grime","grimy","grind","grins","gripe","grips","groan","groin",
  "groom","grope","gross","grotto","group","grout","grove","growl","grown","grows",
  "grubs","gruel","gruff","grump","grunt","guava","guess","guest","guide","guild",
  "guilt","guise","gulch","gulls","gulps","gummy","guppy","gusts","gusty","gutter"
]);

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

let targetWord;
let currentRow = 0;
let currentTile = 0;
let gameOver = false;
let board = [];

function init() {
  targetWord = WORDS[Math.floor(Math.random() * WORDS.length)].toUpperCase();
  currentRow = 0;
  currentTile = 0;
  gameOver = false;
  board = Array.from({ length: MAX_GUESSES }, () => Array(WORD_LENGTH).fill(""));

  createBoard();
  createKeyboard();
}

function createBoard() {
  const boardEl = document.getElementById("board");
  boardEl.innerHTML = "";
  for (let r = 0; r < MAX_GUESSES; r++) {
    const row = document.createElement("div");
    row.classList.add("row");
    row.id = `row-${r}`;
    for (let c = 0; c < WORD_LENGTH; c++) {
      const tile = document.createElement("div");
      tile.classList.add("tile");
      tile.id = `tile-${r}-${c}`;
      row.appendChild(tile);
    }
    boardEl.appendChild(row);
  }
}

function createKeyboard() {
  const keyboardEl = document.getElementById("keyboard");
  keyboardEl.innerHTML = "";
  const rows = [
    ["Q","W","E","R","T","Y","U","I","O","P"],
    ["A","S","D","F","G","H","J","K","L"],
    ["Enter","Z","X","C","V","B","N","M","←"]
  ];

  rows.forEach(row => {
    const rowEl = document.createElement("div");
    rowEl.classList.add("keyboard-row");
    row.forEach(key => {
      const btn = document.createElement("button");
      btn.classList.add("key");
      btn.textContent = key;
      btn.id = `key-${key}`;
      if (key === "Enter" || key === "←") btn.classList.add("wide");
      btn.addEventListener("click", () => handleKey(key));
      rowEl.appendChild(btn);
    });
    keyboardEl.appendChild(rowEl);
  });
}

function handleKey(key) {
  if (gameOver) return;

  if (key === "Enter") {
    submitGuess();
  } else if (key === "←" || key === "Backspace") {
    deleteLetter();
  } else if (/^[A-Z]$/i.test(key) && currentTile < WORD_LENGTH) {
    addLetter(key.toUpperCase());
  }
}

function addLetter(letter) {
  board[currentRow][currentTile] = letter;
  const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
  tile.textContent = letter;
  tile.setAttribute("data-letter", letter);
  tile.classList.add("pop");
  setTimeout(() => tile.classList.remove("pop"), 100);
  currentTile++;
}

function deleteLetter() {
  if (currentTile === 0) return;
  currentTile--;
  board[currentRow][currentTile] = "";
  const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
  tile.textContent = "";
  tile.removeAttribute("data-letter");
}

function submitGuess() {
  if (currentTile < WORD_LENGTH) {
    showToast("Not enough letters");
    shakeRow(currentRow);
    return;
  }

  const guess = board[currentRow].join("").toLowerCase();

  if (!VALID_GUESSES.has(guess)) {
    showToast("Not in word list");
    shakeRow(currentRow);
    return;
  }

  const result = evaluateGuess(guess.toUpperCase(), targetWord);
  revealRow(currentRow, result, () => {
    updateKeyboard(guess.toUpperCase(), result);

    if (guess.toUpperCase() === targetWord) {
      gameOver = true;
      const row = document.getElementById(`row-${currentRow}`);
      setTimeout(() => row.classList.add("bounce"), 100);
      const messages = ["Genius!", "Magnificent!", "Impressive!", "Splendid!", "Great!", "Phew!"];
      setTimeout(() => showToast(messages[currentRow]), 500);
      setTimeout(() => showModal(true), 1800);
      saveStats(true, currentRow + 1);
    } else if (currentRow === MAX_GUESSES - 1) {
      gameOver = true;
      setTimeout(() => showToast(targetWord, 3000), 500);
      setTimeout(() => showModal(false), 2000);
      saveStats(false, null);
    }

    currentRow++;
    currentTile = 0;
  });
}

function evaluateGuess(guess, target) {
  const result = Array(WORD_LENGTH).fill("absent");
  const targetLetters = target.split("");
  const guessLetters = guess.split("");

  // First pass: correct positions
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = "correct";
      targetLetters[i] = null;
      guessLetters[i] = null;
    }
  }

  // Second pass: present but wrong position
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessLetters[i] === null) continue;
    const idx = targetLetters.indexOf(guessLetters[i]);
    if (idx !== -1) {
      result[i] = "present";
      targetLetters[idx] = null;
    }
  }

  return result;
}

function revealRow(row, result, callback) {
  const tiles = document.querySelectorAll(`#row-${row} .tile`);
  tiles.forEach((tile, i) => {
    setTimeout(() => {
      tile.classList.add("flip");
      setTimeout(() => {
        tile.classList.add(result[i]);
      }, 250);
    }, i * 300);
  });
  setTimeout(callback, WORD_LENGTH * 300 + 300);
}

function updateKeyboard(guess, result) {
  const priority = { correct: 3, present: 2, absent: 1 };
  for (let i = 0; i < WORD_LENGTH; i++) {
    const letter = guess[i];
    const key = document.getElementById(`key-${letter}`);
    if (!key) continue;
    const current = key.classList.contains("correct") ? 3
      : key.classList.contains("present") ? 2
      : key.classList.contains("absent") ? 1
      : 0;
    if (priority[result[i]] > current) {
      key.classList.remove("correct", "present", "absent");
      key.classList.add(result[i]);
    }
  }
}

function shakeRow(row) {
  const tiles = document.querySelectorAll(`#row-${row} .tile`);
  tiles.forEach(tile => {
    tile.classList.add("shake");
    setTimeout(() => tile.classList.remove("shake"), 500);
  });
}

function showToast(message, duration = 1500) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.classList.add("toast");
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Stats
function loadStats() {
  const defaults = { played: 0, wins: 0, streak: 0, maxStreak: 0, distribution: [0,0,0,0,0,0] };
  try {
    return JSON.parse(localStorage.getItem("wordle-stats")) || defaults;
  } catch {
    return defaults;
  }
}

function saveStats(won, guessCount) {
  const stats = loadStats();
  stats.played++;
  if (won) {
    stats.wins++;
    stats.streak++;
    stats.maxStreak = Math.max(stats.maxStreak, stats.streak);
    stats.distribution[guessCount - 1]++;
  } else {
    stats.streak = 0;
  }
  localStorage.setItem("wordle-stats", JSON.stringify(stats));
}

// Modal
function showModal(won) {
  const stats = loadStats();
  document.getElementById("modal-title").textContent = won ? "You Win!" : "Game Over";
  document.getElementById("modal-message").textContent = won
    ? `You got it in ${currentRow + 1} guess${currentRow + 1 === 1 ? "" : "es"}!`
    : `The word was ${targetWord}`;

  document.getElementById("stat-played").textContent = stats.played;
  document.getElementById("stat-win-pct").textContent = stats.played
    ? Math.round((stats.wins / stats.played) * 100) : 0;
  document.getElementById("stat-streak").textContent = stats.streak;
  document.getElementById("stat-max-streak").textContent = stats.maxStreak;

  const barsEl = document.getElementById("distribution-bars");
  barsEl.innerHTML = "";
  const maxVal = Math.max(...stats.distribution, 1);
  stats.distribution.forEach((count, i) => {
    const row = document.createElement("div");
    row.classList.add("dist-row");
    const label = document.createElement("span");
    label.classList.add("label");
    label.textContent = i + 1;
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.width = `${Math.max((count / maxVal) * 100, 8)}%`;
    bar.textContent = count;
    if (won && i === currentRow) bar.classList.add("highlight");
    row.appendChild(label);
    row.appendChild(bar);
    barsEl.appendChild(row);
  });

  document.getElementById("modal-overlay").classList.remove("hidden");
}

function hideModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

document.getElementById("modal-close").addEventListener("click", hideModal);
document.getElementById("play-again").addEventListener("click", () => {
  hideModal();
  init();
});

// Keyboard input
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Enter") handleKey("Enter");
  else if (e.key === "Backspace") handleKey("←");
  else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
});

// Start the game
init();
