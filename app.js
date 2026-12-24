'use strict';
/* TEAS + HESI: a game-based exam practice quiz, flashcards and study
   reference. Plain JavaScript, no dependencies. Data-driven from
   window.QUIZ_DATA (data.js assembles the content, reference and
   taxonomy files). Progress is keyed by stable question and card
   identifiers, so adding questions later never wipes a save.

   TEAS and HESI are separate modes with their real structure: ATI
   TEAS sections and subcategories with published counts and clocks
   scaled honestly to our bank; Elsevier HESI subject areas with no
   invented counts, study topics instead of a fake blueprint, and a
   clearly labelled suggested pace. St. Philip's Generic nursing AAS
   requires the TEAS at 70 percent overall composite, so TEAS leads.

   Engine patterns (levels, streaks, shop, power-ups, backup codes,
   why-wrong teaching, tappable definitions with a leak guard) follow
   Amadou's earlier quiz sites, rebuilt here with an original "dawn
   library, exam morning" identity: deep burgundy wine, cream paper,
   sky, mint and coral, ruled pages and bookmark ribbons. No gold. */
(function (root) {

  var SAVE_KEY = 'teas-hesi-quiz-save-v1';
  var BACKUP_MARKER = 'teas-hesi-quiz-backup-v1';
  var XP_CORRECT = 10, XP_WRONG = 2, COINS_PER_CORRECT = 5;
  var EXCHANGE_XP = 5;              /* 5 spendable experience points = 1 coin */
  var CHALLENGE_BONUS_COINS = 10;
  var COIN_RUSH_COINS = 4, COIN_RUSH_CORRECT = 5;   /* 20 coins at most */
  var XP_BOOST_QUESTIONS = 5;
  var HISTORY_LIMIT = 60;

  /* ================= levels, streaks, dates ================= */
  function int(v, fallback) {
    var n = Math.floor(Number(v));
    return isFinite(n) && n > 0 ? n : (fallback || 0);
  }
  function streakBonus(streak) {
    if (streak >= 10) return 10;
    if (streak >= 5) return 5;
    if (streak >= 3) return 3;
    return 0;
  }
  function streakMilestoneCoins(streak) {
    if (streak === 5) return 5;
    if (streak >= 10 && streak % 10 === 0) return 10;
    return 0;
  }
  /* Level n to n+1 takes 100 + (n-1)*50 lifetime experience points.
     Lifetime points never decrease, so spending can never lower a level. */
  function xpForNextLevel(level) { return 100 + (level - 1) * 50; }
  function levelInfo(lifetimeXP) {
    var xp = int(lifetimeXP), level = 1, floor = 0;
    while (xp >= floor + xpForNextLevel(level)) { floor += xpForNextLevel(level); level++; }
    var need = xpForNextLevel(level);
    return { level: level, intoLevel: xp - floor, needForNext: need,
             remaining: floor + need - xp, fraction: need ? (xp - floor) / need : 0 };
  }
  function localDateStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
           String(d.getDate()).padStart(2, '0');
  }
  function previousDateStr(dateStr) {
    var p = String(dateStr).split('-').map(Number);
    return localDateStr(new Date(p[0], p[1] - 1, p[2] - 1));
  }
  function updateDailyStreak(save, today) {
    today = today || localDateStr();
    if (save.lastPlayDate === today) return save;
    save.dailyStreak = save.lastPlayDate === previousDateStr(today) ? save.dailyStreak + 1 : 1;
    save.lastPlayDate = today;
    return save;
  }
  function effectiveDailyStreak(save, today) {
    today = today || localDateStr();
    return (save.lastPlayDate === today || save.lastPlayDate === previousDateStr(today))
      ? save.dailyStreak : 0;
  }

  /* ================= shop catalogue =================
     "Dawn library, exam morning": deep burgundy wine, cream paper,
     sky, mint and coral. Cosmetics only, fixed prices, no
     real money and no random boxes. Row shape:
     [id, name, price, rarity, main colour, second colour, art]
     Economy, from a streak of 0 with no boosts: a correct answer pays
     5 coins; finishing a round of 5 or more pays 10 + 2 per full 5
     questions; a perfect round of 5 or more adds 10. So a Quick 10 at
     7 of 10 pays at least 35 + 14 = 49 coins (more with streak
     milestones), and a perfect Quick 10 pays 89 coins. Paid cosmetics
     start at 25 coins and power-ups at 12, so one normal session always
     affords something meaningful. Spendable experience points can also
     be exchanged at 5 for 1 coin. Flashcards never pay coins. */
  var SLOT_LABELS = {
    top: 'Hoodies and sweaters', bottom: 'Trousers', coat: 'Jackets and layers',
    head: 'Caps and beanies', accessory: 'Study kit', shoes: 'Shoes',
    bag: 'Bags', background: 'Library scenes', effect: 'Auras and effects',
    theme: 'Themes'
  };
  var CATALOGUE = {
    top: [
      ['top-wine','Burgundy hoodie',0,'Common','#6b2d40','#f3e5cb','plain'],
      ['top-sky','Sky blue hoodie',25,'Common','#3d6f92','#d7eefb','plain'],
      ['top-mint','Mint sweater',35,'Common','#2f7d66','#d2f5e4','trim'],
      ['top-cream','Cream paper sweater',40,'Common','#cdb894','#6b2d40','trim'],
      ['top-coral','Coral exam-morning hoodie',65,'Uncommon','#b8503e','#ffe0d2','trim'],
      ['top-graph','Graph line hoodie',85,'Uncommon','#381522','#8ec9e8','pulse'],
      ['top-ruled','Ruled notebook sweater',130,'Rare','#542334','#f3e5cb','geo'],
      ['top-dawn','Dawn over campus hoodie',170,'Rare','#7a3442','#ffb59d','dawn'],
      ['top-check','Answer sheet hoodie',250,'Epic','#2a0b16','#8fe0bd','monitor'],
      ['top-honours','Exam day honours sweater',380,'Legendary','#542334','#f3e5cb','honours']
    ],
    bottom: [
      ['bottom-ink','Ink navy trousers',0,'Common','#2e3448','#8ec9e8','plain'],
      ['bottom-wine','Wine joggers',25,'Common','#542334','#f3e5cb','plain'],
      ['bottom-stone','Stone trousers',35,'Common','#6f6258','#f3e5cb','plain'],
      ['bottom-mint','Mint cargo trousers',45,'Common','#276552','#d2f5e4','cargo'],
      ['bottom-sky','Sky cargo trousers',70,'Uncommon','#315a78','#d7eefb','cargo'],
      ['bottom-piped','Coral piped joggers',110,'Rare','#381522','#ff9a82','piped'],
      ['bottom-ruled','Notebook grid trousers',180,'Rare','#451827','#f3e5cb','geo'],
      ['bottom-honours','Exam day honours trousers',270,'Epic','#542334','#f3e5cb','honours']
    ],
    coat: [
      ['coat-none','No jacket or layer',0,'Common','#000000','#000000','none'],
      ['coat-cream','Cream long cardigan',60,'Uncommon','#e8d5b4','#7a3442','lab'],
      ['coat-vest','Wine fleece vest',80,'Uncommon','#542334','#ffb59d','vest'],
      ['coat-sky','Sky study jacket',130,'Rare','#315a78','#ff9a82','jacket'],
      ['coat-coral','Coral trimmed cardigan',190,'Rare','#f0dcc8','#b8503e','lab'],
      ['coat-honours','Library honours coat',300,'Epic','#e8d5b4','#2f7d66','senior']
    ],
    head: [
      ['head-none','No headwear',0,'Common','#000000','#000000','none'],
      ['head-wine','Burgundy beanie',25,'Common','#6b2d40','#f3e5cb','cap'],
      ['head-sky','Sky cap',35,'Common','#3d6f92','#d7eefb','cap'],
      ['head-band','Mint headband',45,'Common','#2f7d66','#ffffff','band'],
      ['head-ruled','Notebook grid beanie',90,'Uncommon','#542334','#f3e5cb','geocap'],
      ['head-coral','Coral cap',140,'Rare','#b8503e','#ffe0d2','cap'],
      ['head-graph','Graph line cap',220,'Epic','#2a0b16','#8ec9e8','pulsecap'],
      ['head-honours','Exam day honours cap',340,'Legendary','#542334','#f3e5cb','honourscap']
    ],
    accessory: [
      ['kit-id','Student ID card',0,'Common','#f8edd8','#7a3442','badge'],
      ['kit-headphones','Wine headphones',40,'Common','#6b2d40','#d8c8bd','steth'],
      ['kit-sky','Sky headphones',70,'Uncommon','#3d6f92','#e6ded2','steth'],
      ['kit-pens','ID card and pencils',90,'Uncommon','#ff9a82','#7a3442','pens'],
      ['kit-mint','Mint headphones and ID',140,'Rare','#2f7d66','#f8edd8','both'],
      ['kit-notebook','Ruled study notebook',180,'Rare','#7a4a3a','#f8edd8','clipboard'],
      ['kit-focus','Focus headphones',260,'Epic','#2a0b16','#8fe0bd','both'],
      ['kit-exam','Full exam morning kit',380,'Legendary','#542334','#f3e5cb','mentor']
    ],
    shoes: [
      ['shoes-cream','Cream trainers',0,'Common','#e8dcc8','#7a3442','plain'],
      ['shoes-mint','Mint trainers',30,'Common','#2f7d66','#ffffff','plain'],
      ['shoes-coral','Coral trainers',40,'Common','#b8503e','#ffffff','plain'],
      ['shoes-sky','Sky cushioned trainers',65,'Uncommon','#3d6f92','#d7eefb','cushion'],
      ['shoes-paper','Paper cushioned trainers',95,'Uncommon','#a98d6e','#f8edd8','cushion'],
      ['shoes-ruled','Notebook grid trainers',150,'Rare','#542334','#f3e5cb','geo'],
      ['shoes-graph','Graph line trainers',230,'Epic','#2a0b16','#8ec9e8','pulse'],
      ['shoes-honours','Exam day honours trainers',340,'Legendary','#542334','#f3e5cb','honours']
    ],
    bag: [
      ['bag-none','No bag',0,'Common','#000000','#000000','none'],
      ['bag-tote','Canvas library tote',35,'Common','#d9c2a8','#7a3442','tote'],
      ['bag-pack','Burgundy backpack',60,'Uncommon','#542334','#ffb59d','pack'],
      ['bag-satchel','Leather book satchel',95,'Uncommon','#6b4a2f','#d9c2a8','satchel'],
      ['bag-sky','Sky backpack',150,'Rare','#315a78','#d7eefb','pack'],
      ['bag-ruled','Notebook grid backpack',210,'Epic','#542334','#f3e5cb','geopack'],
      ['bag-honours','Exam day honours satchel',320,'Legendary','#381522','#f3e5cb','satchel']
    ],
    background: [
      ['bg-library','Dawn library shelves',0,'Common','#542334','#ffb59d','library'],
      ['bg-desk','Study desk and timer',45,'Common','#451827','#8ec9e8','desk'],
      ['bg-window','Tall library windows',75,'Uncommon','#381522','#8fe0bd','window'],
      ['bg-science','Science bench',110,'Rare','#3a2a33','#8ec9e8','science'],
      ['bg-garden','Campus garden at dawn',150,'Rare','#24382f','#8fe0bd','garden'],
      ['bg-dawn','Exam morning sunrise',200,'Epic','#6b2d40','#ffb59d','dawn'],
      ['bg-campus','Campus before the exam',280,'Epic','#2a0b16','#8ec9e8','campus'],
      ['bg-hall','Reading hall arches',400,'Legendary','#451827','#ff9a82','hall']
    ],
    effect: [
      ['fx-spark','Coral sparks',0,'Common','#ff9a82','#8ec9e8','spark'],
      ['fx-rings','Sky rings',30,'Common','#8ec9e8','#8fe0bd','rings'],
      ['fx-burst','Paper burst',50,'Uncommon','#f3e5cb','#ff9a82','burst'],
      ['fx-confetti','Bookmark confetti',85,'Uncommon','#f3e5cb','#ff9a82','confetti'],
      ['fx-grid','Notebook grid confetti',140,'Rare','#8fe0bd','#f3e5cb','geo'],
      ['fx-graph','Rising graph line',210,'Epic','#8ec9e8','#8fe0bd','pulse'],
      ['fx-stars','Honours stars',320,'Legendary','#f3e5cb','#ff9a82','stars']
    ],
    theme: [
      ['theme-wine','Dawn library wine',0,'Common','#ff9a82','#8ec9e8','wine'],
      ['theme-mint','Mint reading lamp',60,'Uncommon','#8fe0bd','#f3e5cb','mint'],
      ['theme-coral','Coral exam morning',90,'Uncommon','#ffb59d','#8ec9e8','coral'],
      ['theme-paper','Cream paper',130,'Rare','#f3e5cb','#8ec9e8','paper'],
      ['theme-sky','Sky window light',190,'Rare','#8ec9e8','#ff9a82','sky'],
      ['theme-dawn','Sunrise before the exam',280,'Epic','#ffb59d','#8fe0bd','dawn']
    ]
  };
  var SHOP_ITEMS = [], ITEM_BY_ID = {}, DEFAULT_EQUIPPED = {};
  Object.keys(CATALOGUE).forEach(function (slot) {
    CATALOGUE[slot].forEach(function (r, i) {
      var item = { slot: slot, id: r[0], name: r[1], price: r[2], rarity: r[3],
                   c1: r[4], c2: r[5], art: r[6] };
      SHOP_ITEMS.push(item); ITEM_BY_ID[item.id] = item;
      if (i === 0) DEFAULT_EQUIPPED[slot] = item.id;
    });
  });
  function freeItemIds() {
    return SHOP_ITEMS.filter(function (i) { return i.price === 0; }).map(function (i) { return i.id; });
  }
  function exchangeXP(save, amount) {
    var balance = int(save.spendableXP);
    var want = amount === 'all' ? balance : Math.floor(Number(amount));
    if (!isFinite(want) || want <= 0) return { ok: false, reason: 'amount', xp: 0, coins: 0 };
    if (want > balance) return { ok: false, reason: 'xp', need: want - balance, xp: 0, coins: 0 };
    var blocks = Math.floor(want / EXCHANGE_XP);
    if (blocks <= 0) return { ok: false, reason: 'xp', need: EXCHANGE_XP - balance, xp: 0, coins: 0 };
    save.spendableXP = balance - blocks * EXCHANGE_XP;
    save.coins = int(save.coins) + blocks;
    return { ok: true, xp: blocks * EXCHANGE_XP, coins: blocks };
  }
  function buyItem(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    if (save.ownedItems.indexOf(id) >= 0) return { ok: false, reason: 'owned', item: item };
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.ownedItems.push(id);
    save.equipped[item.slot] = id;
    return { ok: true, item: item };
  }
  function toggleEquip(save, id) {
    var item = ITEM_BY_ID[id];
    if (!item || save.ownedItems.indexOf(id) < 0) return { ok: false, reason: 'unowned' };
    if (save.equipped[item.slot] === id && DEFAULT_EQUIPPED[item.slot] !== id) {
      save.equipped[item.slot] = DEFAULT_EQUIPPED[item.slot];
      return { ok: true, equipped: false, item: item };
    }
    save.equipped[item.slot] = id;
    return { ok: true, equipped: true, item: item };
  }

  /* ================= power-ups =================
     Deterministic study helpers. No timer, no opponent, nothing staked:
     the challenge never takes coins or points you already own, a wrong
     answer simply pays nothing for that question and uses the item up.
     One experience point multiplier at a time; one choice-removing
     helper per question; Second Chance catches a wrong attempt before
     Streak Shield ever matters. */
  var POWER_UPS = [
    { id: 'double-xp', name: 'Double experience points', price: 15, icon: '×2',
      short: 'Double points, next question',
      desc: 'Doubles the experience points from your next answered question, right or wrong.',
      earned: 'Reach a streak of 15.' },
    { id: 'challenge', name: 'Exam Morning Challenge', price: 20, icon: '×3',
      short: 'Triple points plus 10 coins if right',
      desc: 'Next question: right pays triple experience points plus 10 bonus coins. Wrong pays no points and no coins for that question and uses the challenge up. In-game points only. You never stake or lose anything you already own.',
      earned: 'Finish a round of 20 or more at 80 percent or better.' },
    { id: 'fifty-fifty', name: 'Narrow It Down', price: 20, icon: '50/50',
      short: 'Removes 2 wrong choices',
      desc: 'Removes exactly two wrong choices from this question. It can never remove the correct one.',
      earned: 'Reach a streak of 30, and every 10 after that.' },
    { id: 'hint', name: 'Hint: Clear One', price: 12, icon: '?',
      short: 'Removes 1 wrong choice',
      desc: 'A small hint that removes one wrong choice from this question.',
      earned: 'Reach a streak of 5.' },
    { id: 'streak-shield', name: 'Streak Shield', price: 18, icon: '◈',
      short: 'One wrong keeps your streak',
      desc: 'Stays ready until a final wrong answer would end a streak, then keeps that streak instead.',
      earned: 'Reach a streak of 10.' },
    { id: 'second-chance', name: 'Second Chance', price: 25, icon: '↺',
      short: 'Retry one wrong attempt',
      desc: 'Stays ready until a wrong attempt. That attempt is not recorded, the choice is crossed out, and you answer the same question again.',
      earned: 'Reach a streak of 20.' },
    { id: 'coin-rush', name: 'Coin Rush', price: 24, icon: '●',
      short: 'Plus 4 coins, next 5 correct',
      desc: 'Adds 4 extra coins to each of your next 5 correct answers, 20 coins at most. The shop price is above that maximum on purpose, so it cannot be bought and farmed for a profit. Best earned.',
      earned: 'Finish a perfect round of 10 or more.' },
    { id: 'xp-boost', name: 'Experience Points Boost', price: 30, icon: '+50%',
      short: 'Plus 50 percent points, next 5 questions',
      desc: 'Adds 50 percent experience points, rounded up, to your next 5 answered questions.',
      earned: 'Finish a perfect round of 20 or more.' }
  ];
  var POWER_UP_BY_ID = {};
  POWER_UPS.forEach(function (u) { POWER_UP_BY_ID[u.id] = u; });
  var STARTER_POWER_UPS = { 'double-xp': 2, 'challenge': 1, 'fifty-fifty': 1, 'hint': 2,
                            'streak-shield': 1, 'second-chance': 1, 'coin-rush': 1, 'xp-boost': 1 };
  function defaultActive() {
    return { doubleXP: false, challenge: false, streakShield: false,
             secondChance: false, coinRushLeft: 0, xpBoostLeft: 0 };
  }
  function sanitizePowerUps(raw, present) {
    var out = {};
    POWER_UPS.forEach(function (u) {
      out[u.id] = present ? Math.min(999, int(raw && typeof raw === 'object' ? raw[u.id] : 0))
                          : STARTER_POWER_UPS[u.id];
    });
    return out;
  }
  function sanitizeActive(raw) {
    var out = defaultActive();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    ['doubleXP', 'challenge', 'streakShield', 'secondChance'].forEach(function (k) { out[k] = raw[k] === true; });
    out.coinRushLeft = Math.min(COIN_RUSH_CORRECT, int(raw.coinRushLeft));
    out.xpBoostLeft = Math.min(XP_BOOST_QUESTIONS, int(raw.xpBoostLeft));
    return out;
  }
  function ensurePowerUps(save) {
    save.powerUps = sanitizePowerUps(save.powerUps, 'powerUps' in save);
    save.activeEffects = sanitizeActive(save.activeEffects);
    if (typeof save.coins !== 'number' || !isFinite(save.coins)) save.coins = 0;
    return save;
  }
  function grantPowerUp(save, id) {
    if (!POWER_UP_BY_ID[id]) return null;
    ensurePowerUps(save);
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return id;
  }
  function buyPowerUp(save, id) {
    var item = POWER_UP_BY_ID[id];
    if (!item) return { ok: false, reason: 'unknown' };
    ensurePowerUps(save);
    if (int(save.coins) < item.price)
      return { ok: false, reason: 'coins', need: item.price - int(save.coins), item: item };
    save.coins = int(save.coins) - item.price;
    save.powerUps[id] = Math.min(999, save.powerUps[id] + 1);
    return { ok: true, item: item, count: save.powerUps[id] };
  }
  function multiplierArmed(a) { return !!(a.doubleXP || a.challenge || a.xpBoostLeft > 0); }
  /* Arm a lasting power-up. Choice-removing helpers go through
     useElimination instead, because they act on one question. */
  function activatePowerUp(save, id) {
    ensurePowerUps(save);
    var a = save.activeEffects;
    if (!POWER_UP_BY_ID[id] || id === 'hint' || id === 'fifty-fifty') return { ok: false, reason: 'unknown' };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none' };
    if ((id === 'double-xp' && a.doubleXP) || (id === 'challenge' && a.challenge) ||
        (id === 'streak-shield' && a.streakShield) || (id === 'second-chance' && a.secondChance) ||
        (id === 'coin-rush' && a.coinRushLeft > 0) || (id === 'xp-boost' && a.xpBoostLeft > 0))
      return { ok: false, reason: 'armed' };
    if (['double-xp', 'challenge', 'xp-boost'].indexOf(id) >= 0 && multiplierArmed(a))
      return { ok: false, reason: 'multiplier' };
    save.powerUps[id]--;
    if (id === 'double-xp') a.doubleXP = true;
    if (id === 'challenge') a.challenge = true;
    if (id === 'streak-shield') a.streakShield = true;
    if (id === 'second-chance') a.secondChance = true;
    if (id === 'coin-rush') a.coinRushLeft = COIN_RUSH_CORRECT;
    if (id === 'xp-boost') a.xpBoostLeft = XP_BOOST_QUESTIONS;
    return { ok: true };
  }
  function shuffle(list, rng) {
    var out = list.slice(), r = rng || Math.random;
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }
  /* Remove wrong displayed choices. Never the correct one, never one
     already removed or crossed out. Returns the newly removed indexes. */
  function useElimination(save, id, total, correctIndex, already, rng) {
    ensurePowerUps(save);
    if (id !== 'hint' && id !== 'fifty-fifty') return { ok: false, reason: 'unknown', removed: [] };
    if (save.powerUps[id] <= 0) return { ok: false, reason: 'none', removed: [] };
    var blocked = already || [];
    var pool = [];
    for (var i = 0; i < total; i++) if (i !== correctIndex && blocked.indexOf(i) < 0) pool.push(i);
    /* Always leave at least one wrong choice standing, even after a
       Second Chance has already crossed one out. */
    var want = Math.min(id === 'fifty-fifty' ? 2 : 1, pool.length - 1);
    if (want <= 0) return { ok: false, reason: 'nothing', removed: [] };
    save.powerUps[id]--;
    return { ok: true, removed: shuffle(pool, rng).slice(0, Math.min(want, pool.length)) };
  }
  function finishRoundRewards(save, score, total) {
    ensurePowerUps(save);
    var coins = 0, earned = [];
    if (total >= 5) {
      coins += 10 + Math.floor(total / 5) * 2;
      if (score === total) coins += 10;
    }
    if (total >= 10 && score === total) earned.push(grantPowerUp(save, 'coin-rush'));
    if (total >= 20 && score === total) earned.push(grantPowerUp(save, 'xp-boost'));
    if (total >= 20 && total && score / total >= 0.8) earned.push(grantPowerUp(save, 'challenge'));
    save.coins = int(save.coins) + coins;
    return { coins: coins, earned: earned.filter(Boolean) };
  }

  /* ================= character appearance =================
     Always free, never a shop purchase: who your student is should never
     cost coins. Traits a person picks for themselves (skin shade, hair,
     body, build, height, facial hair), deliberately no race button and
     no stereotyped faces or makeup; eyes, brows and mouth are the same
     for everyone, and the hoodie stay modest on every body. The default
     below is the student this site launched with, exactly: shade 7 with
     its original shading, short black hair, the original short beard,
     masculine body at shape 60, build 40, and height 90 (the original
     tall figure nearly fills the frame, so only a little headroom is
     left above it and most of the height range is below). Saves and
     backup codes written before customization have no appearance at
     all and sanitize to that exact default; the first version's pills
     map onto the sliders in sanitizeAppearance. */
  var APPEARANCE_OPTIONS = {
    skin: [
      { id: 'tone-1', label: 'Shade 1', skin: '#f7dbc8', shade: '#dda98f', lip: '#a96052' },
      { id: 'tone-2', label: 'Shade 2', skin: '#f0c5a3', shade: '#cb946e', lip: '#9e5546' },
      { id: 'tone-3', label: 'Shade 3', skin: '#e0aa7e', shade: '#b87e55', lip: '#8f4c3c' },
      { id: 'tone-4', label: 'Shade 4', skin: '#c98a5e', shade: '#9f683f', lip: '#7c4232' },
      { id: 'tone-5', label: 'Shade 5', skin: '#ab7146', shade: '#83532f', lip: '#683628' },
      { id: 'tone-6', label: 'Shade 6', skin: '#8a5836', shade: '#6b4024', lip: '#54301f' },
      { id: 'tone-7', label: 'Shade 7', skin: '#6e432b', shade: '#57331f', lip: '#3c2317' },
      { id: 'tone-8', label: 'Shade 8', skin: '#4f2f1f', shade: '#3a2115', lip: '#2b1810' }
    ],
    hairStyle: [
      { id: 'short', label: 'Short / fade' }, { id: 'curly', label: 'Curly' },
      { id: 'long', label: 'Long' }, { id: 'braids', label: 'Braids' },
      { id: 'bald', label: 'Bald' }, { id: 'hijab', label: 'Hijab' }
    ],
    hairColor: [
      { id: 'black', label: 'Black', c: '#17120f', dark: '#17120f' },
      { id: 'dark-brown', label: 'Dark brown', c: '#332016', dark: '#241610' },
      { id: 'brown', label: 'Brown', c: '#5b3822', dark: '#3f2716' },
      { id: 'auburn', label: 'Auburn', c: '#7c3b24', dark: '#572816' },
      { id: 'blonde', label: 'Blonde', c: '#d9b26a', dark: '#8a6a34' },
      { id: 'cream', label: 'Platinum', c: '#e8dcc8', dark: '#7a6a55' },
      { id: 'grey', label: 'Grey', c: '#b8b4bd', dark: '#6e6875' },
      { id: 'wine', label: 'Burgundy wine', c: '#6b2d40', dark: '#6b2d40' },
      { id: 'coral', label: 'Coral', c: '#b8503e', dark: '#7a3442' },
      { id: 'mint', label: 'Mint', c: '#3f9c7c', dark: '#276552' }
    ],
    covering: [
      { id: 'wine', label: 'Burgundy wine', c: '#6b2d40', dark: '#43234f' },
      { id: 'coral', label: 'Coral', c: '#b8503e', dark: '#7a3442' },
      { id: 'mint', label: 'Mint', c: '#2f7d66', dark: '#1f6655' },
      { id: 'sky', label: 'Sky blue', c: '#3d6f92', dark: '#315a78' },
      { id: 'paper', label: 'Warm paper', c: '#b8503e', dark: '#9a4f35' },
      { id: 'cream', label: 'Cream', c: '#e6d5bd', dark: '#c4ab8c' },
      { id: 'white', label: 'White', c: '#f2e9f0', dark: '#cbbccf' },
      { id: 'black', label: 'Black', c: '#2c2126', dark: '#1c1216' }
    ],
    body: [
      { id: 'masculine', label: 'Masculine' }, { id: 'neutral', label: 'Neutral' },
      { id: 'feminine', label: 'Feminine' }
    ],
    facialHair: [
      { id: 'none', label: 'None' }, { id: 'stubble', label: 'Light shadow' },
      { id: 'mustache', label: 'Mustache' }, { id: 'goatee', label: 'Goatee' },
      { id: 'short-beard', label: 'Short beard' }, { id: 'full-beard', label: 'Full beard' }
    ]
  };
  /* Three free sliders, all 0 to 100 in steps of 5. The numbers are
     positions, not a weight or a claimed measurement: height 90 is the
     launch figure, build 40 is its average build, and shape 60 is a
     clear but unexaggerated body. */
  var APPEARANCE_SLIDERS = {
    bodyShape: { label: 'Body shape', min: 0, max: 100, step: 5,
                 low: 'Subtle', high: 'Pronounced',
                 help: 'How clear the shoulders, chest, waist, hips, neck and jaw are.' },
    build: { label: 'Build / size', min: 0, max: 100, step: 5,
             low: 'Slimmer', high: 'Larger',
             help: 'Adds or takes away size all over. Hoodie, coats and kit are refitted as you drag.' },
    height: { label: 'Height', min: 0, max: 100, step: 5,
              low: 'Shorter', high: 'Taller',
              help: 'Feet stay on the floor, and even the tallest cap stays in the frame.' }
  };
  var DEFAULT_APPEARANCE = { skin: 'tone-7', hairStyle: 'short', hairColor: 'black',
    covering: 'wine', body: 'masculine', bodyShape: 60, build: 40, height: 90,
    facialHair: 'short-beard' };
  function sanitizeSlider(key, value) {
    var c = APPEARANCE_SLIDERS[key];
    if (typeof value === 'string' && value.trim() !== '') value = Number(value);
    if (typeof value !== 'number' || !isFinite(value)) return null;
    value = Math.min(c.max, Math.max(c.min, value));
    return Math.min(c.max, Math.max(c.min, Math.round(value / c.step) * c.step));
  }
  function appearanceSliderLabel(key, value) {
    var v = sanitizeSlider(key, value);
    if (v === null) v = DEFAULT_APPEARANCE[key];
    var words = {
      bodyShape: [[10, 'Very subtle'], [30, 'Subtle'], [50, 'Gentle'], [70, 'Clear'],
                  [90, 'Pronounced'], [100, 'Most pronounced']],
      build: [[10, 'Slimmest'], [25, 'Slimmer'], [50, 'Average'], [70, 'Fuller'],
              [90, 'Larger'], [100, 'Largest']],
      height: [[10, 'Much shorter'], [35, 'Shorter'], [65, 'Average'], [85, 'Tall'],
               [90, 'Taller'], [100, 'Tallest']]
    }[key] || [[100, '']];
    var word = words.filter(function (w) { return v <= w[0]; })[0][1];
    return word + ' \u00b7 ' + v;
  }
  function sanitizeAppearance(raw) {
    var out = Object.assign({}, DEFAULT_APPEARANCE);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    /* The first customization version stored pills. Map them to the
       nearest slider stop, exactly where one exists: build slimmer 15
       (scale .925, was .92), average 40 (1), fuller 70 (1.12); height
       shorter 30 (.88), average 60 (.94, was .945), taller 90 (1);
       facial hair on was the original short beard, off is none. Those
       saves had no shape slider, so they take the clear default 60,
       which is the point of the change: a saved feminine or neutral
       student now reads clearly, while masculine at 60 is the untouched
       launch silhouette. */
    var legacy = { build: { slimmer: 15, average: 40, fuller: 70 },
                   height: { shorter: 30, average: 60, taller: 90 } };
    var picked = Object.assign({}, raw);
    if (picked.facialHair === 'on') picked.facialHair = 'short-beard';
    if (picked.facialHair === 'off') picked.facialHair = 'none';
    Object.keys(APPEARANCE_OPTIONS).forEach(function (key) {
      if (APPEARANCE_OPTIONS[key].some(function (o) { return o.id === picked[key]; }))
        out[key] = picked[key];
    });
    Object.keys(APPEARANCE_SLIDERS).forEach(function (key) {
      var value = (legacy[key] && typeof picked[key] === 'string' &&
                   picked[key] in legacy[key]) ? legacy[key][picked[key]]
                : sanitizeSlider(key, picked[key]);
      if (value !== null && value !== undefined) out[key] = value;
    });
    return out;
  }
  function appearanceOption(key, id) {
    return APPEARANCE_OPTIONS[key].filter(function (o) { return o.id === id; })[0] ||
           APPEARANCE_OPTIONS[key].filter(function (o) { return o.id === DEFAULT_APPEARANCE[key]; })[0];
  }
  /* Free by construction: this touches no coins, points, or owned items. */
  function setAppearance(save, key, value) {
    if (APPEARANCE_SLIDERS[key]) {
      value = sanitizeSlider(key, value);
      if (value === null) return { ok: false, reason: 'unknown' };
    } else if (!APPEARANCE_OPTIONS[key] ||
        !APPEARANCE_OPTIONS[key].some(function (o) { return o.id === value; }))
      return { ok: false, reason: 'unknown' };
    save.appearance = sanitizeAppearance(save.appearance);
    save.appearance[key] = value;
    return { ok: true, appearance: save.appearance };
  }
  /* How bodies and clothes fit.
     A body is a real silhouette now, not one squeeze of the launch
     student: shoulder, chest, waist, hoodie hem, hip, leg, neck, cheek,
     jaw, chin and arm offsets (in figure units from the centre line, x 160),
     read at shape 0, 60 and 100 and interpolated between, so the shape
     slider moves every one of them together. Masculine is broad in the
     shoulders and chest with a straighter waist and a wider neck and
     jaw; feminine has narrower shoulders, a modest chest curve under
     loose hoodie, a clear waist, wider hips and a slimmer neck and jaw;
     neutral sits between, with only a gentle waist. The V-neck depth,
     hem length and trousers length never change, so no body is less
     modest than another,
     and even shape 100 keeps the loose hoodie drape rather than a
     caricature. Masculine at the default shape 60 is flagged legacy:
     characterSVG draws the untouched launch paths, which is what keeps
     the default student byte-exact.
     Build scales arms, top and coat together about the centre line and
     trousers on their own (damped, so legs never balloon), never the
     head. Build 0 is .88, 40 is 1, 100 is 1.24, against the old pills'
     .92 to 1.12, with the extra range mostly on the larger side the
     slider was asked for. Kit and bags are carried, not stretched: a
     ID card, pencils, notebook, backpack and tote translate with the torso
     (the tote is capped at the frame edge, so a large student carries it
     closer instead of losing it), only the headphone band follows
     the chest, and its chestpiece stays round. Shoes shift to the leg
     stance. Height is one uniform scale about the soles (y 456), .82
     at 0, 1 at 90, 1.02 at 100, against the old .88 to 1: the launch
     cap starts at y 10, so 1.02 still leaves it in the frame, and a
     shorter student is the same student smaller, never squashed. Identity
     scales and zero shifts emit no transform at all. */
  var BODY_PROFILES = {
    masculine: [
      { torso: .96, legs: .98, shoulder: 54, chest: 56, waist: 57, hem: 64, hip: 62,
        leg: 64, neck: 13, cheek: 33, jaw: 25, chin: 107, arm: 24 },
      { torso: 1, legs: 1, shoulder: 56, chest: 59, waist: 61, hem: 66, hip: 64,
        leg: 66, neck: 14, cheek: 34, jaw: 26, chin: 106, arm: 27 },
      { torso: 1.07, legs: 1.01, shoulder: 60, chest: 63, waist: 59, hem: 65, hip: 64,
        leg: 65, neck: 17, cheek: 35, jaw: 29, chin: 106, arm: 30 }],
    neutral: [
      { torso: .95, legs: .97, shoulder: 54, chest: 56, waist: 56, hem: 63, hip: 63,
        leg: 63, neck: 13, cheek: 33, jaw: 25, chin: 107, arm: 23 },
      { torso: .94, legs: .97, shoulder: 54, chest: 57, waist: 54, hem: 64, hip: 66,
        leg: 62, neck: 12, cheek: 33, jaw: 24, chin: 107, arm: 22 },
      { torso: .93, legs: .98, shoulder: 53, chest: 58, waist: 51, hem: 65, hip: 68,
        leg: 62, neck: 11.5, cheek: 32.5, jaw: 23, chin: 108, arm: 21 }],
    feminine: [
      { torso: .92, legs: .97, shoulder: 54, chest: 57, waist: 55, hem: 64, hip: 66,
        leg: 62, neck: 12, cheek: 33, jaw: 24, chin: 107, arm: 22 },
      { torso: .87, legs: .96, shoulder: 52, chest: 62, waist: 49, hem: 67, hip: 73,
        leg: 60, neck: 10.5, cheek: 32, jaw: 21.5, chin: 108, arm: 20 },
      { torso: .84, legs: .96, shoulder: 51, chest: 65, waist: 46, hem: 69, hip: 77,
        leg: 60, neck: 9.5, cheek: 31.5, jaw: 20, chin: 109, arm: 19 }]
  };
  function appearanceGeometry(raw) {
    var a = sanitizeAppearance(raw);
    var stops = BODY_PROFILES[a.body];
    var lo = a.bodyShape <= 60 ? stops[0] : stops[1];
    var hi = a.bodyShape <= 60 ? stops[1] : stops[2];
    var f = a.bodyShape <= 60 ? a.bodyShape / 60 : (a.bodyShape - 60) / 40;
    var profile = {};
    Object.keys(lo).forEach(function (k) { profile[k] = lo[k] + (hi[k] - lo[k]) * f; });
    var build = a.build <= 40 ? .88 + .003 * a.build : 1 + .004 * (a.build - 40);
    var torso = profile.torso * build;
    var legs = profile.legs * (1 + (build - 1) * .85);
    function carried(reach) { return reach * (torso - 1); }
    var legacy = a.body === 'masculine' && a.bodyShape === 60;
    return { appearance: a, profile: profile, buildFactor: build, legacy: legacy,
             torso: torso, legs: legs, height: .82 + .002 * a.height,
             kit: 1 + (torso - 1) * .8,
             shift: { badgeRight: carried(56), badgeLeft: -carried(56),
                      pens: -carried(42), clipboard: -carried(80),
                      pack: carried(90), tote: Math.min(carried(70), 6),
                      chestpiece: 42 * (torso - 1) * .8 },
             /* Final half-widths in the 320-wide frame, before height,
                so tests can check the bodies and the frame honestly. */
             measures: { shoulder: profile.shoulder * torso, chest: profile.chest * torso,
                         waist: profile.waist * torso, hem: profile.hem * torso,
                         hip: profile.hip * legs, neck: profile.neck, jaw: profile.jaw,
                         arms: (legacy ? 89 : profile.waist + profile.arm + 8) * torso } };
  }
  /* Shop preview crops, refitted to the student: the crop is widened in
     figure units for a larger build, then carried through the same
     height scale as the figure (about the soles), so a short student's
     cap preview shows her cap, not empty library, and a large student's bag
     preview still shows the bag. Crops still crop on purpose; the full
     figure is the one that never clips. */
  function appearancePreviewBox(slot, raw) {
    var base = { head: [62, 0, 196, 196], top: [36, 58, 248, 232],
                 coat: [28, 58, 264, 286], accessory: [10, 64, 300, 272],
                 bottom: [44, 198, 232, 282], shoes: [32, 350, 256, 130],
                 bag: [4, 64, 312, 306] }[slot];
    if (!base) return null;
    var g = appearanceGeometry(raw);
    var extra = Math.max(0, (g.torso - 1) * 90, (g.legs - 1) * 70);
    var x = Math.max(0, base[0] - extra), right = Math.min(320, base[0] + base[2] + extra);
    var y = base[1], h = g.height;
    function n(v) { return Math.round(v * 10) / 10; }
    var left = Math.max(0, 160 + (x - 160) * h);
    var top = Math.max(0, 456 + (y - 456) * h);
    return [n(left), n(top), n(Math.min(320 - left, (right - x) * h)),
            n(Math.min(480 - top, base[3] * h))].join(' ');
  }

  /* ================= save shape ================= */
  function defaultSave() {
    return {
      version: 1, lifetimeXP: 0, spendableXP: 0, coins: 0,
      streak: 0, bestStreak: 0, dailyStreak: 0, lastPlayDate: '',
      totalAnswered: 0, totalCorrect: 0, missed: [], perQuestion: {},
      history: [], ownedItems: freeItemIds(),
      equipped: Object.assign({}, DEFAULT_EQUIPPED),
      powerUps: sanitizePowerUps(null, false), activeEffects: defaultActive(),
      reducedMotion: false, cardMarks: {}, cardRewarded: [], showFormulas: true,
      appearance: Object.assign({}, DEFAULT_APPEARANCE)
    };
  }
  function sanitizeSave(raw) {
    var save = defaultSave();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return save;
    ['lifetimeXP','spendableXP','coins','streak','bestStreak','dailyStreak',
     'totalAnswered','totalCorrect'].forEach(function (k) { save[k] = int(raw[k]); });
    save.lastPlayDate = /^\d{4}-\d{2}-\d{2}$/.test(raw.lastPlayDate || '') ? raw.lastPlayDate : '';
    save.missed = Array.isArray(raw.missed)
      ? Array.from(new Set(raw.missed.filter(function (x) { return typeof x === 'string' && x; }))) : [];
    if (raw.perQuestion && typeof raw.perQuestion === 'object' && !Array.isArray(raw.perQuestion)) {
      Object.keys(raw.perQuestion).forEach(function (id) {
        var p = raw.perQuestion[id] || {};
        save.perQuestion[id] = { right: int(p.right), wrong: int(p.wrong) };
      });
    }
    save.history = Array.isArray(raw.history) ? raw.history.filter(function (h) {
      return h && typeof h === 'object';
    }).slice(0, HISTORY_LIMIT).map(function (h) {
      return { mode: String(h.mode || 'Quiz'), score: int(h.score), total: int(h.total),
               xp: int(h.xp), coins: int(h.coins), date: String(h.date || '') };
    }) : [];
    var owned = Array.isArray(raw.ownedItems) ? raw.ownedItems.filter(function (id) { return ITEM_BY_ID[id]; }) : [];
    save.ownedItems = Array.from(new Set(freeItemIds().concat(owned)));
    Object.keys(DEFAULT_EQUIPPED).forEach(function (slot) {
      var id = raw.equipped && raw.equipped[slot];
      save.equipped[slot] = (ITEM_BY_ID[id] && ITEM_BY_ID[id].slot === slot &&
        save.ownedItems.indexOf(id) >= 0) ? id : DEFAULT_EQUIPPED[slot];
    });
    save.powerUps = sanitizePowerUps(raw.powerUps, 'powerUps' in raw);
    save.activeEffects = sanitizeActive(raw.activeEffects);
    save.reducedMotion = raw.reducedMotion === true;
    /* Absent in older saves and backup codes: formulas start ON, and
       only an explicit hide turns them off. */
    save.showFormulas = raw.showFormulas !== false;
    save.cardMarks = {};
    if (raw.cardMarks && typeof raw.cardMarks === 'object' && !Array.isArray(raw.cardMarks)) {
      Object.keys(raw.cardMarks).forEach(function (id) {
        if (raw.cardMarks[id] === 'known' || raw.cardMarks[id] === 'learning')
          save.cardMarks[id] = raw.cardMarks[id];
      });
    }
    save.cardRewarded = Array.isArray(raw.cardRewarded)
      ? Array.from(new Set(raw.cardRewarded.filter(function (x) { return typeof x === 'string' && x; }))) : [];
    /* Absent in every save and backup code written before character
       customization; sanitizeAppearance turns that into the exact
       original student, and a bad field falls back on its own. */
    save.appearance = sanitizeAppearance(raw.appearance);
    return save;
  }
  /* Record one final answer. Second Chance is settled by the screen
     before this runs, so a caught attempt never reaches the save. */
  function applyAnswer(save, correct, questionId, today) {
    ensurePowerUps(save);
    updateDailyStreak(save, today || localDateStr());
    var a = save.activeEffects, shieldUsed = false, earned = [];
    var before = levelInfo(save.lifetimeXP).level;
    if (correct) {
      save.streak += 1;
      save.bestStreak = Math.max(save.bestStreak, save.streak);
      save.totalCorrect += 1;
      save.missed = save.missed.filter(function (id) { return id !== questionId; });
    } else {
      if (a.streakShield && save.streak > 0) { a.streakShield = false; shieldUsed = true; }
      else save.streak = 0;
      if (questionId && save.missed.indexOf(questionId) < 0) save.missed.push(questionId);
    }
    save.totalAnswered += 1;
    if (questionId) {
      var p = save.perQuestion[questionId] || { right: 0, wrong: 0 };
      if (correct) p.right++; else p.wrong++;
      save.perQuestion[questionId] = p;
    }
    var xp = correct ? XP_CORRECT + streakBonus(save.streak) : XP_WRONG;
    var coins = correct ? COINS_PER_CORRECT + streakMilestoneCoins(save.streak) : 0;
    var challenge = a.challenge;
    if (challenge) {
      a.challenge = false;
      if (correct) { xp *= 3; coins += CHALLENGE_BONUS_COINS; } else { xp = 0; coins = 0; }
    } else if (a.doubleXP) { a.doubleXP = false; xp *= 2; }
    else if (a.xpBoostLeft > 0) { a.xpBoostLeft--; xp = Math.ceil(xp * 1.5); }
    if (correct && a.coinRushLeft > 0 && !(challenge && !correct)) {
      a.coinRushLeft--; coins += COIN_RUSH_COINS;
    }
    save.lifetimeXP = int(save.lifetimeXP) + xp;
    save.spendableXP = int(save.spendableXP) + xp;
    save.coins = int(save.coins) + coins;
    if (correct) {
      var s = save.streak;
      if (s === 5) earned.push(grantPowerUp(save, 'hint'));
      if (s === 10) earned.push(grantPowerUp(save, 'streak-shield'));
      if (s === 15) earned.push(grantPowerUp(save, 'double-xp'));
      if (s === 20) earned.push(grantPowerUp(save, 'second-chance'));
      if (s >= 30 && s % 10 === 0) earned.push(grantPowerUp(save, 'fifty-fifty'));
    }
    var after = levelInfo(save.lifetimeXP).level;
    return { xp: xp, coins: coins, shieldUsed: shieldUsed, challenge: challenge,
             earned: earned.filter(Boolean), levelUp: after > before ? after : 0 };
  }
  function recordHistory(save, mode, score, total, xp, coins, today) {
    save.history.unshift({ mode: String(mode), score: int(score), total: int(total),
      xp: int(xp), coins: int(coins), date: today || localDateStr() });
    save.history = save.history.slice(0, HISTORY_LIMIT);
    return save;
  }
  function encodeBackup(save) {
    var text = JSON.stringify({ marker: BACKUP_MARKER, save: sanitizeSave(save) });
    var bytes = new TextEncoder().encode(text), bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeBackup(code) {
    try {
      var s = String(code || '').trim().replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      var bin = atob(s), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (!parsed || parsed.marker !== BACKUP_MARKER) return null;
      return sanitizeSave(parsed.save);
    } catch (e) { return null; }
  }



  /* ================= data =================
     Everything derives from window.QUIZ_DATA. No count, category, or
     level is hard-coded into a mode, so adding questions, categories,
     flashcards, or reference sections later (with stable identifiers)
     needs no engine change and never breaks a save. Questions in a
     category the data forgot to list still get a card. */
  var LEVELS = ['basics', 'intermediate', 'advanced'];
  function validItem(q) {
    return q && q.id && Array.isArray(q.choices) && q.choices.length >= 2 &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length;
  }
  function cleanLevel(v) { return LEVELS.indexOf(v) >= 0 ? v : 'basics'; }
  function dedupe(list) {
    var seen = {};
    return list.filter(function (x) { if (seen[x.id]) return false; seen[x.id] = 1; return true; });
  }
  function normalizeData(raw) {
    var source = raw && typeof raw === 'object' ? raw : {};
    var questions = dedupe((Array.isArray(source.questions) ? source.questions : []).filter(validItem)
      .map(function (q) {
        return { id: String(q.id), category: String(q.category || 'general'), level: cleanLevel(q.level),
                 q: String(q.q || ''), choices: q.choices.map(String), answer: q.answer,
                 why: String(q.why || ''), wrong: Array.isArray(q.wrong) ? q.wrong : [],
                 exam: Array.isArray(q.exam) ? q.exam.map(String) : [],
                 subcategory: String(q.subcategory || ''), visual: q.visual ? String(q.visual) : '',
                 formulaId: q.formulaId ? String(q.formulaId) : '',
                 solution: (q.solution && Array.isArray(q.solution.steps) && q.solution.steps.length)
                   ? { ask: String(q.solution.ask || ''), setup: String(q.solution.setup || ''),
                       steps: q.solution.steps.map(String), check: String(q.solution.check || ''),
                       remember: String(q.solution.remember || ''),
                       verify: Array.isArray(q.solution.verify) ? q.solution.verify : [] } : null,
                 examMap: (q.examMap && typeof q.examMap === 'object') ? q.examMap : {} };
      }));
    var flashcards = dedupe((Array.isArray(source.flashcards) ? source.flashcards : [])
      .filter(function (c) { return c && c.id && c.front && c.back; })
      .map(function (c) {
        return { id: String(c.id), category: String(c.category || 'general'), level: cleanLevel(c.level),
                 front: String(c.front), back: String(c.back), tag: String(c.tag || ''),
                 subcategory: String(c.subcategory || ''), visual: c.visual ? String(c.visual) : '',
                 exam: Array.isArray(c.exam) ? c.exam.map(String) : [] };
      }));
    var categories = dedupe((Array.isArray(source.categories) ? source.categories : [])
      .filter(function (c) { return c && c.id; })
      .map(function (c) {
        return { id: String(c.id), title: String(c.title || c.id), blurb: String(c.blurb || '') };
      }));
    questions.concat(flashcards).forEach(function (x) {
      if (!categories.some(function (c) { return c.id === x.category; }))
        categories.push({ id: x.category, title: x.category.replace(/[-_]/g, ' '), blurb: '' });
    });
    var glossary = (Array.isArray(source.glossary) ? source.glossary : []).filter(function (g) {
      return g && g.term && g.def;
    }).map(function (g) {
      return { id: String(g.id || g.term), term: String(g.term),
               aliases: Array.isArray(g.aliases) ? g.aliases.map(String) : [],
               full: String(g.full || ''), def: String(g.def), example: String(g.example || '') };
    });
    var reference = (Array.isArray(source.reference) ? source.reference : [])
      .filter(function (r) { return r && r.title; })
      .map(function (r, i) {
        return { id: String(r.id || 'reference-' + i), title: String(r.title),
          groups: (Array.isArray(r.groups) ? r.groups : []).map(function (g) {
            return { title: String((g && g.title) || ''),
                     items: (g && Array.isArray(g.items) ? g.items : []).map(function (x) { return String((x && x.text) || x); }) };
          }) };
      });
    var sources = (Array.isArray(source.sources) ? source.sources : [])
      .filter(function (s) { return s && s.label && /^https:\/\//.test(String(s.url || '')); })
      .map(function (s) { return { label: String(s.label), url: String(s.url) }; });
    var formulas = dedupe((Array.isArray(source.formulas) ? source.formulas : [])
      .filter(function (f) { return f && f.id && f.formula; })
      .map(function (f) {
        return { id: String(f.id), group: String(f.group || 'Formulas'),
                 name: String(f.name || f.id), formula: String(f.formula),
                 vars: String(f.vars || '') };
      }));
    return { version: source.version || 1, placeholder: source.placeholder === true,
             categories: categories, questions: questions, formulas: formulas, glossary: glossary,
             reference: reference, sources: sources, flashcards: flashcards,
             exams: Array.isArray(source.exams) ? source.exams : [],
             comparison: source.comparison || null };
  }
  /* levelFilter is 'all' or one of LEVELS. Retry Missed ignores it on
     purpose: a missed question should never hide behind a filter. */
  function poolForMode(data, mode, categoryId, missedIds, levelFilter, examFilter) {
    var qs = data.questions;
    if (mode === 'missed') {
      var byId = {};
      qs.forEach(function (q) { byId[q.id] = q; });
      return (missedIds || []).map(function (id) { return byId[id]; }).filter(Boolean);
    }
    if (examFilter && examFilter !== 'both')
      qs = qs.filter(function (q) { return (q.exam || []).indexOf(examFilter) >= 0; });
    if (levelFilter && levelFilter !== 'all')
      qs = qs.filter(function (q) { return q.level === levelFilter; });
    if (mode === 'category') return qs.filter(function (q) { return q.category === categoryId; });
    return qs.slice();   /* quick and full */
  }
  /* ================= exam modes (pure logic) =================
     TEAS and HESI are separate modes, not a filter with new paint.
     The taxonomy arrives canonicalised from data.js: TEAS sections
     and subcategories carry ATI's published counts and minutes;
     HESI sections carry nulls where Elsevier publishes nothing, and
     our bank's topics sit in studyTopics, never subcategories.
     Nothing here invents a count: timed HESI practice uses a clearly
     labelled suggested pace, and a timed TEAS section scales ATI's
     own minutes to the questions we actually have. */
  var SUGGESTED_SECONDS_PER_QUESTION = 60;
  function examOf(data, id) {
    return (data.exams || []).filter(function (e) { return e.id === id; })[0] || null;
  }
  function mappingOf(q, examId) { return (q.examMap || {})[examId] || null; }
  function examPool(data, examId, sectionId, subId, topic) {
    return data.questions.filter(function (q) {
      var m = mappingOf(q, examId);
      if (!m) return false;
      if (sectionId && m.sectionId !== sectionId) return false;
      if (subId && m.subcategoryId !== subId) return false;
      if (topic && slugText(m.studyTopic) !== slugText(topic)) return false;
      return true;
    });
  }
  function slugText(v) {
    return String(v || '').toLowerCase().replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  /* Honest timing for one section. Published: take at most the
     official count, scale the official minutes by the share we have.
     Unpublished: every question we have (capped by the caller), at a
     suggested study pace, and official:false so the screen must say
     so. Seconds are rounded up to a whole minute only when scaling
     would otherwise shave time off a nearly full section. */
  function sectionTiming(section, available, cap) {
    var n = Math.max(0, Math.min(available, cap || available));
    if (section && section.questions && section.minutes) {
      n = Math.min(n, section.questions);
      return { questions: n, official: true,
               seconds: n ? Math.max(60, Math.round(section.minutes * 60 * n / section.questions)) : 0,
               officialQuestions: section.questions, officialMinutes: section.minutes };
    }
    return { questions: n, official: false,
             seconds: n * SUGGESTED_SECONDS_PER_QUESTION,
             officialQuestions: null, officialMinutes: null };
  }
  /* A full simulation: sections in taxonomy order, each with its own
     clock, exactly as TEAS runs and as a sensible HESI rehearsal.
     Sections with no questions in the bank are reported, not hidden. */
  function simulationPlan(data, examId, rng) {
    var exam = examOf(data, examId);
    if (!exam) return { exam: null, sections: [], missing: [], questions: 0, seconds: 0 };
    var sections = [], missing = [];
    exam.sections.forEach(function (s) {
      var pool = shuffle(examPool(data, examId, s.id), rng);
      /* Blueprint first: when the publisher gives scored subcategory
         counts (ATI TEAS 7), take exactly those counts per subcategory
         before filling the remaining official slots (the unscored
         pretest share, whose subcategories ATI does not publish) from
         what is left. HESI publishes no counts, so it stays a shuffle. */
      if ((s.subcategories || []).some(function (x) { return x.questions; })) {
        var picked = [], used = {};
        s.subcategories.forEach(function (sub) {
          pool.filter(function (q) { var m = mappingOf(q, examId);
            return m && m.subcategoryId === sub.id; })
            .slice(0, sub.questions || 0)
            .forEach(function (q) { picked.push(q); used[q.id] = 1; });
        });
        pool = shuffle(picked, rng).concat(pool.filter(function (q) { return !used[q.id]; }));
      }
      var t = sectionTiming(s, pool.length, s.questions ? s.questions : 25);
      if (!t.questions) { missing.push(s.title); return; }
      sections.push({ id: s.id, title: s.title, items: pool.slice(0, t.questions),
                      seconds: t.seconds, official: t.official,
                      officialQuestions: t.officialQuestions, officialMinutes: t.officialMinutes });
    });
    return { exam: exam, sections: sections, missing: missing,
             questions: sections.reduce(function (n, s) { return n + s.items.length; }, 0),
             seconds: sections.reduce(function (n, s) { return n + s.seconds; }, 0) };
  }
  /* Diagnostic: round-robin across categories so no big category
     swamps the picture, up to 30, exam filter respected. */
  function diagnosticPool(data, examFilter, limit, rng) {
    var qs = poolForMode(data, 'full', null, [], 'all', examFilter);
    var byCat = {};
    qs.forEach(function (q) { (byCat[q.category] = byCat[q.category] || []).push(q); });
    var queues = Object.keys(byCat).sort().map(function (c) { return shuffle(byCat[c], rng); });
    var out = [], i = 0;
    while (out.length < (limit || 30) && queues.some(function (q) { return q.length; })) {
      var queue = queues[i % queues.length]; i++;
      if (queue.length) out.push(queue.shift());
    }
    return shuffle(out, rng);
  }
  function breakdown(answers, keyOf) {
    var rows = {}, order = [];
    (answers || []).forEach(function (a) {
      var k = keyOf(a); if (!k) return;
      if (!rows[k]) { rows[k] = { title: k, right: 0, total: 0 }; order.push(k); }
      rows[k].total++; if (a.correct) rows[k].right++;
    });
    return order.map(function (k) { return rows[k]; });
  }
  function formatClock(seconds) {
    seconds = Math.max(0, Math.ceil(seconds));
    var h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');
  }
  function minutesText(seconds) {
    var m = seconds / 60;
    return (Math.round(m * 10) / 10).toString().replace(/\.0$/, '') + (m === 1 ? ' minute' : ' minutes');
  }

  function wrongReasonFor(item, originalIndex) {
    if (!item || originalIndex === item.answer) return '';
    var r = Array.isArray(item.wrong) ? item.wrong[originalIndex] : null;
    return typeof r === 'string' && r.trim() ? r.trim() : '';
  }

  /* ================= flashcards (pure logic) =================
     Markings live in the same save, keyed by stable card identifier, so
     future cards preserve old markings and removed cards never crash
     anything (stats only count cards that exist now). Reward choice:
     the first time a card is ever marked "Know it" it pays 2 experience
     points and no coins, and the rewarded list survives a markings
     reset, so flashcards cannot be farmed and the quiz economy stands. */
  function filterFlashcards(cards, marks, opts) {
    opts = opts || {}; marks = marks || {};
    return (cards || []).filter(function (c) {
      if (opts.category && opts.category !== 'all' && c.category !== opts.category) return false;
      if (opts.level && opts.level !== 'all' && c.level !== opts.level) return false;
      if (opts.onlyLearning && marks[c.id] !== 'learning') return false;
      if (opts.exam && opts.exam !== 'both' && (c.exam || []).length &&
          c.exam.indexOf(opts.exam) < 0) return false;
      return true;
    });
  }
  function cardStats(cards, marks) {
    marks = marks || {};
    var out = { total: (cards || []).length, known: 0, learning: 0, unmarked: 0 };
    (cards || []).forEach(function (c) {
      if (marks[c.id] === 'known') out.known++;
      else if (marks[c.id] === 'learning') out.learning++;
      else out.unmarked++;
    });
    return out;
  }
  function markCard(save, id, mark, today) {
    if (!id || (mark !== 'known' && mark !== 'learning')) return { ok: false, xp: 0 };
    if (!save.cardMarks || typeof save.cardMarks !== 'object') save.cardMarks = {};
    if (!Array.isArray(save.cardRewarded)) save.cardRewarded = [];
    updateDailyStreak(save, today || localDateStr());
    save.cardMarks[id] = mark;
    var xp = 0;
    if (mark === 'known' && save.cardRewarded.indexOf(id) < 0) {
      save.cardRewarded.push(id);
      xp = 2;
      save.lifetimeXP = int(save.lifetimeXP) + xp;
      save.spendableXP = int(save.spendableXP) + xp;
    }
    return { ok: true, xp: xp };
  }

  /* ================= tappable terminology, without leaks =================
     Standing rule: terminology is tappable on the same screen in
     questions, choices, explanations, flashcards, and the reference.
     The earlier NASM site links every term everywhere with no leak
     handling at all; this engine beats that. Before answering:
       1. If ANY choice contains ANY glossary term, NO choice is
          definition-linked. Symmetric, so the absence of a link can
          never point at the correct choice.
       2. In the stem, a term is suppressed when it appears in any
          choice, when the stem is definition-style ("what does X
          mean", "term for", "called", and friends), or when its
          glossary definition shares two or more content words (or any
          number) with the correct choice, because then the definition
          could hand over the answer. Other stem terms stay tappable.
     After answering, everything links everywhere. Flashcards: the back
     links fully; on the front, terms whose entry also appears on the
     back, whose definition overlaps the back, or that make up the
     front itself are suppressed, so a term card cannot give itself
     away. Reference and study text always links fully. Suppression is
     by glossary entry, so aliases cannot sneak the same definition in. */
  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function termKey(text) { return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function buildTermIndex(glossary) {
    var index = Object.create(null);
    (glossary || []).forEach(function (g) {
      [g.term].concat(g.aliases || []).forEach(function (name) {
        var k = termKey(name);
        if (k.length >= 3 && !index[k]) index[k] = g;
      });
    });
    return index;
  }
  /* Longest phrase first, boundaries without lookbehind (older Safari). */
  function termMatcher(index) {
    var keys = Object.keys(index || {}).filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return null;
    var pattern = keys.map(function (k) { return escapeRegExp(k).replace(/\s+/g, '\\s+'); }).join('|');
    return new RegExp('(^|[^A-Za-z0-9_])(' + pattern + ')(?![A-Za-z0-9_])', 'gi');
  }
  function termEntriesIn(text, index, matcher) {
    var found = {}, plain = String(text == null ? '' : text);
    if (!matcher) return found;
    matcher.lastIndex = 0;
    var m;
    while ((m = matcher.exec(plain)) !== null) {
      var g = index[termKey(m[2])];
      if (g) found[g.id] = g;
      matcher.lastIndex = m.index + (m[1] || '').length + m[2].length;
      if (!m[2].length) matcher.lastIndex++;
    }
    return found;
  }
  var STOP_WORDS = {};
  ('the and for with that this from into are was were has have had not but or an of to in on at by is it as be ' +
   'a patient body blood level levels normal usually means mean when which than more less over under per day ' +
   'can may also one two its their they you your').split(' ').forEach(function (w) { STOP_WORDS[w] = 1; });
  function contentTokens(text) {
    var out = {};
    (String(text || '').toLowerCase().match(/[a-z][a-z-]{2,}|\d+(?:\.\d+)?/g) || []).forEach(function (w) {
      if (!STOP_WORDS[w]) out[w] = 1;
    });
    return out;
  }
  /* Would this definition give away that text? Any shared number, or
     two or more shared content words, counts as a leak. */
  function definitionLeaks(entry, text) {
    var def = contentTokens(entry.def), target = contentTokens(text), shared = 0;
    return Object.keys(target).some(function (w) {
      if (!def[w]) return false;
      if (/^\d/.test(w)) return true;
      return ++shared >= 2;
    });
  }
  var DEFINITION_STEM = /\b(what does|what is meant|meaning of|means\b|define|definition|term for|word for|called|known as|best describes|describes the|refers to|is the term|which term|what term)/i;
  /* Returns {linkChoices, suppressedStemIds} for the pre-answer screen. */
  function questionLeakGuard(q, index, matcher) {
    var inChoices = {};
    q.choices.forEach(function (c) {
      Object.assign(inChoices, termEntriesIn(c, index, matcher));
    });
    var suppressed = {};
    Object.keys(inChoices).forEach(function (id) { suppressed[id] = 1; });
    var stem = termEntriesIn(q.q, index, matcher);
    var definitionStyle = DEFINITION_STEM.test(q.q);
    Object.keys(stem).forEach(function (id) {
      if (definitionStyle || definitionLeaks(stem[id], q.choices[q.answer])) suppressed[id] = 1;
    });
    return { linkChoices: !Object.keys(inChoices).length, suppressedStemIds: suppressed };
  }
  /* Flashcard front: suppress the card's own term and anything whose
     definition would reveal the back. */
  function flashcardFrontGuard(card, index, matcher) {
    var suppressed = {};
    var back = termEntriesIn(card.back, index, matcher);
    var front = termEntriesIn(card.front, index, matcher);
    Object.keys(front).forEach(function (id) {
      var entry = front[id];
      if (back[id] || definitionLeaks(entry, card.back) ||
          termKey(card.front).replace(/[?.!:]+$/, '') === termKey(entry.term) ||
          card.front.trim().split(/\s+/).length <= 4) suppressed[id] = 1;
    });
    return suppressed;
  }
  /* Escape, then wrap known terms in real buttons. suppressedIds is a
     set of glossary entry identifiers to leave as plain text. */
  function linkTerms(text, index, matcher, suppressedIds) {
    var plain = String(text == null ? '' : text);
    if (!matcher) return escapeHtml(plain);
    matcher.lastIndex = 0;
    var out = '', last = 0, m;
    while ((m = matcher.exec(plain)) !== null) {
      var start = m.index + (m[1] || '').length, hit = m[2], key = termKey(hit);
      var entry = index[key];
      out += escapeHtml(plain.slice(last, start));
      if (entry && !(suppressedIds && suppressedIds[entry.id])) {
        out += '<button type="button" class="term" data-action="term" data-term="' +
          escapeHtml(key) + '" aria-label="What does ' + escapeHtml(entry.term) + ' mean?">' +
          escapeHtml(hit) + '</button>';
      } else out += escapeHtml(hit);
      last = start + hit.length;
      matcher.lastIndex = last;
      if (!hit.length) matcher.lastIndex++;
    }
    return out + escapeHtml(plain.slice(last));
  }
  /* Reference items may carry **bold**; link terms inside and outside. */
  function richText(text, index, matcher) {
    return String(text == null ? '' : text).split(/\*\*([^*]+)\*\*/g).map(function (part, i) {
      var html = linkTerms(part, index, matcher);
      return i % 2 ? '<strong>' + html + '</strong>' : html;
    }).join('');
  }

  /* Diagram assignment comes from the item's own visual field.
     "revealed" must mean the answer is truly on screen: quiz.answered,
     which Second Chance never sets (a caught first attempt only
     crosses the choice out), or a flipped flashcard. Anything else
     gets the blank drawing, svg(false). */
  function visualFor(item, revealed) {
    if (!item || !item.visual) return null;
    return { diagram: String(item.visual), labeled: !!revealed };
  }

  /* ================= character art =================
     One tall, human-proportioned student drawn as layered vector art:
     background, answer-effect aura, bag, hoodie trousers with drawstring
     and pockets, shoes, arms, crew-neck hoodie with drawstrings and a kangaroo pocket,
     optional coat or layer, head and hair, cap, then student kit.
     Every shop item changes real drawn detail, not only a colour name. */
  function pulsePath(x, y, w, h) {
    /* A rising plotted graph line, not a heartbeat: this is an exam. */
    var s = w / 100;
    return 'M' + x + ' ' + (y + h * .42) + 'l' + 18*s + ' ' + (-h*.18) + 'l' + 14*s + ' ' + (h*.12) +
      'l' + 16*s + ' ' + (-h*.34) + 'l' + 14*s + ' ' + (h*.08) + 'l' + 18*s + ' ' + (-h*.4) +
      'l' + 20*s + ' ' + (-h*.12);
  }
  function geoPattern(c, x, y, w, h, step) {
    var out = '', r, col;
    for (r = 0; r * step < h; r++) for (col = 0; col * step < w; col++) {
      var cx = x + col * step + (r % 2 ? step / 2 : 0), cy = y + r * step, d = step * .3;
      out += '<path d="M' + cx + ' ' + (cy-d) + 'l' + d + ' ' + d + 'l' + (-d) + ' ' + d + 'l' + (-d) + ' ' + (-d) +
             'z" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".55"/>';
    }
    return out;
  }
  function bgSVG(item, u) {
    var c1 = item.c1, c2 = item.c2, kind = item.art, extra = '', i, j;
    var base = '<defs><linearGradient id="bg' + u + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="#2a0b16"/></linearGradient></defs>' +
      '<rect width="320" height="480" fill="url(#bg' + u + ')"/>' +
      '<circle cx="282" cy="34" r="86" fill="#ffb59d" opacity=".14"/>' +
      '<ellipse cx="160" cy="452" rx="118" ry="17" fill="#000" opacity=".28"/>';
    function shelves(top, rows) {
      /* A real bookcase: side uprights, back panel in shadow, thick
         shelves with a lit front edge, and books of varied height,
         width and cloth colour, some leaning into a gap, some lying
         in stacks. No identical clip-art spines. */
      var out = '<rect x="6" y="' + (top - 14) + '" width="308" height="' + (rows * 92 + 18) + '" fill="#2e1a12"/>' +
        '<rect x="6" y="' + (top - 14) + '" width="10" height="' + (rows * 92 + 18) + '" fill="#4a2f20"/>' +
        '<rect x="304" y="' + (top - 14) + '" width="10" height="' + (rows * 92 + 18) + '" fill="#3a2417"/>' +
        '<rect x="6" y="' + (top - 14) + '" width="308" height="8" fill="#5a3b26"/>';
      var cloth = ['#6e3540','#8a4a3a','#3d5a6e','#33584e','#b3a284','#4a2c38','#74513a','#2f4858','#7d6a4a','#5c3a4a'];
      for (var r = 0; r < rows; r++) {
        var sy = top + r * 92, base = sy + 68, x = 20, b = 0;
        while (x < 292) {
          var w = 9 + ((b * 7 + r * 5) % 9), h = 52 + ((b * 11 + r * 7) % 17);
          var bc = cloth[(b * 3 + r * 4) % cloth.length];
          if ((b + r * 2) % 11 === 7) { /* horizontal stack */
            for (var k = 0; k < 3; k++)
              out += '<rect x="' + (x + k * 2) + '" y="' + (base - 10 - k * 10) + '" width="34" height="9" rx="1.5" fill="' + cloth[(b + k * 3 + r) % cloth.length] + '"/>' +
                '<rect x="' + (x + k * 2 + 3) + '" y="' + (base - 8 - k * 10) + '" width="28" height="4" fill="#d8c9a8" opacity=".8"/>';
            x += 42; b++; continue;
          }
          var lean = (b + r) % 13 === 5 ? ' transform="rotate(7 ' + x + ' ' + base + ')"' : '';
          out += '<g' + lean + '><rect x="' + (x + 1.5) + '" y="' + (base - h + 2) + '" width="' + w + '" height="' + h + '" fill="#000" opacity=".35"/>' +
            '<rect x="' + x + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + bc + '"/>' +
            '<rect x="' + x + '" y="' + (base - h) + '" width="2.4" height="' + h + '" fill="#fff" opacity=".14"/>' +
            '<rect x="' + (x + w - 2.4) + '" y="' + (base - h) + '" width="2.4" height="' + h + '" fill="#000" opacity=".28"/>' +
            '<path d="M' + (x + 2) + ' ' + (base - h + 7) + 'h' + (w - 4) + 'M' + (x + 2) + ' ' + (base - h + 11) + 'h' + (w - 4) +
            'M' + (x + 2) + ' ' + (base - 9) + 'h' + (w - 4) + '" stroke="#d8c9a8" stroke-width="1.4" opacity=".75"/></g>';
          x += w + 1.6 + ((b + r) % 9 === 4 ? 7 : 0); b++;
        }
        out += '<rect x="10" y="' + base + '" width="300" height="7" fill="#5a3b26"/>' +
          '<rect x="10" y="' + base + '" width="300" height="2" fill="#7a5638"/>' +
          '<rect x="10" y="' + (base + 7) + '" width="300" height="6" fill="#000" opacity=".35"/>';
      }
      return out;
    }
    function clock(cx, cy, r) {
      var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f8edd8" stroke="#6b4a2f" stroke-width="5"/>';
      for (var k = 0; k < 12; k++) {
        var a = k * Math.PI / 6;
        out += '<path d="M' + (cx + Math.sin(a) * (r - 9)) + ' ' + (cy - Math.cos(a) * (r - 9)) +
          'L' + (cx + Math.sin(a) * (r - 4)) + ' ' + (cy - Math.cos(a) * (r - 4)) +
          '" stroke="#6b2d40" stroke-width="2.6" stroke-linecap="round"/>';
      }
      return out + '<path d="M' + cx + ' ' + cy + 'L' + cx + ' ' + (cy - r + 13) + 'M' + cx + ' ' + cy +
        'L' + (cx + r * .48) + ' ' + (cy + r * .2) + '" stroke="#381522" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#b8503e"/>';
    }
    if (kind === 'library') {
      extra = shelves(58, 4) + clock(288, 26, 17); /* clock clear of the student's head */
    } else if (kind === 'desk') {
      extra = shelves(36, 2) +
        '<rect x="8" y="352" width="304" height="18" rx="6" fill="#6b4a2f"/>' +
        '<rect x="24" y="370" width="18" height="82" fill="#4a2f20"/><rect x="278" y="370" width="18" height="82" fill="#4a2f20"/>' +
        '<g transform="rotate(-6 62 330)"><rect x="24" y="286" width="78" height="64" rx="5" fill="#f8edd8"/>' +
        '<path d="M34 302h58M34 316h58M34 330h40" stroke="#b7a58e" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M78 336l7 7 13-16" fill="none" stroke="#2f7d66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>' +
        '<path d="M238 352l34-58" stroke="#ff9a82" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M272 294l8-12 3 14z" fill="#f3e5cb"/>' + clock(272, 262, 30) +
        '<path d="M38 286q10-44 44-52" fill="none" stroke="#381522" stroke-width="7"/>' +
        '<path d="M62 218h48l-9 26H71z" fill="#2f7d66"/><circle cx="86" cy="252" r="22" fill="#f3e5cb" opacity=".35"/>';
    } else if (kind === 'window' || kind === 'hall') {
      for (i = 0; i < 3; i++) {
        var wx = 18 + i * 102;
        extra += '<path d="M' + wx + ' 330V96a42 42 0 0 1 84 0v234z" fill="#20313f" stroke="#8a5464" stroke-width="5"/>' +
          '<circle cx="' + (wx + 60) + '" cy="112" r="17" fill="#ffb59d" opacity=".9"/>' +
          '<path d="M' + wx + ' 330q28-46 52-22t32-8v30z" fill="#24382f"/>' +
          '<path d="M' + (wx + 42) + ' 58v272M' + wx + ' 170h84M' + wx + ' 252h84" stroke="#8a5464" stroke-width="4"/>';
      }
      extra += shelves(356, 1) + (kind === 'hall'
        ? clock(160, 46, 28) + '<path d="M14 480V190a146 146 0 0 1 292 0v290" fill="none" stroke="' + c2 + '" stroke-width="5" opacity=".55"/>'
        : '');
    } else if (kind === 'science') {
      for (i = 0; i < 3; i++) {
        var y = 66 + i * 78;
        extra += '<rect x="16" y="' + (y + 44) + '" width="288" height="8" rx="4" fill="#8a5464"/>';
        for (j = 0; j < 9; j++) {
          if (j > 3 && j < 6) continue;
          var x = 28 + j * 32, cols = ['#ff9a82','#f3e5cb','#8fe0bd','#8ec9e8','#ffb59d'];
          extra += '<rect x="' + x + '" y="' + y + '" width="13" height="44" rx="6" fill="#f8edd8" opacity=".92"/>' +
            '<rect x="' + (x + 2) + '" y="' + (y + 19 + ((j + i) % 3) * 5) + '" width="9" height="' + (22 - ((j + i) % 3) * 5) + '" rx="4" fill="' + cols[(j + i) % 5] + '"/>' +
            '<rect x="' + (x - 1) + '" y="' + (y - 6) + '" width="15" height="9" rx="3" fill="' + cols[(j + i + 2) % 5] + '"/>';
        }
      }
      extra += '<rect x="8" y="366" width="304" height="18" rx="6" fill="#6b4a2f"/>' +
        '<path d="M52 366v-34q0-10 12-14l28-10" fill="none" stroke="#381522" stroke-width="8"/>' +
        '<rect x="82" y="292" width="34" height="13" rx="6" fill="#3d6f92" transform="rotate(24 99 298)"/>';
    } else if (kind === 'garden') {
      extra = '<circle cx="262" cy="66" r="30" fill="#ffb59d"/><circle cx="262" cy="66" r="46" fill="#ffb59d" opacity=".18"/>' +
        '<path d="M0 360q70-42 150-12t170-8v140H0z" fill="#24382f"/>' +
        '<rect x="18" y="196" width="86" height="150" fill="#542334"/><path d="M8 198l53-38 53 38z" fill="#381522"/>';
      for (i = 0; i < 6; i++)
        extra += '<rect x="' + (32 + (i % 3) * 26) + '" y="' + (222 + Math.floor(i / 3) * 52) +
          '" width="15" height="28" rx="7" fill="#f3e5cb" opacity=".9"/>';
      for (i = 0; i < 12; i++) {
        var px = 16 + i * 27, ph = 54 + (i * 37) % 70;
        if (i > 4 && i < 8) continue;
        extra += '<path d="M' + px + ' 470q' + (i % 2 ? 14 : -14) + ' ' + (-ph / 2) + ' 0 ' + (-ph) +
          '" fill="none" stroke="#3f9c7c" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="' + (px - 10) + '" cy="' + (470 - ph + 16) + '" rx="15" ry="7" fill="#8fe0bd" transform="rotate(-32 ' + (px - 10) + ' ' + (470 - ph + 16) + ')"/>' +
          (i % 3 === 0 ? '<circle cx="' + px + '" cy="' + (462 - ph) + '" r="7" fill="#ff9a82"/>' : '');
      }
    } else { /* dawn, campus */
      extra = '<circle cx="160" cy="226" r="58" fill="#ffb59d"/><circle cx="160" cy="226" r="88" fill="#ffb59d" opacity=".18"/>';
      for (i = 0; i < 5; i++) {
        var bx2 = i * 70 - 12, bh = 150 + (i * 47) % 90;
        extra += '<rect x="' + bx2 + '" y="' + (480 - bh) + '" width="64" height="' + bh + '" fill="#381522"/>' +
          '<path d="M' + (bx2 - 4) + ' ' + (480 - bh) + 'l36-26 36 26z" fill="#2a0b16"/>';
        for (var wy = 480 - bh + 22; wy < 450; wy += 34)
          for (j = 0; j < 3; j++)
            if ((i + j + wy) % 3) extra += '<rect x="' + (bx2 + 9 + j * 19) + '" y="' + wy +
              '" width="10" height="17" rx="5" fill="#f3e5cb" opacity=".92"/>';
      }
      if (kind === 'campus') extra += clock(160, 96, 30);
    }
    return base + extra;
  }
  function effectSVG(item) {
    var out = '', i, x, y;
    if (item.art === 'pulse')
      return '<path d="' + pulsePath(20,250,280,86) + '" fill="none" stroke="' + item.c1 + '" stroke-width="5" opacity=".75" stroke-linejoin="round" stroke-linecap="round"/>';
    if (item.art === 'rings') {
      for (i = 0; i < 4; i++) out += '<ellipse cx="160" cy="252" rx="' + (82+i*22) + '" ry="' + (150+i*24) + '" fill="none" stroke="' + (i%2?item.c2:item.c1) + '" stroke-width="3" opacity="' + (.65-i*.13) + '"/>';
      return out;
    }
    for (i = 0; i < 26; i++) {
      var ang = i / 26 * Math.PI * 2;
      x = 160 + Math.cos(ang) * (104 + (i % 3) * 20); y = 250 + Math.sin(ang) * (178 + (i % 4) * 16);
      var c = i % 2 ? item.c2 : item.c1;
      if (item.art === 'stars')
        out += '<path d="M' + x + ' ' + (y-9) + 'l2.6 6 6.4.6-4.8 4.2 1.5 6.2-5.7-3.4-5.7 3.4 1.5-6.2-4.8-4.2 6.4-.6z" fill="' + c + '"/>';
      else if (item.art === 'confetti' || item.art === 'geo')
        out += '<rect x="' + (x-5) + '" y="' + (y-3) + '" width="10" height="6" rx="2" fill="' + c + '" transform="rotate(' + (i*37%160-80) + ' ' + x + ' ' + y + ')"/>';
      else if (item.art === 'burst')
        out += '<path d="M' + x + ' ' + y + 'l' + (Math.cos(ang)*16) + ' ' + (Math.sin(ang)*16) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>';
      else /* dust motes drifting in the light, not cartoon sparkles */
        out += '<circle cx="' + x + '" cy="' + y + '" r="' + (1.2 + (i % 3) * 0.8) + '" fill="' + c + '" opacity=".5"/>';
    }
    return out;
  }
  function topDetail(item, u, garment) {
    if (item.art === 'pulse' || item.art === 'monitor')
      return '<path d="' + pulsePath(112,196,96,34) + '" fill="none" stroke="' + item.c2 + '" stroke-width="3.4" stroke-linejoin="round"/>' +
             (item.art === 'monitor' ? '<rect x="108" y="166" width="104" height="52" rx="9" fill="none" stroke="' + item.c2 + '" stroke-width="2" opacity=".65"/>' : '');
    if (item.art === 'geo') return '<clipPath id="tc' + u + '"><path d="' + (garment || 'M104 118q56-18 112 0l10 132q-66 14-132 0z') + '"/></clipPath><g clip-path="url(#tc' + u + ')">' + geoPattern(item.c2, 96, 126, 140, 130, 24) + '</g>';
    if (item.art === 'dawn')
      return '<circle cx="160" cy="202" r="25" fill="' + item.c2 + '"/><path d="M104 228q28-18 56 0t56 0v22q-56 12-112 0z" fill="#451827" opacity=".75"/>';
    if (item.art === 'honours')
      return geoPattern(item.c2, 112, 150, 100, 92, 26) +
        '<path d="M160 158l5 11 12 1.4-9 8 2.6 11.8L160 184l-10.6 6.2L152 178.4l-9-8 12-1.4z" fill="' + item.c2 + '"/>';
    if (item.art === 'trim')
      return '<path d="M100 238q60 13 120 0" fill="none" stroke="' + item.c2 + '" stroke-width="5"/>';
    return '';
  }
  /* Hair and covering, drawn over the same face for everyone. Short is
     the original launch shape untouched. Long hair and braids fall in
     front of the shoulders (the head is drawn after the coat), a scrub
     cap sits over any of them including the hijab, and the hijab covers
     hair, ears and neck and drapes to the chest, with its own colours so
     a mint covering never means mint eyebrows. */
  function hairSVG(a, hairOpt, coveringOpt) {
    var c = hairOpt.c, d = hairOpt.dark, out = '';
    if (a.hairStyle === 'short')
      return '<path d="M124 52q-4-36 36-38q40 2 36 38q-4-18-16-22q-20-7-40 0q-12 4-16 22z" fill="' + c + '"/>';
    if (a.hairStyle === 'bald')
      return '<ellipse cx="147" cy="33" rx="17" ry="8" fill="#fff" opacity=".14" transform="rotate(-16 147 33)"/>';
    if (a.hairStyle === 'curly') {
      out = '<path d="M122 60q-8-42 38-44q46 2 38 44q-6-18-18-23q-20-6-40 0q-12 5-18 23z" fill="' + c + '"/>';
      [[124,50,10],[128,35,11],[140,25,11],[156,21,11],[172,22,11],[186,28,11],
       [194,41,10],[196,58,9],[124,64,8]].forEach(function (q) {
        out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + c + '"/>' +
               '<path d="M' + (q[0]-5) + ' ' + (q[1]+2) + 'q5-7 11-3" fill="none" stroke="#fff" ' +
               'stroke-width="2.2" stroke-linecap="round" opacity=".16"/>';
      });
      return out;
    }
    if (a.hairStyle === 'long')
      return '<path d="M130 28q-18 8-18 44l2 104q0 14 9 20q5-9 11-10q5 7 11 8q-5-44-3-86q2-42-4-66q-3-10-8-14z" fill="' + c + '"/>' +
        '<path d="M190 28q18 8 18 44l-2 104q0 14-9 20q-5-9-11-10q-5 7-11 8q5-44 3-86q-2-42 4-66q3-10 8-14z" fill="' + c + '"/>' +
        '<path d="M124 60q2 60 4 118M133 52q2 66 6 128M196 60q-2 60-4 118M187 52q-2 66-6 128" fill="none" stroke="' + d + '" stroke-width="3" opacity=".55"/>' +
        '<path d="M122 56q-6-42 38-44q44 2 38 44q-5-20-17-26q-21-8-42 0q-12 6-17 26z" fill="' + c + '"/>' +
        '<path d="M160 13q-2 9 0 17" fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>';
    if (a.hairStyle === 'braids') {
      /* Three braids a side: a thick strand with darker segments laid
         over it, lengths varied so they read as braids, not a helmet. */
      [[118,178],[127,194],[136,170],[202,178],[193,194],[184,170]].forEach(function (q) {
        var x = q[0], end = q[1], bend = x < 160 ? -5 : 5;
        var strand = 'M' + x + ' 46q' + bend + ' 44 ' + (bend/2) + ' 82q' + (-bend/2) + ' 30 0 ' + (end-128);
        out += '<path d="' + strand + '" fill="none" stroke="' + c + '" stroke-width="9.5" stroke-linecap="round"/>' +
               '<path d="' + strand + '" fill="none" stroke="#000" stroke-width="9.5" stroke-dasharray="3.2 8.8" opacity=".34"/>' +
               '<path d="' + strand + '" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2.4 9.6" stroke-dashoffset="6" opacity=".22"/>' +
               '<circle cx="' + x + '" cy="' + end + '" r="4" fill="' + d + '"/>';
      });
      return out +
        '<path d="M122 56q-6-42 38-44q44 2 38 44q-5-20-17-26q-21-8-42 0q-12 6-17 26z" fill="' + c + '"/>' +
        '<path d="M136 20q-6 12-5 26M160 14v20M184 20q6 12 5 26M148 16q-3 10-2 20M172 16q3 10 2 20" fill="none" stroke="' + d + '" stroke-width="3" opacity=".65"/>';
    }
    /* Hijab: one even-odd shape (outer drape, face opening), an undercap
       band, and soft folds. The opening clears the brows and ends at
       the chin, so the same face shows through. */
    var hc = coveringOpt.c, hd = coveringOpt.dark;
    return '<path fill-rule="evenodd" d="M160 10q42 0 46 44q3 32-2 56q11 16 9 34q-2 12-17 16q-36 8-72 0q-15-4-17-16q-2-18 9-34q-5-24-2-56q4-44 46-44z' +
      'M160 30q28 0 30 32q1 26-9 38q-8 8-21 8t-21-8q-10-12-9-38q2-32 30-32z" fill="' + hc + '"/>' +
      '<path d="M133 46q5-18 27-18q22 0 27 18q-13-9-27-9t-27 9z" fill="' + hd + '"/>' +
      '<path d="M121 102q9 24 5 48M199 102q-9 24-5 48M139 124q21 9 42 0" fill="none" stroke="' + hd + '" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M116 58q-2 30 3 52" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".14"/>';
  }
  /* Realistic character paint (Dec 11 2026 picture rule): the same
     human-proportioned student, every customization and shop item,
     repainted from flat colour to modelled light and shadow. Each
     filled shape (skin, hair, clothing, bags, shoes, kit) gets a
     cylindrical gradient lit from the left with a soft terminator and
     a faint reflected edge, so limbs and garments read as volume
     instead of clip-art. Overlay shadows (#000/#fff) and text are
     left alone; no geometry, ID or save data changes. Original SVG
     illustration, not a photograph. */
  function realisticPaint(s, u) {
    var used = {}, defs = '';
    function shade(h, f) {
      var c = [1,3,5].map(function (i) { return parseInt(h.slice(i,i+2),16); });
      return '#' + c.map(function (v) {
        v = Math.max(0, Math.min(255, Math.round(f >= 1 ? v+(255-v)*(f-1) : v*f)));
        return (v<16?'0':'') + v.toString(16); }).join('');
    }
    s = s.replace(/<(path|circle|ellipse|rect|polygon)\b[^>]*>/g, function (tag) {
      var m = tag.match(/fill="(#[0-9a-fA-F]{6})"/);
      if (!m) return tag;
      var h = m[1].toLowerCase(), id = 'rp' + u + h.slice(1);
      if (!used[id]) { used[id] = 1;
        defs += '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0.18">' +
          '<stop offset="0" stop-color="' + shade(h,0.78) + '"/>' +
          '<stop offset=".22" stop-color="' + shade(h,1.16) + '"/>' +
          '<stop offset=".52" stop-color="' + shade(h,1) + '"/>' +
          '<stop offset=".86" stop-color="' + shade(h,0.72) + '"/>' +
          '<stop offset="1" stop-color="' + shade(h,0.84) + '"/></linearGradient>'; }
      return tag.replace(m[0], 'fill="url(#' + id + ')"');
    });
    return '<defs>' + defs + '</defs>' + s;
  }

  function characterSVG(equipped, opts) {
    opts = opts || {};
    var u = String(opts.uid || Math.random().toString(36).slice(2, 8)).replace(/[^A-Za-z0-9]/g, '');
    function it(slot) { return ITEM_BY_ID[equipped[slot]] || ITEM_BY_ID[DEFAULT_EQUIPPED[slot]]; }
    var top = it('top'), bot = it('bottom'), coat = it('coat'), head = it('head'),
        kit = it('accessory'), shoes = it('shoes'), bag = it('bag');
    var geo = appearanceGeometry(opts.appearance), a = geo.appearance;
    var tone = appearanceOption('skin', a.skin), hairOpt = appearanceOption('hairColor', a.hairColor);
    var skin = tone.skin, skinD = tone.shade, hair = hairOpt.c;
    var P = geo.profile;
    function num(v) { return Math.round(v * 1000) / 1000; }
    /* Identity emits no wrapper at all: that is what keeps the default
       student, and every shop item on that student, byte-exact. */
    function scaleX(content, sx) {
      return !content || sx === 1 ? content
        : '<g transform="translate(160 0) scale(' + num(sx) + ' 1) translate(-160 0)">' + content + '</g>';
    }
    /* Carried kit and bags translate; they are never stretched wide. */
    function shifted(content, dx) {
      return !content || !dx ? content
        : '<g transform="translate(' + num(dx) + ' 0)">' + content + '</g>';
    }
    function n1(v) { return Math.round(v * 10) / 10; }
    /* A point by signed offset from the centre line, for silhouettes. */
    function at(offset, y) { return n1(160 + offset) + ' ' + y; }
    var s = bgSVG(it('background'), u) + effectSVG(it('effect'));
    var fig = '', part = '';

    /* bag behind the body */
    if (bag.art === 'pack' || bag.art === 'geopack')
      part += '<rect x="206" y="128" width="58" height="118" rx="24" fill="' + bag.c1 + '"/>' +
        '<rect x="216" y="176" width="38" height="48" rx="12" fill="#000" opacity=".18"/>' +
        '<path d="M216 176h38" stroke="' + bag.c2 + '" stroke-width="4"/>' +
        (bag.art === 'geopack' ? geoPattern(bag.c2, 214, 140, 48, 96, 20) : '') +
        '<rect x="228" y="112" width="20" height="24" rx="10" fill="none" stroke="' + bag.c1 + '" stroke-width="7"/>';
    if (bag.art === 'tote' || bag.art === 'satchel')
      part += '<path d="M232 252l8 92q1 12 14 12h34q13 0 14-12l6-92z" fill="' + bag.c1 + '"/>' +
        '<path d="M232 252h76l-4 30h-68z" fill="#000" opacity=".16"/>' +
        '<rect x="256" y="274" width="22" height="14" rx="4" fill="' + bag.c2 + '"/>' +
        /* The launch strap ends where the launch shoulder is. On any
           other body it is rerouted to that shoulder (in bag-local
           units, before the bag shift), so it never floats in the library
           beside a slimmer student. */
        (geo.legacy && geo.torso === 1
          ? '<path d="M244 252q-8-70 24-118" fill="none" stroke="' + bag.c1 + '" stroke-width="8"/>'
          : '<path d="M244 252Q' + n1(178 + (P.shoulder + 16) * geo.torso - geo.shift.tote) +
            ' 190 ' + n1(160 + (P.shoulder + 10) * geo.torso - geo.shift.tote) +
            ' 126" fill="none" stroke="' + bag.c1 + '" stroke-width="8"/>');

    fig += shifted(part, (bag.art === 'pack' || bag.art === 'geopack')
                         ? geo.shift.pack : geo.shift.tote); part = '';

    /* Hoodie trousers: waistband, drawstring, pockets, seams, cuffs.
       Off the launch silhouette the whole leg is redrawn from the
       profile, hip through thigh to ankle, so wider hips taper into
       the trousers instead of sitting on them as a patch, and the gap
       between the legs (crotch y 307) is never filled. */
    var trousers = geo.legacy
      ? 'M104 238h112C222 262 220 296 214 330C210 366 208 404 209 436q0 8-9 8h-25q-8 0-9-8L160 308L154 436q-1 8-9 8h-25q-9 0-9-8C112 404 110 366 106 330C100 296 98 262 104 238z'
      : 'M102 238h116C' + at(63, 250) + ' ' + at(P.hip, 262) + ' ' + at(P.hip, 286) +
        'C' + at(P.hip, 314) + ' ' + at(P.leg + 5, 344) + ' ' + at(P.leg + 2, 382) +
        'L' + at(P.leg, 434) + 'q0 10-11 10H181q-9 0-10-9L160 307L149 435q-1 9-10 9H' +
        n1(171 - P.leg) + 'q-11 0-11-10L' + at(-P.leg - 2, 382) +
        'C' + at(-P.leg - 5, 344) + ' ' + at(-P.hip, 314) + ' ' + at(-P.hip, 286) +
        'C' + at(-P.hip, 262) + ' ' + at(-63, 250) + ' 102 238z';
    part += '<path d="' + trousers + '" fill="' + bot.c1 + '"/>' +
      '<path d="M160 238v70' + (geo.legacy ? 'M102 258h116'
        : 'M' + at(5 - P.hip, 258) + 'H' + n1(155 + P.hip)) +
      '" stroke="#000" stroke-width="3" opacity=".22"/>' +
      '<path d="M150 248q10 8 20 0M156 252l-5 24M165 252l6 22" fill="none" stroke="' + bot.c2 + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="151" cy="279" r="3.4" fill="' + bot.c2 + '"/><circle cx="171" cy="277" r="3.4" fill="' + bot.c2 + '"/>' +
      '<path d="M106 262q20 4 24 22l-4 26q-14 2-24-4zM214 262q-20 4-24 22l4 26q14 2 24-4z" fill="#000" opacity=".14"/>' +
      '<path d="M106 262q20 4 24 22M214 262q-20 4-24 22" fill="none" stroke="#000" stroke-width="3" opacity=".28"/>' +
      '<path d="' + (geo.legacy ? 'M96 424h52M172 424h52'
        : 'M' + at(2 - P.leg, 424) + 'H148M172 424H' + n1(158 + P.leg)) +
      '" stroke="#000" stroke-width="4" opacity=".2"/>';
    if (bot.art === 'cargo' || bot.art === 'honours')
      part += '<rect x="98" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/><rect x="184" y="326" width="38" height="48" rx="7" fill="#000" opacity=".16"/>' +
        '<path d="M98 342h38M184 342h38" stroke="' + bot.c2 + '" stroke-width="3.4"/>' +
        '<circle cx="117" cy="350" r="3.4" fill="' + bot.c2 + '"/><circle cx="203" cy="350" r="3.4" fill="' + bot.c2 + '"/>';
    if (bot.art === 'piped' || bot.art === 'honours')
      part += geo.legacy
        ? '<path d="M100 252l-4 178M220 252l4 178" stroke="' + bot.c2 + '" stroke-width="5"/>'
        : '<path d="M' + at(-60, 252) + 'C' + at(6 - P.hip, 266) + ' ' + at(6 - P.hip, 300) + ' ' +
          at(2 - P.leg, 360) + 'L' + at(5 - P.leg, 430) +
          'M' + at(60, 252) + 'C' + at(P.hip - 6, 266) + ' ' + at(P.hip - 6, 300) + ' ' +
          at(P.leg - 2, 360) + 'L' + at(P.leg - 5, 430) +
        '" fill="none" stroke="' + bot.c2 + '" stroke-width="5"/>';
    if (bot.art === 'geo') part += geoPattern(bot.c2, 108, 280, 108, 140, 26);

    fig += scaleX(part, geo.legs * 0.84); part = ''; /* adult proportions: legs narrower than the old slab silhouette */

    /* shoes: shifted to the leg stance, never stretched with it */
    [0, 1].forEach(function (side) {
      var x = side ? 172 : 112, dir = side ? 1 : -1, shoe = '';
      /* A real trainer seen from the front three-quarter: heel counter
         under the ankle, tongue and crossed laces, toe box curving
         away, midsole and a darker outsole. Adult size, not clown shoes. */
      shoe += '<ellipse cx="' + (x+23) + '" cy="458" rx="27" ry="4.5" fill="#000" opacity=".35"/>' +
        '<path d="M' + (x+6) + ' 452q-2-12 2-18q3-5 10-6h7q6 1 8 5q6 3 7 10q1 6-3 9q-15 4-31 0z" fill="' + shoes.c1 + '"/>' +
        '<path d="M' + (x+11) + ' 430q7-3 14 0l2 9q-9 3-18 0z" fill="#000" opacity=".24"/>' +
        '<path d="M' + (x+12) + ' 434l12 4M' + (x+24) + ' 434l-12 4M' + (x+11) + ' 441l14 4M' + (x+25) + ' 441l-14 4" stroke="' + shoes.c2 + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M' + (x+5) + ' 446q13 5 28 2q5-1 7-4q2 6-3 8q-16 4-32 0q-3-3 0-6z" fill="#000" opacity=".18"/>' +
        '<path d="M' + (x+3) + ' 452h36q5 0 5 4q0 4-6 4h-34q-6 0-6-4q0-4 5-4z" fill="#e8e0d0"/>' +
        '<path d="M' + x + ' 458h42" stroke="#8a7a68" stroke-width="2.6" stroke-linecap="round"/>';
      if (shoes.art === 'cushion' || shoes.art === 'honours')
        shoe += '<path d="M' + (x+8) + ' 454h40" stroke="' + shoes.c2 + '" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="6 5"/>';
      if (shoes.art === 'pulse')
        shoe += '<path d="' + pulsePath(x+10, 446, 34, 10) + '" fill="none" stroke="' + shoes.c2 + '" stroke-width="2.2"/>';
      var dx = dir * 36 * (geo.legs - 1);
      part += dx === 0 ? shoe : '<g transform="translate(' + num(dx) + ' 0)">' + shoe + '</g>';
    });

    fig += part; part = '';

    /* Arms: scrub sleeves at the shoulder, forearms, hands. Absolute
       mirrored points, so both sides match exactly. Off the launch
       silhouette the arm is redrawn from the profile and hangs clear
       of the waist: the launch forearm is a thick slab against the
       body, and leaving it there would hide the very waist the shape
       slider is for. Arm width follows the body too. */
    [0, 1].forEach(function (side) {
      var m = side ? 1 : -1;
      function X(o) { return n1(160 + m * o); }
      function poly(points, fill) {
        return '<path d="M' + points.map(function (q) { return X(q[0]) + ' ' + q[1]; }).join('L') +
               'Z" fill="' + fill + '" stroke="' + fill + '" stroke-width="10" stroke-linejoin="round"/>';
      }
      var layered = coat.art === 'lab' || coat.art === 'senior' || coat.art === 'jacket';
      var longSleeve = true, sleeve = layered ? coat : top; /* hoodies cover arms */
      if (geo.legacy) {
        part += poly([[50,188],[76,184],[82,278],[62,286]], skin) +
          '<ellipse cx="' + X(72) + '" cy="298" rx="12" ry="18" fill="' + skin + '"/>' +
          '<path d="M' + X(66) + ' 306v11M' + X(73) + ' 308v11M' + X(80) + ' 304v10" stroke="' + skinD + '" stroke-width="2.4" stroke-linecap="round"/>' +
          poly([[34,114],[58,118],[73,140],[79,188],[45,195],[37,142]], sleeve.c1) +
          '<path d="M' + X(45) + ' 192L' + X(79) + ' 186" stroke="#000" stroke-width="3" opacity=".22"/>';
        if (longSleeve)
          part += poly([[48,188],[78,184],[84,272],[60,280]], sleeve.c1) +
               '<path d="M' + X(60) + ' 272L' + X(84) + ' 266" stroke="' + coat.c2 + '" stroke-width="4"/>';
        return;
      }
      /* Poly points sit 5 units inside the drawn edge (the 10-wide
         round stroke), so the forearm itself starts 4 units clear of
         the waist and is profile.arm wide. */
      var inner = P.waist + 9, outer = P.waist + P.arm - 1;
      var hand = P.waist + 4 + P.arm / 2;
      part += poly([[inner,188],[outer-2,184],[outer,278],[inner+5,286]], skin) +
        '<ellipse cx="' + X(hand) + '" cy="298" rx="11.5" ry="18" fill="' + skin + '"/>' +
        '<path d="M' + X(hand-6) + ' 306v11M' + X(hand) + ' 308v11M' + X(hand+6) +
        ' 304v10" stroke="' + skinD + '" stroke-width="2.4" stroke-linecap="round"/>' +
        poly([[P.shoulder-20,114],[P.shoulder+2,118],[P.shoulder+15,140],[outer+4,188],
              [inner-5,195],[P.shoulder-17,142]], sleeve.c1) +
        '<path d="M' + X(inner-5) + ' 192L' + X(outer+4) + ' 186" stroke="#000" stroke-width="3" opacity=".22"/>';
      if (longSleeve)
        part += poly([[inner-2,188],[outer+1,184],[outer+3,272],[inner+4,280]], sleeve.c1) +
             '<path d="M' + X(inner+4) + ' 272L' + X(outer+3) + ' 266" stroke="' + coat.c2 + '" stroke-width="4"/>';
    });

    /* Hoodie top: shoulders, crew neck, drawstrings, kangaroo pocket. Off the
       launch silhouette the outline runs shoulder, chest, waist, hem
       from the profile, with princess seams following the same line,
       patch pockets moved in to the waist, and printed detail clipped
       to the garment so a chart grid or sunrise cannot float off it.
       The crew neck and hem are the same on every body. */
    var topPath = geo.legacy ? 'M104 118q56-18 112 0l10 132q-66 14-132 0z'
      : 'M' + at(-P.shoulder, 118) + 'q' + n1(P.shoulder) + ' -18 ' + n1(2 * P.shoulder) + ' 0' +
        'C' + at(P.shoulder + 4, 136) + ' ' + at(P.chest, 144) + ' ' + at(P.chest, 162) +
        'C' + at(P.chest, 180) + ' ' + at(P.waist + 2, 188) + ' ' + at(P.waist, 202) +
        'C' + at(P.waist + 3, 224) + ' ' + at(P.hem - 2, 236) + ' ' + at(P.hem, 250) +
        'q' + n1(-P.hem) + ' 14 ' + n1(-2 * P.hem) + ' 0' +
        'C' + at(2 - P.hem, 236) + ' ' + at(-P.waist - 3, 224) + ' ' + at(-P.waist, 202) +
        'C' + at(-P.waist - 2, 188) + ' ' + at(-P.chest, 180) + ' ' + at(-P.chest, 162) +
        'C' + at(-P.chest, 144) + ' ' + at(-P.shoulder - 4, 136) + ' ' + at(-P.shoulder, 118) + 'z';
    var detail = topDetail(top, u, topPath);
    if (!geo.legacy && detail)
      detail = '<clipPath id="sc' + u + '"><path d="' + topPath + '"/></clipPath>' +
               '<g clip-path="url(#sc' + u + ')">' + detail + '</g>';
    function seam(side) {
      return 'M' + at(side * (P.shoulder - 12), 122) +
        'C' + at(side * (P.chest - 13), 146) + ' ' + at(side * (P.chest - 14), 168) + ' ' +
        at(side * (P.waist - 12), 200) +
        'C' + at(side * (P.waist - 9), 224) + ' ' + at(side * (P.hem - 15), 238) + ' ' +
        at(side * (P.hem - 14), 248);
    }
    var pocketOuter = Math.min(52, P.waist + 1);
    var pockets = '<path d="M122 252l10-40h56l10 40q-38 9-76 0z" fill="#000" opacity=".16"/>' +
      '<path d="M132 212l16 18M188 212l-16 18" stroke="#000" stroke-width="3.4" opacity=".3"/>' +
      '<path d="M126 248q34 8 68 0" fill="none" stroke="#fff" stroke-width="1.8" opacity=".3" stroke-dasharray="4 4"/>';
    part += '<path d="' + topPath + '" fill="' + top.c1 + '"/>' +
      '<path d="' + (geo.legacy ? 'M104 118q10 66 4 132M216 118q-10 66-4 132'
                                : seam(-1) + seam(1)) +
      '" fill="none" stroke="#000" stroke-width="3" opacity=".18"/>' +
      /* Modest crew neck, hood resting behind the shoulders, drawstrings. */
      '<path d="M124 112q36-20 72 0l-6 14q-30-13-60 0z" fill="#000" opacity=".24"/>' +
      '<path d="M134 106q26 14 52 0q-3 16-26 17q-23-1-26-17z" fill="' + top.c2 + '"/>' +
      '<path d="M148 120v34M172 120v34" stroke="' + top.c2 + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="148" cy="158" r="4" fill="' + top.c2 + '"/><circle cx="172" cy="158" r="4" fill="' + top.c2 + '"/>' +
      detail + '<path d="M118 150q6 44 2 84M202 150q-6 44-2 84M132 238q28 7 56 0" fill="none" stroke="#000" stroke-width="3" opacity=".13" stroke-linecap="round"/>' +
      '<path d="M126 148q5 42 1 80" fill="none" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>' +
      /* cloth drape: folds falling from chest and elbows, hem shadow */
      '<path d="M138 132q-4 40 2 78M182 132q4 40-2 78M160 170q-2 30 0 58M112 190q14 8 24 6M208 190q-14 8-24 6M118 236q42 10 84 0" fill="none" stroke="#000" stroke-width="2.6" opacity=".16" stroke-linecap="round"/>' +
      '<path d="M142 134q-3 38 2 74M186 134q3 38-2 74" fill="none" stroke="#fff" stroke-width="2.2" opacity=".10" stroke-linecap="round"/>' + pockets;

    /* Coat or layer, worn open over the hoodie. Off the launch
       silhouette each panel is cut to the same profile with a loose
       margin, so a coat follows the waist and drapes over the hips
       instead of hanging as a rectangle that hides the body. */
    function panel(side, long) {
      var hemY = long ? 312 : 258, inner = long ? 18 : 14;
      var margin = long ? 9 : 5;
      return 'M' + at(side * (long ? 28 : 30), long ? 104 : 106) +
        'L' + at(side * (P.shoulder + (long ? 7 : 6)), long ? 116 : 118) +
        'C' + at(side * (P.chest + 8), 140) + ' ' + at(side * (P.chest + 6), 150) + ' ' +
        at(side * (P.chest + 6), 168) +
        'C' + at(side * (P.chest + 6), 190) + ' ' + at(side * (P.waist + 10), 196) + ' ' +
        at(side * (P.waist + margin), 214) +
        'C' + at(side * (P.waist + 10), long ? 252 : 232) + ' ' +
        at(side * (P.hem + margin - 1), long ? 282 : 246) + ' ' +
        at(side * (P.hem + margin), hemY) +
        'Q' + at(side * (P.hem - 10), hemY + 9) + ' ' + at(side * inner, hemY + 6) +
        (long ? 'L' + at(side * 12, 168) + 'L' + at(side * 34, 130) + 'z'
              : 'L' + at(side * 10, 158) + 'L' + at(side * 34, 124) + 'z');
    }
    if (coat.art === 'lab' || coat.art === 'senior') {
      part += (geo.legacy
        ? '<path d="M132 104l-34 12-8 196q26 10 52 6l6-150-22-38z" fill="' + coat.c1 + '"/>' +
          '<path d="M188 104l34 12 8 196q-26 10-52 6l-6-150 22-38z" fill="' + coat.c1 + '"/>'
        : '<path d="' + panel(-1, true) + '" fill="' + coat.c1 + '"/>' +
          '<path d="' + panel(1, true) + '" fill="' + coat.c1 + '"/>') +
        '<path d="M132 104l-6 26 22 38-14-58zM188 104l6 26-22 38 14-58z" fill="#e8d5b4"/>' +
        '<path d="M126 130l22 38M194 130l-22 38" fill="none" stroke="' + coat.c2 + '" stroke-width="3.4"/>' +
        '<rect x="98" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<rect x="186" y="252" width="38" height="44" rx="6" fill="#000" opacity=".08"/>' +
        '<path d="M98 252h38M186 252h38" stroke="#b7a58e" stroke-width="3.4"/>' +
        '<circle cx="150" cy="210" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="244" r="4" fill="' + coat.c2 + '"/><circle cx="150" cy="278" r="4" fill="' + coat.c2 + '"/>';
      if (coat.art === 'senior')
        part += '<path d="M104 150h24M192 150h24" stroke="' + coat.c2 + '" stroke-width="5"/>' +
             '<circle cx="206" cy="176" r="10" fill="' + coat.c2 + '"/><path d="M206 170v12M200 176h12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>';
    } else if (coat.art === 'vest' || coat.art === 'jacket') {
      part += (geo.legacy
        ? '<path d="M130 106l-32 12-6 140q28 10 54 4l4-104-24-34z" fill="' + coat.c1 + '"/>' +
          '<path d="M190 106l32 12 6 140q-28 10-54 4l-4-104 24-34z" fill="' + coat.c1 + '"/>'
        : '<path d="' + panel(-1, false) + '" fill="' + coat.c1 + '"/>' +
          '<path d="' + panel(1, false) + '" fill="' + coat.c1 + '"/>') +
        '<path d="M150 158l-4 104M170 158l4 104" stroke="' + coat.c2 + '" stroke-width="4" stroke-dasharray="6 5"/>' +
        '<rect x="128" y="176" width="7" height="16" rx="3" fill="' + coat.c2 + '"/>' +
        '<path d="M104 226l30-10M216 226l-30-10" stroke="#000" stroke-width="4" opacity=".25"/>' +
        '<path d="M126 104q34-14 68 0l-8 18q-26-10-52 0z" fill="' + coat.c1 + '"/>';
    }

    fig += scaleX(part, geo.torso * 0.88); part = '';

    /* Neck, head, hair, face. Eyes, brows, nose and mouth never change;
       off the launch silhouette only the neck width, cheek, jaw and
       chin follow the profile. Under a hijab the face is kept wide
       enough to fill the opening, and the covering hides the neck. */
    var cheek = a.hairStyle === 'hijab' ? Math.max(P.cheek, 33) : P.cheek;
    var jaw = a.hairStyle === 'hijab' ? Math.max(P.jaw, 23) : P.jaw;
    var headBase = geo.legacy
      ? '<rect x="146" y="82" width="28" height="34" rx="10" fill="' + skin + '"/>' +
        '<path d="M146 92q14 10 28 0v14q-14 8-28 0z" fill="' + skinD + '" opacity=".55"/>' +
        '<ellipse cx="124" cy="66" rx="7" ry="11" fill="' + skin + '"/><ellipse cx="196" cy="66" rx="7" ry="11" fill="' + skin + '"/>' +
        '<path d="M126 44q0-24 34-24t34 24q2 34-10 50q-10 12-24 12t-24-12q-12-16-10-50z" fill="' + skin + '"/>'
      : '<rect x="' + n1(160 - P.neck) + '" y="82" width="' + n1(2 * P.neck) +
        '" height="34" rx="10" fill="' + skin + '"/>' +
        '<path d="M' + n1(160 - P.neck) + ' 92q' + n1(P.neck) + ' 10 ' + n1(2 * P.neck) +
        ' 0v14q' + n1(-P.neck) + ' 8 ' + n1(-2 * P.neck) + ' 0z" fill="' + skinD + '" opacity=".55"/>' +
        '<ellipse cx="' + n1(158 - cheek) + '" cy="66" rx="7" ry="11" fill="' + skin +
        '"/><ellipse cx="' + n1(162 + cheek) + '" cy="66" rx="7" ry="11" fill="' + skin + '"/>' +
        '<path d="M160 20C' + at(cheek - 6, 20) + ' ' + at(cheek, 30) + ' ' + at(cheek, 48) +
        'C' + at(cheek, 70) + ' ' + at(jaw + 5, 86) + ' ' + at(jaw, 97) +
        'C' + at(jaw - 4, 104) + ' ' + at(12, P.chin) + ' 160 ' + P.chin +
        'C' + at(-12, P.chin) + ' ' + at(4 - jaw, 104) + ' ' + at(-jaw, 97) +
        'C' + at(-jaw - 5, 86) + ' ' + at(-cheek, 70) + ' ' + at(-cheek, 48) +
        'C' + at(-cheek, 30) + ' ' + at(6 - cheek, 20) + ' 160 20z" fill="' + skin + '"/>';
    /* Facial hair, in the hair colour, fitted to the jaw: none, a light
       shadow, a mustache, a goatee, the launch short beard, or a full
       beard with sideburns and mustache. A free choice on any body;
       under a hijab it is covered rather than drawn, and the stored
       choice returns when the hair changes. */
    function facialHairSVG() {
      if (a.facialHair === 'none' || a.hairStyle === 'hijab') return '';
      var mustache = '<path d="M141 90q9-7 19-2q10-5 19 2q-3 8-11 7q-5-1-8-4q-3 3-8 4q-8 1-11-7z" fill="' + hair + '"/>';
      var shortBeard = '<path d="M132 96q6 14 28 16q22-2 28-16q-4 20-28 21q-24-1-28-21z" fill="' + hair + '" opacity=".88"/>';
      var art = {
        stubble: '<path d="M129 74q-1 30 8 42q9 10 23 11q14-1 23-11q9-12 8-42q-6 17-14 21q-6 3-17 3q-11 0-17-3q-8-4-14-21z" fill="' + hair + '" opacity=".3"/>' +
                 '<path d="M143 90q8-5 17-1q9-4 17 1q-4 6-10 5q-4-1-7-3q-3 2-7 3q-6 1-10-5z" fill="' + hair + '" opacity=".3"/>',
        mustache: mustache,
        goatee: mustache +
                '<path d="M147 99q13 6 26 0q0 16-13 19q-13-3-13-19z" fill="' + hair + '"/>',
        'short-beard': shortBeard,
        'full-beard': '<path d="M128 70q-2 32 8 46q9 12 24 13q15-1 24-13q10-14 8-46q-7 20-16 24q-5 3-16 3q-11 0-16-3q-9-4-16-24z" fill="' + hair + '"/>' +
                      mustache +
                      '<path d="M140 112q4 8 10 11M160 114v12M180 112q-4 8-10 11" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" opacity=".22"/>'
      }[a.facialHair] || '';
      return scaleX(art, jaw / 26);
    }
    part += headBase +
      hairSVG(a, hairOpt, appearanceOption('covering', a.covering)) +
      '<path d="M136 58q8-5 16-1M168 57q8-4 16 1" fill="none" stroke="' + hairOpt.dark + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M136 68q8-6 16 0q-8 5-16 0zM168 68q8-6 16 0q-8 5-16 0z" fill="#f4ece2"/>' +
      '<circle cx="144" cy="67.6" r="4.4" fill="#3a2417"/><circle cx="176" cy="67.6" r="4.4" fill="#3a2417"/>' +
      '<circle cx="144" cy="67.6" r="2.1" fill="#120b07"/><circle cx="176" cy="67.6" r="2.1" fill="#120b07"/>' +
      '<circle cx="145.6" cy="65.8" r="1.1" fill="#fff"/><circle cx="177.6" cy="65.8" r="1.1" fill="#fff"/>' +
      '<path d="M136 68q8-6.5 16 0M168 68q8-6.5 16 0" fill="none" stroke="#241610" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M137 62q7-3 14 0M169 62q7-3 14 0" fill="none" stroke="' + skinD + '" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M161 66q3 9 1 15" fill="none" stroke="' + skinD + '" stroke-width="2.2" opacity=".65" stroke-linecap="round"/>' +
      '<path d="M153 85q7 4 14 0" fill="none" stroke="' + skinD + '" stroke-width="2.2" opacity=".7" stroke-linecap="round"/>' +
      '<ellipse cx="138" cy="80" rx="7" ry="4.5" fill="' + skinD + '" opacity=".16"/><ellipse cx="182" cy="80" rx="7" ry="4.5" fill="' + skinD + '" opacity=".20"/>' +
      '<path d="M148 94q6-3 12 0q6-3 12 0q-5 7-12 7t-12-7z" fill="' + tone.lip + '" opacity=".82"/>' +
      '<path d="M149 94q11 4 22 0" fill="none" stroke="#000" stroke-width="1.4" opacity=".28" stroke-linecap="round"/>' +
      facialHairSVG();

    /* caps and headwear */
    if (head.art === 'band')
      part += '<path d="M124 50q36-20 72 0l-2 15q-34-16-68 0z" fill="' + head.c1 + '"/>' +
           '<path d="M126 56q34-17 68 0" fill="none" stroke="' + head.c2 + '" stroke-width="3.4"/>';
    else if (head.art !== 'none') {
      part += '<path d="M120 54q-2-42 40-44q42 2 40 44q-40-14-80 0z" fill="' + head.c1 + '"/>' +
        '<path d="M120 54q40-14 80 0l-2 12q-38-12-76 0z" fill="#000" opacity=".2"/>' +
        '<ellipse cx="160" cy="58" rx="47" ry="9" fill="' + head.c1 + '"/><ellipse cx="160" cy="56" rx="47" ry="7" fill="#000" opacity=".18"/>' +
        '<path d="M160 12v34M132 18q6 14 4 30M188 18q-6 14-4 30" fill="none" stroke="#000" stroke-width="2.4" opacity=".2"/>';
      if (head.art === 'geocap' || head.art === 'honourscap') part += geoPattern(head.c2, 132, 22, 58, 26, 18);
      if (head.art === 'pulsecap') part += '<path d="' + pulsePath(128,36,64,20) + '" fill="none" stroke="' + head.c2 + '" stroke-width="3"/>';
      if (head.art === 'honourscap') part += '<circle cx="160" cy="34" r="9" fill="' + head.c2 + '"/><path d="M160 29v10M155 34h10" stroke="#3a1220" stroke-width="3" stroke-linecap="round"/>';
    }

    /* Adult head: drawn large for detail, then placed at true
       proportion, about one seventh of the standing height. */
    fig += '<g transform="translate(160 98) scale(0.76) translate(-160 -108)">' + part + '</g>'; part = '';

    /* study kit: ID card, pencils, headphones, notebook */
    function badge(x, y) {
      return '<rect x="' + (x+12) + '" y="' + (y-14) + '" width="8" height="16" rx="3" fill="#a9c4d4"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="46" rx="6" fill="#f8edd8"/>' +
        '<rect x="' + x + '" y="' + y + '" width="34" height="11" rx="5" fill="#7a3442"/>' +
        '<circle cx="' + (x+17) + '" cy="' + (y+22) + '" r="7" fill="' + skin + '"/>' +
        '<path d="M' + (x+7) + ' ' + (y+36) + 'h20M' + (x+10) + ' ' + (y+42) + 'h14" stroke="#b7a58e" stroke-width="3" stroke-linecap="round"/>';
    }
    function stethoscope(c, metal) {
      /* Headphones resting around the neck, ear cups kept round. */
      return scaleX('<path d="M132 112q-8 46 12 70M188 112q8 46-12 70" fill="none" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M132 112q28-14 56 0" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>', geo.kit) +
        shifted('<rect x="118" y="172" width="26" height="42" rx="13" fill="' + c + '"/>' +
        '<rect x="125" y="180" width="12" height="26" rx="6" fill="' + metal + '"/>', geo.shift.badgeLeft) +
        shifted('<rect x="176" y="172" width="26" height="42" rx="13" fill="' + c + '"/>' +
        '<rect x="183" y="180" width="12" height="26" rx="6" fill="' + metal + '"/>', geo.shift.badgeRight);
    }
    if (kit.art === 'badge') part += shifted(badge(188, 158), geo.shift.badgeRight);
    if (kit.art === 'steth') part += stethoscope(kit.c1, kit.c2);
    if (kit.art === 'both' || kit.art === 'mentor')
      part += stethoscope(kit.c1, '#e6ded2') + shifted(badge(102, 164), geo.shift.badgeLeft);
    if (kit.art === 'pens' || kit.art === 'mentor')
      part += (kit.art === 'pens' ? shifted(badge(188, 158), geo.shift.badgeRight) : '') +
        shifted('<rect x="118" y="182" width="6" height="34" rx="3" fill="#3d6f92" transform="rotate(-7 121 199)"/>' +
        '<rect x="130" y="180" width="6" height="36" rx="3" fill="' + kit.c1 + '" transform="rotate(5 133 198)"/>' +
        '<rect x="141" y="184" width="7" height="30" rx="3.5" fill="#f8edd8"/>' +
        '<circle cx="144.5" cy="182" r="4.4" fill="#f3e5cb"/>', geo.shift.pens);
    if (kit.art === 'clipboard' || kit.art === 'mentor')
      part += shifted('<g transform="rotate(-7 76 286)"><rect x="42" y="228" width="68" height="112" rx="8" fill="' + (kit.art==='clipboard'?kit.c1:'#451827') + '"/>' +
        '<rect x="50" y="240" width="52" height="92" rx="4" fill="#f8edd8"/>' +
        '<rect x="64" y="222" width="24" height="16" rx="6" fill="#a9c4d4"/>' +
        '<path d="M57 258h38M57 274h38M57 290h26" stroke="#b7a58e" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="' + pulsePath(55,318,42,20) + '" fill="none" stroke="#7a3442" stroke-width="3"/></g>',
        geo.shift.clipboard);
    fig += scaleX(part, 0.9); part = '';
    if (bag.art === 'pack' || bag.art === 'geopack')
      part += '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c1 + '" stroke-width="13"/>' +
           '<path d="M204 118q22 42 10 104" fill="none" stroke="' + bag.c2 + '" stroke-width="3.4" stroke-dasharray="8 7"/>';

    fig += scaleX(part, geo.torso * 0.88);
    /* Height: one uniform scale about the soles, so a shorter student is
       the same student smaller, never a squashed one, feet on the floor. */
    s += geo.height === 1 ? fig
      : '<g transform="translate(160 456) scale(' + num(geo.height) + ') translate(-160 -456)">' + fig + '</g>';
    return '<svg viewBox="' + (opts.viewBox || '0 0 320 480') + '" role="img" aria-label="' +
      escapeHtml(opts.label || 'Your student in hoodie') + '" xmlns="http://www.w3.org/2000/svg">' + realisticPaint(s, u) + '</svg>';
  }

  /* The one formula, rule or method a calculation question needs,
     or null. General form only: a problem's own numbers are never
     plugged in anywhere in this engine. */
  function formulaFor(data, item) {
    if (!item || !item.formulaId) return null;
    return ((data && data.formulas) || []).filter(function (f) {
      return f.id === item.formulaId;
    })[0] || null;
  }

  var CORE = {
    SAVE_KEY: SAVE_KEY, SHOP_ITEMS: SHOP_ITEMS, ITEM_BY_ID: ITEM_BY_ID, POWER_UPS: POWER_UPS,
    SLOT_LABELS: SLOT_LABELS, DEFAULT_EQUIPPED: DEFAULT_EQUIPPED, LEVELS: LEVELS,
    levelInfo: levelInfo, streakBonus: streakBonus, streakMilestoneCoins: streakMilestoneCoins,
    defaultSave: defaultSave, sanitizeSave: sanitizeSave, applyAnswer: applyAnswer,
    finishRoundRewards: finishRoundRewards, recordHistory: recordHistory,
    buyItem: buyItem, toggleEquip: toggleEquip, buyPowerUp: buyPowerUp,
    activatePowerUp: activatePowerUp, useElimination: useElimination, exchangeXP: exchangeXP,
    encodeBackup: encodeBackup, decodeBackup: decodeBackup,
    normalizeData: normalizeData, poolForMode: poolForMode,
    filterFlashcards: filterFlashcards, cardStats: cardStats, markCard: markCard,
    wrongReasonFor: wrongReasonFor, buildTermIndex: buildTermIndex, termMatcher: termMatcher,
    linkTerms: linkTerms, richText: richText, questionLeakGuard: questionLeakGuard,
    flashcardFrontGuard: flashcardFrontGuard, definitionLeaks: definitionLeaks,
    escapeHtml: escapeHtml, characterSVG: characterSVG, visualFor: visualFor, formulaFor: formulaFor,
    APPEARANCE_OPTIONS: APPEARANCE_OPTIONS, DEFAULT_APPEARANCE: DEFAULT_APPEARANCE,
    sanitizeAppearance: sanitizeAppearance, setAppearance: setAppearance,
    appearanceGeometry: appearanceGeometry, APPEARANCE_SLIDERS: APPEARANCE_SLIDERS,
    appearanceSliderLabel: appearanceSliderLabel,
    appearancePreviewBox: appearancePreviewBox,
    effectiveDailyStreak: effectiveDailyStreak, shuffle: shuffle,
    examOf: examOf, examPool: examPool, sectionTiming: sectionTiming,
    simulationPlan: simulationPlan, diagnosticPool: diagnosticPool,
    breakdown: breakdown, formatClock: formatClock, minutesText: minutesText,
    SUGGESTED_SECONDS_PER_QUESTION: SUGGESTED_SECONDS_PER_QUESTION
  };
  root.QuizCore = CORE;
  if (typeof module !== 'undefined' && module.exports) module.exports = CORE;
  if (typeof document === 'undefined') return;

  /* ================= browser screen ================= */
  var DATA = normalizeData(root.QUIZ_DATA);
  var VISUALS = root.QUIZ_VISUALS || { diagrams: {} };
  var TERM_INDEX = buildTermIndex(DATA.glossary);
  var MATCHER = termMatcher(TERM_INDEX);
  var app = document.getElementById('app');
  var screen = 'home', quiz = null, td = { i: 0, sel: [], order: [], hot: -1, draft: '', checked: null, score: 0, done: false }, shopSlot = 'top', lastRound = null, levelFilter = 'all';
  var examFilter = 'both', currentExam = 'TEAS';
  var fc = { category: 'all', level: 'all', exam: 'both', onlyLearning: false, shuffled: false,
             order: null, index: 0, flipped: false, faceScroll: {} };
  var ACCENTS = ['#ff9a82', '#8ec9e8', '#8fe0bd', '#f3e5cb', '#ffb59d', '#9ad6c9'];

  function loadSave() {
    try { return sanitizeSave(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null')); }
    catch (e) { return defaultSave(); }
  }
  var save = loadSave();
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode: play on */ }
  }
  /* Sound effects (Dec 14, 2026): short synthesized Web Audio tones
     only, no audio files and no assets. The on/off choice lives under
     its own localStorage key, so the saved-progress format and every
     stable identifier are untouched. The AudioContext is created or
     resumed only in unlockSound, which runs from the click handler
     (a user gesture), never on load; playSound never creates one and
     is a silent no-op when sound is off or Web Audio is unavailable.
     One sound per event: a final answer plays level-up, else a streak
     milestone, else correct or wrong, never a stack of them.
     Timed TEAS/HESI note: this UI shows feedback as you go even in a
     timed section or simulation (renderQuiz says so and marks the
     answer at once), so an answer sound reveals nothing the screen
     withholds. There is no withheld-feedback mode to stay silent in;
     if one is ever added, its answers must not call answerSound.
     Notes are [frequency, delay, length, waveform, gain]; gains stay
     modest and every tone fades in and out, so nothing clicks. */
  var SOUND_KEY = 'teas-hesi-study-guide-sound-v1';
  var soundOn = true;
  try { soundOn = localStorage.getItem(SOUND_KEY) !== 'off'; } catch (err) { /* private mode: default on */ }
  var audioCtx = null;
  var SOUNDS = {
    correct: [[659.25, 0, 0.13], [880, 0.08, 0.2]],
    wrong: [[220, 0, 0.17, 'sine', 0.08], [174.61, 0.1, 0.24, 'sine', 0.08]],
    power: [[523.25, 0, 0.11], [659.25, 0.06, 0.11], [783.99, 0.12, 0.18]],
    streak: [[587.33, 0, 0.12], [739.99, 0.07, 0.12], [880, 0.14, 0.12], [1174.66, 0.21, 0.24]],
    levelup: [[523.25, 0, 0.13], [659.25, 0.09, 0.13], [783.99, 0.18, 0.13],
              [1046.5, 0.27, 0.3], [1318.51, 0.27, 0.3, 'sine', 0.05]],
    purchase: [[987.77, 0, 0.1, 'sine'], [1318.51, 0.07, 0.18, 'sine']],
    finish: [[523.25, 0, 0.16], [659.25, 0.12, 0.16], [783.99, 0.24, 0.16],
             [1046.5, 0.36, 0.38], [783.99, 0.36, 0.38, 'sine', 0.05],
             [659.25, 0.36, 0.38, 'sine', 0.05]]
  };
  function unlockSound() {
    if (!soundOn) return;
    try {
      if (!audioCtx) {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended' && audioCtx.resume) {
        var p = audioCtx.resume();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (err) { audioCtx = null; }
  }
  function playSound(name) {
    if (!soundOn || !audioCtx || !SOUNDS[name]) return;
    try {
      var start = audioCtx.currentTime;
      SOUNDS[name].forEach(function (note) {
        var osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        var at = start + note[1];
        osc.type = note[3] || 'triangle';
        osc.frequency.setValueAtTime(note[0], at);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(note[4] || 0.09, at + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + note[2]);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(at); osc.stop(at + note[2] + 0.02);
      });
    } catch (err) { /* sound is a bonus, never a blocker */ }
  }
  function answerSound(correct, result) {
    if (correct && result && result.levelUp) return 'levelup';
    if (correct && (save.streak === 3 || save.streak === 5 ||
                    (save.streak >= 10 && save.streak % 5 === 0))) return 'streak';
    return correct ? 'correct' : 'wrong';
  }
  function soundToggleHTML() {
    return '<button type="button" class="sound-toggle" data-action="sound-toggle" aria-pressed="' +
      soundOn + '" aria-label="' + (soundOn ? 'Mute sound effects' : 'Turn sound effects on') +
      '">' + (soundOn ? 'Sound on' : 'Sound off') + '</button>';
  }
  function terms(text, suppressed) { return linkTerms(text, TERM_INDEX, MATCHER, suppressed); }
  function rich(text) { return richText(text, TERM_INDEX, MATCHER); }
  function esc(text) { return escapeHtml(text); }

  /* Original diagrams (visuals.js), assigned in visual-map.js. Leak
     rule, same spirit as the definition guard: before answering and on
     a flashcard front only the blank version is rendered (zero text in
     the drawing, a generic caption, and the diagram's blankAlt, never
     its title or caption). The labelled version, with tappable
     definitions in its title and caption, appears only once the answer
     is revealed, on a card back, and in the reference gallery. A
     missing visuals.js or mapping simply renders nothing, so the quiz
     never depends on a picture to work. */
  function visualFigure(diagramId, labeled, note) {
    var d = VISUALS.diagrams && VISUALS.diagrams[diagramId];
    if (!d || (typeof d.svg !== 'function' && !(labeled && typeof d.svg === 'string'))) return '';
    return '<figure class="quiz-visual' + (labeled ? ' labelled' : ' blank') + '">' +
      '<div class="quiz-visual-art" role="img" aria-label="' +
      esc((labeled ? d.alt : d.blankAlt) || (labeled ? d.title : 'Diagram with its labels hidden')) + '">' +
      (typeof d.svg === 'function' ? d.svg(!!labeled) : d.svg) + '</div>' +
      '<figcaption>' + (labeled
        ? '<strong>' + terms(String(d.title || '').replace(/\.$/, '')) + '.</strong> ' + terms(d.caption)
        : esc(note || 'Diagram with its labels hidden. The labelled version appears after you answer.')) +
      '</figcaption></figure>';
  }
  function assignedVisual(item, revealed, note) {
    var v = visualFor(item, revealed);
    return v ? visualFigure(v.diagram, v.labeled, note) : '';
  }
  function categoryById(id) { return DATA.categories.filter(function (c) { return c.id === id; })[0]; }
  function levelLabel(l) { return l.charAt(0).toUpperCase() + l.slice(1); }
  function reducedMotion() {
    return save.reducedMotion || (root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  /* Round 10: one-shot presentation classes, added only by explicit
     action handlers below. render() never adds them, so restoring a
     screen replays nothing, and reducedMotion() (OS or the in-app
     toggle) suppresses every one at the source. */
  function fx(el, cls) {
    if (!el || reducedMotion()) return;
    el.classList.add(cls);
  }
  function toast(text) {
    var el = document.getElementById('toast');
    el.textContent = text; el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.hidden = true; }, 3200);
  }
  function applyTheme() {
    var theme = ITEM_BY_ID[save.equipped.theme] || ITEM_BY_ID[DEFAULT_EQUIPPED.theme];
    document.documentElement.style.setProperty('--accent', theme.c1);
    document.documentElement.style.setProperty('--accent-2', theme.c2);
    document.body.classList.toggle('reduced-motion', reducedMotion());
  }
  function renderHeader() {
    var header = document.querySelector('.site-header');
    if (header) document.documentElement.style.setProperty(
      '--header-height', header.offsetHeight + 'px');
    var li = levelInfo(save.lifetimeXP);
    document.getElementById('stats').innerHTML =
      '<span class="stat stat-level"><span class="stat-label">Level</span>' + li.level + '</span>' +
      '<span class="stat stat-xp" title="Lifetime experience points"><span class="stat-label">Experience points</span>' + save.lifetimeXP + '</span>' +
      '<span class="stat stat-coins"><span class="stat-label">Coins</span>' + save.coins + '</span>' +
      '<span class="stat stat-streak"><span class="stat-label">Streak</span>' + save.streak + '</span>' +
      '<span class="stat stat-days"><span class="stat-label">Days</span>' + effectiveDailyStreak(save) + '</span>' + soundToggleHTML();
    document.getElementById('level-fill').style.width = Math.round(li.fraction * 100) + '%';
    var cardsTab = document.getElementById('tab-cards');
    if (cardsTab) cardsTab.hidden = !DATA.flashcards.length;
    ['home', 'cards', 'reference', 'shop', 'profile'].forEach(function (name) {
      var tab = document.getElementById('tab-' + name);
      if (!tab) return;
      var on = screen === name || (name === 'home' && (screen === 'quiz' || screen === 'results' || screen === 'exam'));
      tab.classList.toggle('active', on);
      if (on) tab.setAttribute('aria-current', 'page'); else tab.removeAttribute('aria-current');
    });
  }

  function modeCard(mode, title, desc, count, accent, categoryId) {
    return '<button type="button" class="mode-card" style="--card-accent:' + accent + '" data-action="start" data-mode="' +
      mode + '"' + (categoryId ? ' data-category="' + esc(categoryId) + '"' : '') + (count ? '' : ' disabled') + '>' +
      '<span class="mode-title">' + esc(title) + '</span><span class="mode-desc">' + esc(desc) + '</span>' +
      '<span class="mode-count">' + (count ? count + (count === 1 ? ' question' : ' questions') : 'Nothing here yet') + '</span></button>';
  }
  function levelChips(current, action) {
    return '<div class="chip-row" role="group" aria-label="Level filter">' +
      ['all'].concat(LEVELS).map(function (l) {
        return '<button type="button" class="chip' + (current === l ? ' active' : '') + '" data-action="' +
          action + '" data-level="' + l + '" aria-pressed="' + (current === l) + '">' +
          (l === 'all' ? 'All levels' : levelLabel(l)) + '</button>';
      }).join('') + '</div>';
  }
  function examChips() {
    return '<div class="chip-row" role="group" aria-label="Exam filter">' +
      [['both', 'TEAS and HESI'], ['TEAS', 'TEAS only'], ['HESI', 'HESI only']].map(function (r) {
        return '<button type="button" class="chip' + (examFilter === r[0] ? ' active' : '') +
          '" data-action="exam-filter" data-exam="' + r[0] + '" aria-pressed="' +
          (examFilter === r[0]) + '">' + r[1] + '</button>';
      }).join('') + '</div>';
  }
  function officialText(section) {
    if (!section.questions) return 'Counts and timing not published by Elsevier';
    return section.questions + ' questions · ' + section.minutes + ' minutes' +
      (section.scoredQuestions ? ' · ' + section.scoredQuestions + ' scored' : '') +
      (section.pretestQuestions ? ', ' + section.pretestQuestions + ' unscored pretest' : '') +
      (section.percentOfScored ? ' · ' + section.percentOfScored + ' percent of the scored test' : '');
  }
  function renderHome() {
    var li = levelInfo(save.lifetimeXP);
    var all = poolForMode(DATA, 'full', null, save.missed, levelFilter, examFilter).length;
    var missed = poolForMode(DATA, 'missed', null, save.missed).length;
    var teas = examOf(DATA, 'TEAS'), hesi = examOf(DATA, 'HESI');
    /* The daily actions sit above the hero (Round 6, T3): Quick 10 and
       Retry Missed are the first thing on the page, with the current
       exam, level and available count stated beside Quick 10. Retry
       Missed always covers every miss, whatever the filters say, and
       its zero-count state is a disabled button that says so. */
    var examLabel = examFilter === 'both' ? 'TEAS and HESI' : examFilter + ' only';
    var levelText = levelFilter === 'all' ? 'all levels' : levelLabel(levelFilter);
    var html = '<section class="daily-row" aria-label="Daily practice">' +
      '<button type="button" class="mode-card daily-card" style="--card-accent:#f3e5cb" data-action="start" data-mode="quick"' +
      (all ? '' : ' disabled') + '><span class="mode-title">Quick 10</span>' +
      '<span class="mode-desc">Ten mixed questions. The normal daily session.</span>' +
      '<span class="mode-count">' + examLabel + ' · ' + levelText + ' · ' +
      Math.min(10, all) + ' of ' + all + ' available</span></button>' +
      '<button type="button" class="mode-card daily-card" style="--card-accent:#8ec9e8" data-action="start" data-mode="missed"' +
      (missed ? '' : ' disabled') + '><span class="mode-title">Retry Missed</span>' +
      '<span class="mode-desc">Only questions you have missed. Get one right and it leaves the list. ' +
      'Always includes everything you have missed, whatever the filters say.</span>' +
      '<span class="mode-count">' + (missed ? missed + (missed === 1 ? ' question' : ' questions') : 'Nothing missed right now') +
      '</span></button></section>';
    html += '<section class="hero"><div class="hero-copy">' +
      '<p class="eyebrow">TEAS and HESI Study Guide</p>' +
      '<h1>TEAS first, one quiet section at a time.</h1>' +
      '<p class="muted">Original practice for the ATI TEAS and the Elsevier HESI Admission Assessment, ' +
      'with tappable definitions, diagrams, flashcards, a study reference, experience points (XP), levels, ' +
      'streaks, coins, and a shop for your student. Progress saves on this device.</p>' +
      '<p class="notice"><strong>St. Philip\'s Generic nursing AAS requires the ATI TEAS, 70 percent overall ' +
      'composite</strong> (official program page checked Dec 11, 2026). HESI is not named there, so HESI mode ' +
      'is a backup for other programs. Confirm requirements with the program before registering.</p>' +
      '<div class="level-card"><div><strong>Level ' + li.level + '</strong><span class="muted"> · ' + li.intoLevel + ' of ' + li.needForNext +
      ' experience points to the next level</span></div><div class="bar"><span style="width:' + Math.round(li.fraction * 100) + '%"></span></div>' +
      '<p class="small muted">' + save.totalAnswered + ' answered · ' +
      (save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) : 0) +
      ' percent correct · best streak ' + save.bestStreak + ' · ' + save.coins + ' coins</p></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'hero', appearance: save.appearance }) + '</div></section>';

    html += '<section class="section"><h2>Your exam</h2><div class="mode-grid">';
    if (teas) html += '<button type="button" class="mode-card exam-card" style="--card-accent:#ff9a82" ' +
      'data-action="exam" data-exam="TEAS"><span class="module-kicker">Primary · St. Philip\'s</span>' +
      '<span class="mode-title">' + esc(teas.title) + '</span>' +
      '<span class="mode-desc">The exact ATI structure: ' + teas.sections.map(function (s) { return esc(s.title); }).join(', ') +
      ', with every official subcategory, count and section clock. Practice a subcategory, run a timed section, ' +
      'or sit a full simulation in real order.</span>' +
      '<span class="mode-count">Official: ' + teas.questions + ' questions · ' + teas.minutes + ' minutes · ' +
      examPool(DATA, 'TEAS').length + ' practice questions here</span></button>';
    if (hesi) html += '<button type="button" class="mode-card exam-card" style="--card-accent:#8ec9e8" ' +
      'data-action="exam" data-exam="HESI"><span class="module-kicker">Backup · other programs</span>' +
      '<span class="mode-title">' + esc(hesi.title) + '</span>' +
      '<span class="mode-desc">Elsevier\'s seven verified subject areas. Elsevier does not publish per-section ' +
      'counts, timing or subcategories, so this mode invents none: topic drills are study topics and timed ' +
      'sets use a suggested pace, labelled as such.</span>' +
      '<span class="mode-count">' + hesi.sections.length + ' sections · ' + examPool(DATA, 'HESI').length +
      ' practice questions here</span></button>';
    if (!teas && !hesi) html += '<p class="notice">The exam taxonomy file has not landed yet, so no official ' +
      'structure is shown rather than a guessed one.</p>';
    html += '</div></section>';

    html += '<section class="section"><h2>Shared study</h2>' + examChips() + levelChips(levelFilter, 'level-filter') +
      '<p class="small muted">The exam and level filters shape the rounds below except Retry Missed, which always ' +
      'includes everything you have missed. For the real section structure, use TEAS or HESI above.</p>' +
      '<div class="mode-grid">' +
      modeCard('diagnostic', 'Diagnostic', 'Up to 30 questions balanced across categories, with results by category so you can see what to study next.',
               Math.min(30, poolForMode(DATA, 'full', null, [], 'all', examFilter).length), '#8fe0bd') +
      modeCard('full', 'Full Bank', 'Every question at this filter, shuffled. A long morning.', all, '#ff9a82') +
      (DATA.flashcards.length
        ? '<button type="button" class="mode-card" style="--card-accent:#9ad6c9" data-action="nav" data-screen="cards">' +
          '<span class="mode-title">Flashcards</span><span class="mode-desc">The same material as flip cards. Mark what you know and what you are still learning.</span>' +
          '<span class="mode-count">' + DATA.flashcards.length + ' cards</span></button>' : '') +
      '<button type="button" class="mode-card" style="--card-accent:#8ec9e8" data-action="nav" data-screen="types">' +
      '<span class="mode-title">Real TEAS question types</span><span class="mode-desc">The alternate formats ATI actually uses, graded as themselves with no partial credit: select all that apply, type the numeric answer, tap an order, and click a hot spot on an unlabelled diagram.</span>' +
      '<span class="mode-count">' + (root.TEAS_TYPE_DRILLS || []).length + ' drills</span></button>' +
      '</div></section>';

    html += '<section class="section"><h2>Practice by category</h2><div class="module-grid">';
    DATA.categories.forEach(function (c, i) {
      var qs = poolForMode(DATA, 'category', c.id, save.missed, levelFilter, examFilter);
      var everything = poolForMode(DATA, 'category', c.id, save.missed, 'all', 'both');
      if (!everything.length) return;
      var right = 0, seen = 0;
      everything.forEach(function (q) {
        var p = save.perQuestion[q.id];
        if (p && (p.right || p.wrong)) { seen++; if (p.right) right++; }
      });
      html += '<button type="button" class="module-card" style="--card-accent:' + ACCENTS[i % ACCENTS.length] +
        '" data-action="start" data-mode="category" data-category="' + esc(c.id) + '"' + (qs.length ? '' : ' disabled') + '>' +
        '<span class="module-kicker">Category</span>' +
        '<span class="module-title">' + esc(c.title) + '</span>' +
        (c.blurb ? '<span class="mode-desc">' + esc(c.blurb) + '</span>' : '') +
        '<span class="mode-count">' + qs.length + ' questions' +
        (seen ? ' · ' + right + ' of ' + seen + ' seen answered right at least once' : '') + '</span>' +
        '<span class="bar small-bar"><span style="width:' + (everything.length ? Math.round(right / everything.length * 100) : 0) + '%"></span></span></button>';
    });
    html += '</div></section>';
    if (!DATA.questions.length)
      html += '<p class="notice">No questions loaded yet. The content files sit beside this page; this fills in when they land.</p>';
    return html;
  }

  /* One exam, exactly as its publisher structures it. TEAS shows ATI
     counts, minutes and subcategories and scales its clocks honestly
     to our bank. HESI shows Elsevier's seven subject areas, no
     invented counts, study topics from our own bank, and a suggested
     pace that says it is suggested. */
  function renderExam() {
    var exam = examOf(DATA, currentExam);
    if (!exam) return '<p class="notice">That exam taxonomy is not in the data yet.</p>';
    var plan = simulationPlan(DATA, exam.id);
    var html = '<section class="quiz-head"><button type="button" class="btn btn-ghost" data-action="nav" ' +
      'data-screen="home" data-force="1">All rounds</button><p class="muted">' +
      (exam.id === 'TEAS' ? 'Primary exam' : 'Backup exam') + '</p></section>' +
      '<p class="eyebrow">' + esc(exam.id) + ' mode</p><h1>' + esc(exam.title) + '</h1>';
    if (exam.questions) {
      html += '<p class="muted"><strong>Official: ' + exam.questions + ' questions in ' + exam.minutes +
        ' minutes</strong>' + (exam.scoredQuestions ? ', ' + exam.scoredQuestions + ' scored and ' +
        exam.unscoredQuestions + ' unscored pretest you cannot identify' : '') + '. ' +
        esc(exam.orderNote || '') + ' ' + esc(exam.breakNote || '') + '</p>' +
        '<p class="notice"><strong>St. Philip\'s target: 70 percent overall composite</strong> for the Generic ' +
        'nursing AAS, checked Dec 11, 2026. A percent here is a study signal, not a predicted official score, ' +
        'alternate TEAS formats are drilled in labelled four-choice form. Confirm the requirement with the program.</p>';
    } else {
      html += '<p class="notice"><strong>Elsevier does not publish per-section counts, timing or official ' +
        'subcategories</strong> in the public pages checked Dec 11, 2026, and says delivery is set up to meet ' +
        'program requirements. So nothing below invents a blueprint: the seven subject areas are Elsevier\'s, ' +
        'the topics are our study topics, and timed sets use a suggested pace of about a minute a question. ' +
        'Get your exact section list and timing from the program requiring the exam.</p>' +
        (exam.note ? '<p class="small muted">' + esc(exam.note) + '</p>' : '');
    }
    html += '<section class="section"><h2>Full simulation</h2><div class="card">' +
      '<p>Sections in ' + (exam.id === 'TEAS' ? 'real ATI order, each with its own clock. When a section clock ' +
        'runs out the round moves on, and you cannot go back, just like the exam' :
        'Elsevier review-book order, each with its own suggested-pace clock') + '. ' +
      '<strong>Practice here: ' + plan.questions + ' questions, ' + minutesText(plan.seconds) + ' of clocks</strong>' +
      (exam.questions ? ' against the official ' + exam.questions + ' questions and ' + exam.minutes +
        ' minutes, scaled section by section to the questions we have. This is practice, not the official exam' :
        ', up to 25 questions a section at a suggested pace. This is practice, not an official HESI form') + '.</p>' +
      (plan.missing.length ? '<p class="small muted">No bank questions yet for: ' + esc(plan.missing.join(', ')) + '.</p>' : '') +
      '<div class="button-row"><button type="button" class="btn btn-primary" data-action="start" ' +
      'data-mode="simulation" data-exam="' + exam.id + '"' + (plan.questions ? '' : ' disabled') +
      '>Start full simulation</button></div></div></section>';

    html += '<section class="section"><h2>Sections</h2>';
    exam.sections.forEach(function (s, i) {
      var pool = examPool(DATA, exam.id, s.id);
      var t = sectionTiming(s, pool.length, s.questions ? s.questions : 25);
      html += '<article class="card exam-section" style="--card-accent:' + ACCENTS[i % ACCENTS.length] + '">' +
        '<p class="module-kicker">Section ' + (i + 1) + ' of ' + exam.sections.length + '</p>' +
        '<h3>' + esc(s.title) + '</h3>' +
        '<p class="official-line"><strong>' + esc(officialText(s)) + '</strong></p>' +
        '<p class="muted">Practice bank here: ' + pool.length + ' questions' +
        (s.questions && pool.length < s.questions ? ', fewer than the official ' + s.questions +
          ', so the timed clock scales to ' + minutesText(t.seconds) : '') +
        (!s.questions && t.questions ? '. Timed practice: up to ' + t.questions + ' questions in ' +
          minutesText(t.seconds) + ' at a suggested pace, not an official limit' : '') + '.</p>' +
        '<div class="button-row">' +
        '<button type="button" class="btn btn-primary" data-action="start" data-mode="section" data-exam="' +
        exam.id + '" data-section="' + esc(s.id) + '" data-timed="1"' + (pool.length ? '' : ' disabled') +
        '>Timed section · ' + t.questions + ' in ' + minutesText(t.seconds) + '</button>' +
        '<button type="button" class="btn btn-ghost" data-action="start" data-mode="section" data-exam="' +
        exam.id + '" data-section="' + esc(s.id) + '"' + (pool.length ? '' : ' disabled') +
        '>Untimed practice</button></div>';
      if (s.subcategories.length) {
        html += '<h4>Official subcategories</h4><div class="sub-list">';
        s.subcategories.forEach(function (sub) {
          var n = examPool(DATA, exam.id, s.id, sub.id).length;
          html += '<div class="sub-row"><div><strong>' + esc(sub.title) + '</strong>' +
            '<span class="small muted"> · official ' + sub.questions + ' scored' +
            (sub.percentOfScored ? ', ' + sub.percentOfScored + ' percent' : '') +
            ' · ' + n + ' practice here</span>' +
            (sub.blurb ? '<p class="small muted">' + esc(sub.blurb) + '</p>' : '') + '</div>' +
            '<button type="button" class="btn btn-ghost" data-action="start" data-mode="subcategory" data-exam="' +
            exam.id + '" data-section="' + esc(s.id) + '" data-sub="' + esc(sub.id) + '"' +
            (n ? '' : ' disabled') + '>Practice</button></div>';
        });
        html += '</div>';
      } else if ((s.studyTopics || []).length) {
        html += '<h4>Study topics <span class="small muted">(ours, not an official Elsevier blueprint)</span></h4>' +
          '<div class="chip-row">' + s.studyTopics.map(function (topic) {
            var n = examPool(DATA, exam.id, s.id, null, topic.title).length;
            return '<button type="button" class="chip" data-action="start" data-mode="topic" data-exam="' +
              exam.id + '" data-section="' + esc(s.id) + '" data-topic="' + esc(topic.title) + '"' +
              (n ? '' : ' disabled') + '>' + esc(topic.title) + ' · ' + n + '</button>';
          }).join('') + '</div>';
      }
      html += '</article>';
    });
    html += '</section>';
    if (exam.id === 'HESI') {
      var physics = poolForMode(DATA, 'category', 'physics', [], 'all', 'HESI').length;
      html += '<section class="section"><h2>Physics, honestly</h2><div class="card"><p>Elsevier\'s 5th edition ' +
        'review book listed Physics; the 6th edition contents checked do not, so Physics is not a section ' +
        'above. If a program lists it, ask exactly what it requires.' +
        (physics ? ' Our bank still holds ' + physics + ' physics questions as a study drill.' : '') + '</p>' +
        (physics ? '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="start" ' +
          'data-mode="category" data-category="physics" data-examfilter="HESI">Physics study drill</button></div>' : '') +
        '</div></section>' +
        (exam.unverified && exam.unverified.length
          ? '<section class="section"><h2>Not verified from Elsevier</h2><div class="card"><ul class="reference-items">' +
            exam.unverified.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul></div></section>' : '');
    }
    return html;
  }

  function startQuiz(mode, categoryId, opts) {
    opts = opts || {};
    var exam = opts.exam ? examOf(DATA, opts.exam) : null;
    var entries = [], plan = [], label = 'Quiz', timedNote = '';
    function add(items, sectionTitle) {
      items.forEach(function (item) { entries.push({ item: item, section: sectionTitle || '' }); });
    }
    if (mode === 'simulation' && exam) {
      var sim = simulationPlan(DATA, exam.id);
      sim.sections.forEach(function (s) {
        var start = entries.length;
        add(s.items, s.title);
        plan.push({ id: s.id, title: s.title, seconds: s.seconds, start: start, end: entries.length });
      });
      label = exam.id + ' full simulation (practice)';
      timedNote = exam.id === 'TEAS' ? 'Official section clocks, scaled to our bank.'
                                     : 'Suggested pace only. Elsevier publishes no official timing.';
    } else if ((mode === 'section' || mode === 'subcategory' || mode === 'topic') && exam) {
      var section = exam.sections.filter(function (s) { return s.id === opts.sectionId; })[0];
      if (!section) { toast('That section is not in the taxonomy.'); return; }
      var sub = section.subcategories.filter(function (s) { return s.id === opts.subId; })[0];
      var pool = shuffle(examPool(DATA, exam.id, section.id,
                                  mode === 'subcategory' ? opts.subId : null,
                                  mode === 'topic' ? opts.topic : null));
      if (opts.timed) {
        var t = sectionTiming(section, pool.length, section.questions ? section.questions : 25);
        pool = pool.slice(0, t.questions);
        plan = [{ id: section.id, title: section.title, seconds: t.seconds, start: 0, end: pool.length }];
        timedNote = t.official
          ? 'Official ' + t.officialQuestions + ' questions in ' + t.officialMinutes +
            ' minutes, scaled to ' + pool.length + ' practice questions.'
          : 'Suggested pace, about a minute a question. Not an official Elsevier limit.';
      }
      add(pool, section.title);
      label = exam.id + ' ' + (sub ? sub.title : mode === 'topic' ? opts.topic + ' (study topic)' : section.title) +
              (opts.timed ? ' · timed' : '');
    } else {
      var qs = mode === 'diagnostic'
        ? diagnosticPool(DATA, opts.examFilter || examFilter, 30)
        : shuffle(poolForMode(DATA, mode, categoryId, save.missed,
                              opts.examFilter ? 'all' : levelFilter, opts.examFilter || examFilter));
      if (mode === 'quick') qs = qs.slice(0, 10);
      add(qs, '');
      var category = categoryById(categoryId);
      label = { quick: 'Quick 10', diagnostic: 'Diagnostic', full: 'Full Bank', missed: 'Retry Missed',
                category: category ? category.title : 'Category practice' }[mode] || 'Quiz';
    }
    if (!entries.length) { toast('Nothing to play in that round yet.'); return; }
    quiz = {
      mode: mode, label: label, categoryId: categoryId || '', examId: exam ? exam.id : '',
      again: { mode: mode, categoryId: categoryId || '', opts: opts },
      items: entries.map(function (e) {
        return { item: e.item, section: e.section,
                 guard: questionLeakGuard(e.item, TERM_INDEX, MATCHER),
                 order: shuffle(e.item.choices.map(function (_, i) { return i; })) };
      }),
      index: 0, score: 0, answered: false, chosen: -1, result: null, answers: [],
      plan: plan, planIndex: 0, timedNote: timedNote, expired: false, expiredSections: [],
      deadline: plan.length ? Date.now() + plan[0].seconds * 1000 : 0, pausedMs: null,
      removed: [], crossed: [], eliminationUsed: false, message: '',
      xpEarned: 0, coinsEarned: 0, earned: [], finished: false,
      openDetails: {}
    };
    screen = 'quiz';
    render();
    /* A fresh start begins at the top of the round (Round 6, T3):
       scroll to the top and put focus on the question. Tab-switch
       restoration in go() is a different path and stays untouched. */
    scrollByScreen.quiz = 0;
    root.scrollTo(0, 0);
    fx(document.querySelector('.question-card'), 'r10-question-in');
    var firstQ = document.querySelector('.question');
    if (firstQ) { firstQ.setAttribute('tabindex', '-1'); firstQ.focus({ preventScroll: true }); }
  }
  /* Section clocks. Expiry never records an answer the student did
     not give: unanswered questions simply stay unanswered in the
     results, and a simulation moves to the next section for good. */
  var timerId = null;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function ensureTimer() {
    stopTimer();
    if (screen !== 'quiz' || !quiz || !quiz.plan.length || quiz.finished) return;
    timerId = setInterval(function () {
      if (screen !== 'quiz' || !quiz || !quiz.plan.length) { stopTimer(); return; }
      var left = (quiz.deadline - Date.now()) / 1000;
      var el = document.getElementById('quiz-timer');
      if (el) {
        el.textContent = formatClock(left);
        el.classList.toggle('urgent', left <= 60);
      }
      if (left <= 0) expireSection();
    }, 250);
  }
  function resetQuestionState() {
    quiz.answered = false; quiz.chosen = -1; quiz.result = null;
    quiz.removed = []; quiz.crossed = []; quiz.eliminationUsed = false; quiz.message = '';
  }
  function expireSection() {
    var section = quiz.plan[quiz.planIndex];
    if (!section) return;
    quiz.expiredSections.push(section.title);
    if (quiz.planIndex + 1 < quiz.plan.length) {
      quiz.planIndex++;
      quiz.index = quiz.plan[quiz.planIndex].start;
      quiz.deadline = Date.now() + quiz.plan[quiz.planIndex].seconds * 1000;
      resetQuestionState();
      quiz.message = 'Time. ' + section.title + ' is closed and cannot be reopened. Now ' +
                     quiz.plan[quiz.planIndex].title + ', on its own clock.';
      render(); root.scrollTo(0, 0);
      return;
    }
    quiz.expired = true;
    finishQuiz();
  }
  function current() { return quiz.items[quiz.index]; }
  function correctDisplay(entry) { return entry.order.indexOf(entry.item.answer); }

  function powerUpBar() {
    var a = save.activeEffects;
    var armed = { 'double-xp': a.doubleXP, 'challenge': a.challenge, 'streak-shield': a.streakShield,
                  'second-chance': a.secondChance, 'coin-rush': a.coinRushLeft > 0, 'xp-boost': a.xpBoostLeft > 0 };
    var html = '<div class="power-bar" aria-label="Power-ups"><p class="power-label">Power-ups</p><div class="power-chips">';
    POWER_UPS.forEach(function (u) {
      var count = save.powerUps[u.id];
      var elimination = u.id === 'hint' || u.id === 'fifty-fifty';
      var disabled = quiz.answered || (!armed[u.id] && count <= 0) ||
                     (elimination && quiz.eliminationUsed) || !!armed[u.id];
      var note = armed[u.id] ? (u.id === 'coin-rush' ? a.coinRushLeft + ' left'
                              : u.id === 'xp-boost' ? a.xpBoostLeft + ' left' : 'Ready') : '×' + count;
      html += '<button type="button" class="power-chip' + (armed[u.id] ? ' armed' : '') +
        '" data-action="power" data-id="' + u.id + '" title="' + esc(u.desc) + '" aria-label="' +
        esc(u.name + '. ' + u.desc + ' You have ' + count + '.') + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="power-icon" aria-hidden="true">' + esc(u.icon) + '</span>' +
        '<span class="power-name">' + esc(u.name) + '</span><span class="power-note">' + esc(note) + '</span></button>';
    });
    return html + '</div></div>';
  }
  /* Step-by-step worked solution for every math and calculation
     question (solutions.js). Called only from answerTeaching, which
     renders only when quiz.answered is set on a recorded final
     answer, so a Second Chance first attempt reveals none of it.
     The formula comes from formulas.js and the trap for each wrong
     choice from the question's own why-wrong list, so the solution
     can never disagree with the card shown before answering. */
  function workedSolution(entry) {
    var item = entry.item, sol = item.solution, f = formulaFor(DATA, item);
    if (!sol) return '';
    var html = '<div class="worked">';
    if (sol.ask) html += '<p><strong>What the question is really asking:</strong> ' + terms(sol.ask) + '</p>';
    if (f) html += '<p><strong>The formula or rule:</strong> ' + terms(f.formula) +
      (f.vars ? ' <span class="muted">' + terms(f.vars) + '</span>' : '') + '</p>';
    if (sol.setup) html += '<p><strong>Plug in this problem’s numbers:</strong> ' +
      '<span class="worked-setup">' + terms(sol.setup) + '</span></p>';
    html += '<p><strong>Work it one step at a time:</strong></p><ol class="worked-steps">';
    sol.steps.forEach(function (step) { html += '<li>' + terms(step) + '</li>'; });
    html += '</ol>';
    var traps = entry.order.filter(function (orig) {
      return orig !== item.answer && wrongReasonFor(item, orig);
    });
    if (traps.length) {
      html += '<p><strong>The trap behind each wrong choice:</strong></p><ul class="worked-traps">';
      traps.forEach(function (orig) {
        html += '<li><strong>' + terms(item.choices[orig]) + ':</strong> ' +
          terms(wrongReasonFor(item, orig)) +
          (orig === entry.order[quiz.chosen] ? ' <em>(the one you picked)</em>' : '') + '</li>';
      });
      html += '</ul>';
    }
    if (sol.check) html += '<p><strong>Quick check:</strong> ' + terms(sol.check) + '</p>';
    if (sol.remember) html += '<p class="worked-remember"><strong>Remember:</strong> ' + terms(sol.remember) + '</p>';
    return html + '</div>';
  }
  function answerTeaching(entry) {
    var item = entry.item, chosenOriginal = entry.order[quiz.chosen];
    var correct = chosenOriginal === item.answer;
    var correctLetter = 'ABCD'[entry.order.indexOf(item.answer)];
    var html = '<div class="teaching ' + (correct ? 'good' : 'bad') + '" aria-live="polite">' +
      '<h3 tabindex="-1">' + (correct ? 'Correct' : 'Not quite') + '</h3>';
    /* Each reason sits with the answer it belongs to, letter and text,
       inside the panel (Round 6, T2): comparing a reason to its answer
       never means scrolling back up to the choice rows. */
    if (!correct) {
      var reason = wrongReasonFor(item, chosenOriginal);
      html += '<p class="teach-pair"><strong class="teach-answer">Your answer · ' +
        'ABCD'[quiz.chosen] + ' — ' + terms(item.choices[chosenOriginal]) + '</strong>' +
        '<span class="teach-why"><strong>Why your answer is wrong:</strong> ' +
        (reason ? terms(reason) : 'It does not fit what this question asks.') + '</span></p>';
    }
    html += '<p class="teach-pair"><strong class="teach-answer">' +
      (correct ? 'Your answer' : 'Correct answer') + ' · ' + correctLetter + ' — ' +
      terms(item.choices[item.answer]) + '</strong>' +
      '<span class="teach-why"><strong>Why the correct answer is right:</strong> ' +
      terms(item.why) + '</span></p>';
    if (item.solution)
      html += correct
        ? '<details class="worked-details"' +
          (quiz.openDetails[item.id + ':worked'] ? ' open' : '') +
          '><summary>See the full worked solution</summary>' +
          workedSolution(entry) + '</details>'
        : '<h4 class="worked-title">Full worked solution, step by step</h4>' + workedSolution(entry);
    var others = item.solution ? [] : entry.order.filter(function (orig) {
      return orig !== item.answer && orig !== chosenOriginal && wrongReasonFor(item, orig);
    });
    if (others.length) {
      html += '<details class="others"' +
        (quiz.openDetails[item.id + ':others'] ? ' open' : '') +
        '><summary>Why the other choices are wrong</summary><ul>';
      others.forEach(function (orig) {
        html += '<li><strong>' + terms(item.choices[orig]) + ':</strong> ' + terms(wrongReasonFor(item, orig)) + '</li>';
      });
      html += '</ul></details>';
    }
    var r = quiz.result || {};
    html += '<p class="reward-line">+' + (r.xp || 0) + ' experience points · +' + (r.coins || 0) + ' coins' +
      (r.shieldUsed ? ' · Streak Shield kept your streak' : '') +
      (r.levelUp ? ' · Level ' + r.levelUp + ' reached' : '') +
      ((r.earned || []).length ? ' · Earned: ' + r.earned.map(function (id) { return POWER_UP_BY_ID[id].name; }).join(', ') : '') +
      '</p></div>';
    return html;
  }
  /* Formula help, next to the problem and before the choices, in
     every mode including timed sections and simulations. Default ON;
     the hide toggle is for exam-realistic practice, because the real
     TEAS has no formula sheet. Before answering, the question's own
     leak guard also governs the card's tappable definitions, so a
     definition can never hand over a choice; after, all of it links. */
  function formulaCard(item, guard, answered) {
    var f = formulaFor(DATA, item);
    if (!f) return '';
    var toggle = '<button type="button" class="chip" data-action="toggle-formulas" aria-pressed="' +
      save.showFormulas + '">' + (save.showFormulas ? 'Hide formulas' : 'Show formulas') + '</button>';
    if (!save.showFormulas)
      return '<div class="formula-card formula-hidden"><p class="small muted">Formulas hidden for ' +
        'exam-realistic practice. The real TEAS has no formula sheet.</p>' + toggle + '</div>';
    var suppressed = answered ? null : (guard && guard.suppressedStemIds);
    return '<aside class="formula-card" aria-label="Formula for this problem">' +
      '<div class="formula-head"><p class="formula-kicker">Formula you need</p>' + toggle + '</div>' +
      '<p class="formula-name">' + terms(f.name, suppressed) + '</p>' +
      '<p class="formula-line">' + terms(f.formula, suppressed) + '</p>' +
      (f.vars ? '<p class="formula-vars">' + terms(f.vars, suppressed) + '</p>' : '') +
      '<p class="small muted">Practice help for memorizing it: the real TEAS has no formula sheet, ' +
      'so hide this when you want exam-realistic practice.</p></aside>';
  }
  function renderQuiz() {
    var entry = current(), item = entry.item;
    var category = categoryById(item.category);
    var mapped = quiz.examId ? mappingOf(item, quiz.examId) : null;
    var kicker = (entry.section ? entry.section + ' · ' : '') +
      (mapped && mapped.subcategory ? mapped.subcategory + ' · ' : '') +
      (category ? category.title : item.category) + ' · ' + levelLabel(item.level) +
      ((item.exam || []).length ? ' · ' + item.exam.join(' and ') : '');
    var html = '<section class="quiz-head"><button type="button" class="btn btn-ghost" data-action="quit">Leave round</button>' +
      '<p class="muted">' + esc(quiz.label) + ' · question ' + (quiz.index + 1) + ' of ' + quiz.items.length +
      ' · score ' + quiz.score + '</p>' +
      (quiz.plan.length ? '<p class="timer-wrap"><span class="timer-label">' +
        esc(quiz.plan[quiz.planIndex].title) + ' clock</span> ' +
        '<span class="quiz-timer" id="quiz-timer" role="timer">' +
        formatClock((quiz.deadline - Date.now()) / 1000) + '</span></p>' : '') +
      '</section>' +
      (quiz.plan.length ? '<p class="small muted">' + esc(quiz.timedNote) +
        ' Practice only, not the official exam. Feedback is shown as you go, and the clock keeps running.</p>' : '') +
      '<div class="bar quiz-bar"><span style="width:' + Math.round(quiz.index / quiz.items.length * 100) + '%"></span></div>' +
      '<article class="card question-card"><p class="eyebrow">' + esc(kicker) + '</p>' +
      '<h2 class="question">' +
      (quiz.answered ? terms(item.q) : terms(item.q, entry.guard.suppressedStemIds)) + '</h2>' +
      /* quiz.answered is set only on a recorded final answer. Second
         Chance returns before setting it, so a caught first attempt
         re-renders this same blank diagram and reveals no labels. */
      assignedVisual(item, quiz.answered);
    html += formulaCard(item, entry.guard, quiz.answered);
    if (quiz.message) html += '<p class="notice" aria-live="polite">' + esc(quiz.message) + '</p>';
    /* Exam tools (exam-tools.js): TEAS calculator in every section and
       periodic table on chemistry, HESI calculator in Mathematics only
       with the school-configurable note, shared rounds labelled
       practice. Panels dock in flow, never over the choices. */
    if (root.EXAM_TOOLS) html += root.EXAM_TOOLS.toolbarHTML(root.EXAM_TOOLS.toolAccess({
      examId: quiz.examId, section: entry.section, category: item.category,
      subcategory: mapped && mapped.subcategory }));
    html += '<div class="choices">';
    entry.order.forEach(function (orig, display) {
      var removed = quiz.removed.indexOf(display) >= 0;
      var crossed = quiz.crossed.indexOf(display) >= 0;
      var cls = 'choice', mark = '';
      if (quiz.answered && orig === item.answer) { cls += ' correct'; mark = 'Correct answer'; }
      else if (quiz.answered && display === quiz.chosen) { cls += ' wrong'; mark = 'Your answer'; }
      if (removed) cls += ' removed';
      if (crossed) cls += ' crossed';
      var inactive = quiz.answered || removed || crossed;
      /* A choice is a panel, not a button, so tappable definition buttons
         can live inside it. The letter is the real keyboard button;
         tapping anywhere else on the panel answers too. Before
         answering, choices link only when no choice holds a glossary
         term at all (see the leak guard); after, everything links. */
      html += '<div class="' + cls + (inactive ? ' inactive' : '') + '" data-choice="' + display + '">' +
        '<button type="button" class="choice-letter" data-action="answer" data-index="' + display +
        '" aria-label="Answer ' + 'ABCD'[display] + ': ' + esc(item.choices[orig]) + '"' +
        (inactive ? ' disabled' : '') + '>' + 'ABCD'[display] + '</button>' +
        '<span class="choice-text">' +
        ((quiz.answered || entry.guard.linkChoices) ? terms(item.choices[orig]) : esc(item.choices[orig])) +
        '</span>' +
        (mark ? '<span class="choice-mark">' + mark + '</span>' : '') +
        (removed ? '<span class="choice-mark">Removed</span>' : '') +
        (crossed && !quiz.answered ? '<span class="choice-mark">Crossed out</span>' : '') + '</div>';
    });
    html += '</div>';
    if (quiz.answered) {
      html += answerTeaching(entry) +
        '<button type="button" class="btn btn-primary btn-wide" data-action="next">' +
        (quiz.index + 1 >= quiz.items.length ? 'See results' : 'Next question') + '</button>';
    } else {
      html += powerUpBar();
    }
    return html + '</article>';
  }
  function answerChoice(display) {
    if (!quiz || quiz.answered) return;
    if (quiz.plan.length && Date.now() >= quiz.deadline) { expireSection(); return; }
    var entry = current();
    if (quiz.removed.indexOf(display) >= 0 || quiz.crossed.indexOf(display) >= 0) return;
    var correct = display === correctDisplay(entry);
    if (!correct && save.activeEffects.secondChance) {
      /* No reason, no correct answer, no definition change: the guard
         stays exactly as it was, so nothing leaks before the retry. */
      save.activeEffects.secondChance = false;
      quiz.crossed.push(display);
      quiz.message = 'Second Chance caught that attempt. It was not recorded. Answer the same question again.';
      persist(); render(); playSound('power'); return;
    }
    quiz.answered = true; quiz.chosen = display; quiz.message = '';
    if (correct) quiz.score++;
    quiz.answers.push({ id: entry.item.id, category: entry.item.category,
                        section: entry.section, correct: correct });
    quiz.result = applyAnswer(save, correct, entry.item.id);
    quiz.xpEarned += quiz.result.xp;
    quiz.coinsEarned += quiz.result.coins;
    quiz.earned = quiz.earned.concat(quiz.result.earned);
    persist(); render();
    /* Round 10 feedback (220ms) and labelled-diagram reveal (200ms),
       fired here only, on a fresh recorded answer: a restored
       answered question re-renders without either class. */
    fx(document.querySelector('.teaching'), 'r10-fx');
    fx(document.querySelector('.quiz-visual.labelled'), 'r10-reveal');
    /* Land on the verdict, not past the teaching (Round 6, T2): focus
       the panel heading without scrolling, then nudge only if the
       sticky header would cover it. Second Chance returned above, so
       this never runs before a recorded final answer. */
    var verdict = document.querySelector('.teaching h3');
    if (verdict) {
      verdict.focus({ preventScroll: true });
      var header = document.querySelector('.site-header');
      var hh = header ? header.offsetHeight : 0, vTop = verdict.getBoundingClientRect().top;
      if (vTop < hh + 12) root.scrollBy(0, vTop - hh - 12);
    }
    playSound(answerSound(correct, quiz.result));
    if (correct) celebrate(quiz.result && quiz.result.levelUp);
  }
  function nextQuestion() {
    if (quiz.index + 1 < quiz.items.length) {
      quiz.index++; resetQuestionState();
      /* Crossing into a new simulation section starts that section's
         own clock; leftover time never carries over. */
      var section = quiz.plan[quiz.planIndex];
      if (section && quiz.index >= section.end && quiz.planIndex + 1 < quiz.plan.length) {
        quiz.planIndex++;
        quiz.deadline = Date.now() + quiz.plan[quiz.planIndex].seconds * 1000;
        quiz.message = 'Now ' + quiz.plan[quiz.planIndex].title + ', on its own clock. ' +
                       'The section behind you stays closed.';
      }
      render(); root.scrollTo(0, 0);
      fx(document.querySelector('.question-card'), 'r10-question-in');
      return;
    }
    finishQuiz();
  }
  function finishQuiz() {
    stopTimer();
    if (!quiz.finished) {
      quiz.finished = true;
      var bonus = finishRoundRewards(save, quiz.score, quiz.items.length);
      quiz.coinsEarned += bonus.coins;
      quiz.earned = quiz.earned.concat(bonus.earned);
      recordHistory(save, quiz.label, quiz.score, quiz.items.length, quiz.xpEarned, quiz.coinsEarned);
      lastRound = { mode: quiz.mode, label: quiz.label, categoryId: quiz.categoryId, again: quiz.again,
                    examId: quiz.examId, answers: quiz.answers, expired: quiz.expired,
                    expiredSections: quiz.expiredSections,
                    score: quiz.score, total: quiz.items.length, xp: quiz.xpEarned,
                    coins: quiz.coinsEarned, earned: quiz.earned };
      persist(); playSound('finish');
    }
    screen = 'results'; render(); root.scrollTo(0, 0);
  }
  function breakdownCard(title, rows) {
    if (!rows.length) return '';
    return '<section class="section"><h2>' + esc(title) + '</h2><div class="card">' +
      rows.map(function (r) {
        var pct = r.total ? Math.round(r.right / r.total * 100) : 0;
        return '<div class="accuracy-row"><div><strong>' + esc(r.title) + '</strong></div><span>' +
          r.right + ' of ' + r.total + ' · ' + pct + ' percent</span>' +
          '<span class="bar small-bar"><span style="width:' + pct + '%"></span></span></div>';
      }).join('') + '</div></section>';
  }
  function renderResults() {
    var r = lastRound || { label: 'Quiz', score: 0, total: 0, xp: 0, coins: 0, earned: [], answers: [] };
    var answers = r.answers || [];
    var pct = r.total ? Math.round(r.score / r.total * 100) : 0;
    var unanswered = r.total - answers.length;
    var byCategory = breakdown(answers, function (a) {
      var c = categoryById(a.category); return c ? c.title : a.category;
    });
    var bySection = breakdown(answers, function (a) { return a.section; });
    var weakest = byCategory.filter(function (x) { return x.total >= 2; })
      .sort(function (a, b) { return a.right / a.total - b.right / b.total; })[0];
    return '<section class="hero"><div class="hero-copy"><p class="eyebrow">' +
      (r.expired ? 'Time · round closed' : 'Round finished') + '</p>' +
      '<h1>' + r.score + ' of ' + r.total + ' · ' + pct + ' percent</h1>' +
      '<p class="muted">' + esc(r.label) + '. You earned ' + r.xp + ' experience points and ' + r.coins +
      ' coins, finishing bonus included. You now have ' + save.coins + ' coins.</p>' +
      (unanswered ? '<p class="notice">' + unanswered + ' question' + (unanswered === 1 ? ' was' : 's were') +
        ' left unanswered when the clock ran out. Unanswered questions were not recorded as answers, ' +
        'but on the real TEAS there is no guessing penalty, so never leave one blank.</p>' : '') +
      ((r.expiredSections || []).length && !unanswered
        ? '<p class="small muted">Section clocks that ran out: ' + esc(r.expiredSections.join(', ')) + '.</p>' : '') +
      (r.examId === 'TEAS' ? '<p class="small muted">St. Philip\'s Generic nursing AAS target is a 70 percent ' +
        'overall composite on the official TEAS. This practice percent is a study signal, not a predicted ' +
        'official score.</p>' : '') +
      (r.mode === 'diagnostic' && weakest ? '<p><strong>Study next: ' + esc(weakest.title) + '</strong> (' +
        weakest.right + ' of ' + weakest.total + '). Then rerun the diagnostic and watch it move.</p>' : '') +
      (r.earned.length ? '<p><strong>Power-ups earned:</strong> ' +
        r.earned.map(function (id) { return POWER_UP_BY_ID[id] ? POWER_UP_BY_ID[id].name : id; }).join(', ') + '</p>' : '') +
      '<div class="button-row">' +
      '<button type="button" class="btn btn-primary" data-action="again">Play this round again</button>' +
      (r.examId ? '<button type="button" class="btn btn-ghost" data-action="exam" data-exam="' + r.examId +
        '">' + r.examId + ' sections</button>' : '') +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="shop">Open the shop</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="home" data-force="1">All rounds</button></div></div>' +
      '<div class="hero-art">' + characterSVG(save.equipped, { uid: 'results', appearance: save.appearance }) + '</div></section>' +
      breakdownCard('By section', bySection.length > 1 ? bySection : []) +
      breakdownCard(r.mode === 'diagnostic' ? 'Diagnostic, by category' : 'By category',
                    byCategory.length > 1 || r.mode === 'diagnostic' ? byCategory : []);
  }

  /* ================= flashcards screen ================= */
  function fcDeck() {
    var deck = filterFlashcards(DATA.flashcards, save.cardMarks, fc);
    if (fc.shuffled && fc.order) {
      var byId = {};
      deck.forEach(function (c) { byId[c.id] = c; });
      var ordered = fc.order.map(function (id) { return byId[id]; }).filter(Boolean);
      deck.forEach(function (c) { if (fc.order.indexOf(c.id) < 0) ordered.push(c); });
      deck = ordered;
    }
    fc.index = Math.max(0, Math.min(fc.index, Math.max(0, deck.length - 1)));
    return deck;
  }
  /* A long card face scrolls inside itself; that inner scroll is part
     of the reader's place (Round 6, Astra's closing note), remembered
     per card and face and restored after any rebuild. */
  function captureFaceScroll() {
    if (screen !== 'cards') return;
    var deck = fcDeck(), card = deck[fc.index];
    if (!card) return;
    var front = document.querySelector('.flashcard-front');
    var back = document.querySelector('.flashcard-back');
    if (front) fc.faceScroll[card.id + ':front'] = front.scrollTop;
    if (back) fc.faceScroll[card.id + ':back'] = back.scrollTop;
  }
  function fcMove(step) {
    captureFaceScroll();
    var deck = fcDeck();
    if (!deck.length) return;
    fc.index = (fc.index + step + deck.length) % deck.length;
    fc.flipped = false;
    render();
  }
  function renderCards() {
    var deck = fcDeck();
    var overall = cardStats(DATA.flashcards, save.cardMarks);
    var inFilter = cardStats(filterFlashcards(DATA.flashcards, save.cardMarks,
      { category: fc.category, level: fc.level, exam: fc.exam }), save.cardMarks);
    var html = '<p class="eyebrow">Flashcards</p><h1>The material, as cards.</h1>' +
      '<p class="muted">Tap a card to flip it. Dotted words open their definition without flipping. ' +
      'Keyboard: space flips, arrow keys move, K marks Know it, L marks Still learning.</p>' +
      '<p class="fc-stats"><strong>' + overall.known + ' known</strong> · ' + overall.learning +
      ' still learning · ' + overall.unmarked + ' unmarked, of ' + overall.total + ' cards' +
      (fc.category !== 'all' || fc.level !== 'all' || fc.exam !== 'both'
        ? ' <span class="muted">(this filter: ' + inFilter.known + ' known, ' + inFilter.learning +
          ' still learning, ' + inFilter.unmarked + ' unmarked)</span>' : '') + '</p>' +
      '<div class="fc-filters"><label>Category <select id="fc-category">' +
      '<option value="all">All categories</option>' +
      DATA.categories.filter(function (c) {
        return DATA.flashcards.some(function (x) { return x.category === c.id; });
      }).map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (fc.category === c.id ? ' selected' : '') + '>' + esc(c.title) + '</option>';
      }).join('') + '</select></label>' +
      '<div class="chip-row" role="group" aria-label="Card exam filter">' +
      [['both','TEAS and HESI'],['TEAS','TEAS'],['HESI','HESI']].map(function (r) {
        return '<button type="button" class="chip' + (fc.exam === r[0] ? ' active' : '') +
          '" data-action="fc-exam" data-exam="' + r[0] + '" aria-pressed="' + (fc.exam === r[0]) + '">' + r[1] + '</button>';
      }).join('') + '</div>' +
      levelChips(fc.level, 'fc-level') +
      '<div class="chip-row">' +
      '<button type="button" class="chip' + (fc.onlyLearning ? ' active' : '') + '" data-action="fc-learning" aria-pressed="' +
      fc.onlyLearning + '">Still learning only</button>' +
      '<button type="button" class="chip' + (fc.shuffled ? ' active' : '') + '" data-action="fc-shuffle" aria-pressed="' +
      fc.shuffled + '">' + (fc.shuffled ? 'Shuffled · shuffle again' : 'Shuffle') + '</button>' +
      (fc.shuffled ? '<button type="button" class="chip" data-action="fc-unshuffle">Back in order</button>' : '') +
      '</div></div>';
    if (!deck.length) {
      return html + '<p class="notice">' + (fc.onlyLearning
        ? 'Nothing marked Still learning in this filter. Either it is all known, or nothing is marked yet.'
        : 'No cards in this filter yet.') + '</p>' + fcResetRow();
    }
    var card = deck[fc.index];
    var category = categoryById(card.category);
    /* Both faces sit in the page for the flip, so only the face now
       showing gets a diagram: blank on the front, labelled on the back,
       and the labelled drawing is never in the page before the flip.
       Tapping the picture flips like tapping anywhere else on the card;
       definition buttons in the caption carry data-action, so they open
       the definition without flipping, exactly as in the card text. */
    var cardVisual = assignedVisual(card, fc.flipped,
      'Diagram with its labels hidden. Flip the card for the labelled version.');
    var mark = save.cardMarks[card.id];
    html += '<p class="fc-position">Card ' + (fc.index + 1) + ' of ' + deck.length +
      (mark ? ' · <span class="fc-mark fc-mark-' + mark + '">' + (mark === 'known' ? 'Know it' : 'Still learning') + '</span>' : '') + '</p>' +
      '<div class="bar fc-bar"><span style="width:' + Math.round((fc.index + 1) / deck.length * 100) + '%"></span></div>' +
      '<div class="flashcard' + (fc.flipped ? ' flipped' : '') + (cardVisual ? ' has-visual' : '') +
      '" id="flashcard" tabindex="0" role="button" ' +
      'aria-label="' + (fc.flipped ? 'Card back. Activate to see the front.' : 'Card front. Activate to flip and see the answer.') + '">' +
      '<div class="flashcard-inner">' +
      '<div class="flashcard-face flashcard-front" ' + (fc.flipped ? 'aria-hidden="true" inert' : '') + '>' +
        '<p class="fc-kicker">' + esc((category ? category.title : card.category) + ' · ' + levelLabel(card.level) +
          (card.tag ? ' · ' + card.tag : '')) + '</p>' +
        '<p class="fc-front-text">' + terms(card.front, flashcardFrontGuard(card, TERM_INDEX, MATCHER)) + '</p>' +
        (fc.flipped ? '' : cardVisual) +
        '<p class="fc-hint">Tap to flip</p></div>' +
      '<div class="flashcard-face flashcard-back" ' + (fc.flipped ? '' : 'aria-hidden="true" inert') + '>' +
        '<p class="fc-kicker">Answer' + (card.tag ? ' · ' + esc(card.tag) : '') + '</p>' +
        '<p class="fc-back-text">' + terms(card.back) + '</p>' +
        (fc.flipped ? cardVisual : '') +
        '<p class="fc-hint">Tap to flip back</p></div>' +
      '</div></div>' +
      '<div class="fc-actions">' +
      '<button type="button" class="btn btn-ghost" data-action="fc-prev" aria-label="Previous card">← Previous</button>' +
      '<button type="button" class="btn btn-learning" data-action="fc-mark" data-mark="learning">Still learning</button>' +
      '<button type="button" class="btn btn-primary" data-action="fc-mark" data-mark="known">Know it</button>' +
      '<button type="button" class="btn btn-ghost" data-action="fc-next" aria-label="Next card">Next →</button></div>' +
      '<p class="small muted">Marking a card moves to the next one. The first time a card is ever marked Know it, it pays 2 experience points. Cards never pay coins, so the quiz stays the way to earn the shop.</p>';
    return html + fcResetRow();
  }
  function fcResetRow() {
    return '<div class="button-row"><button type="button" class="btn btn-danger" data-action="fc-reset">Reset flashcard markings</button></div>';
  }
  function wireCards() {
    var select = document.getElementById('fc-category');
    if (select) select.addEventListener('change', function () {
      fc.category = select.value; fc.index = 0; fc.flipped = false; render();
    });
    var card = document.getElementById('flashcard');
    if (!card) return;
    var deck = fcDeck(), currentCard = deck[fc.index];
    if (currentCard) {
      var front = card.querySelector('.flashcard-front');
      var back = card.querySelector('.flashcard-back');
      if (front) front.scrollTop = fc.faceScroll[currentCard.id + ':front'] || 0;
      if (back) back.scrollTop = fc.faceScroll[currentCard.id + ':back'] || 0;
    }
    var startX = null;
    card.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    card.addEventListener('pointerup', function (e) {
      if (startX == null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 64 && !e.target.closest('.term')) {
        card.dataset.swiped = '1';
        fcMove(dx < 0 ? 1 : -1);
      }
    });
  }

  /* ================= reference screen ================= */
  function renderReference() {
    var html = '<p class="eyebrow">Study</p><h1>The exam, on paper.</h1>' +
      '<p class="notice"><strong>Practice only.</strong> This site is not affiliated with ATI or Elsevier, ' +
      'holds no real exam questions, and cannot predict an official score. St. Philip\'s Generic nursing AAS ' +
      'requires the ATI TEAS at 70 percent overall composite, checked Dec 11, 2026; confirm with the program.</p>' +
      '<p class="muted">Dotted words are tappable definitions, here and everywhere else on this site.</p>';
    if (root.EXAM_TOOLS) html += '<section class="section"><h2>Exam tools</h2><div class="card">' +
      root.EXAM_TOOLS.toolbarHTML(root.EXAM_TOOLS.toolAccess({ study: true })) + '</div></section>';
    if ((DATA.formulas || []).length) {
      var groups = [];
      DATA.formulas.forEach(function (f) {
        if (groups.indexOf(f.group) < 0) groups.push(f.group);
      });
      html += '<section class="section formula-sheet"><h2>Formula sheet</h2>' +
        '<p class="muted">All ' + DATA.formulas.length + ' formulas, rules and conversions the math ' +
        'and calculation problems on this site use, grouped. The same card appears next to each ' +
        'problem, and every one is also a flashcard in the Formulas deck. ' +
        '<strong>The real TEAS has no formula sheet</strong>, so these are for memorizing: hide the ' +
        'card in a quiz when you want exam-realistic practice. Dotted words are tappable definitions.</p>' +
        '<div class="button-row"><button type="button" class="chip" data-action="toggle-formulas" ' +
        'aria-pressed="' + save.showFormulas + '">' +
        (save.showFormulas ? 'Formulas shown in quizzes · hide them' : 'Formulas hidden in quizzes · show them') +
        '</button></div>' +
        groups.map(function (g) {
          return '<div class="card formula-group"><h3>' + esc(g) + '</h3><dl class="formula-list">' +
            DATA.formulas.filter(function (f) { return f.group === g; }).map(function (f) {
              return '<div><dt>' + terms(f.name) + '</dt><dd><span class="formula-line">' +
                terms(f.formula) + '</span>' +
                (f.vars ? '<span class="formula-vars">' + terms(f.vars) + '</span>' : '') + '</dd></div>';
            }).join('') + '</dl></div>';
        }).join('') + '</section>';
    }
    (DATA.exams || []).forEach(function (exam) {
      html += '<section class="section"><h2>' + esc(exam.title) + ': structure</h2><div class="card">' +
        '<p>' + (exam.questions
          ? '<strong>Official: ' + exam.questions + ' questions, ' + exam.minutes + ' minutes.</strong> ' + esc(exam.orderNote || '') + ' ' + esc(exam.breakNote || '')
          : '<strong>Counts, timing and official subcategories are not published by Elsevier</strong> in the public pages checked. Sections below are its verified subject areas; topics on this site are study topics, not a blueprint.') + '</p>' +
        '<div class="table-wrap"><table class="exam-table"><thead><tr><th>Section</th><th>Official</th><th>' +
        (exam.questions ? 'Official subcategories' : 'Study topics here') + '</th><th>Bank</th></tr></thead><tbody>' +
        exam.sections.map(function (sec) {
          return '<tr><td><strong>' + esc(sec.title) + '</strong></td><td>' + esc(officialText(sec)) + '</td><td>' +
            (sec.subcategories.length
              ? sec.subcategories.map(function (x) { return esc(x.title) + ' (' + x.questions + ' scored)'; }).join('; ')
              : (sec.studyTopics || []).map(function (x) { return esc(x.title); }).join('; ') || 'None yet') +
            '</td><td>' + examPool(DATA, exam.id, sec.id).length + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<div class="button-row"><button type="button" class="btn btn-primary" data-action="exam" data-exam="' +
        exam.id + '">Open ' + exam.id + ' mode</button></div></div></section>';
    });
    var diagramIds = Object.keys(VISUALS.diagrams || {});
    if (diagramIds.length) {
      html += '<section class="section diagram-section"><h2>Diagrams</h2>' +
        '<p class="muted">' + diagramIds.length + ' original diagrams, all labelled here. ' +
        'In a quiz and on a flashcard front the same pictures appear with their labels ' +
        'hidden, and the labelled version waits until you have answered or flipped. ' +
        'Dotted words in the captions are tappable definitions.</p>' +
        '<div class="diagram-grid">' +
        diagramIds.map(function (id) { return visualFigure(id, true); }).join('') +
        '</div></section>';
    }
    if (!DATA.reference.length) html += '<p class="muted">No reference sections in the data yet.</p>';
    DATA.reference.forEach(function (section, i) {
      html += '<section class="section reference-section" style="--card-accent:' + ACCENTS[i % ACCENTS.length] +
        '"><h2>' + terms(section.title) + '</h2><div class="card">';
      section.groups.forEach(function (g) {
        if (g.title) html += '<h3 class="reference-group">' + terms(g.title) + '</h3>';
        html += '<ul class="reference-items">' + g.items.map(function (item) {
          return '<li>' + rich(item) + '</li>';
        }).join('') + '</ul>';
      });
      html += '</div></section>';
    });
    if (DATA.glossary.length) {
      html += '<section class="section"><h2>Glossary</h2><div class="card"><dl class="glossary">' +
        DATA.glossary.map(function (g) {
          return '<div><dt>' + esc(g.term) + '</dt><dd>' + terms(g.def) + '</dd></div>';
        }).join('') + '</dl></div></section>';
    }
    if (DATA.sources.length) {
      html += '<section class="section"><h2>Sources</h2><div class="card"><ul class="reference-items">' +
        DATA.sources.map(function (s) {
          return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a></li>';
        }).join('') + '</ul></div></section>';
    }
    return html;
  }

  function itemPreview(item) {
    if (item.slot === 'theme')
      return '<div class="theme-preview" style="--p1:' + item.c1 + ';--p2:' + item.c2 + '" aria-hidden="true">' +
             '<span></span><span></span><span></span></div>';
    var equipped = Object.assign({}, save.equipped);
    equipped[item.slot] = item.id;
    return characterSVG(equipped, { uid: 'p' + item.id.replace(/-/g, ''),
                                     viewBox: appearancePreviewBox(item.slot, save.appearance),
                                     appearance: save.appearance,
                                     label: 'Preview of ' + item.name + ' on your student' });
  }
  /* Who the student is, always free and kept apart from the coin shop:
     traits a person picks, no race button. The preview sticks beside
     the controls (above them on a phone) and redraws on every slider
     step, so size and height are judged on the student, not the number.
     Choices save on this device and travel in backup codes. */
  function renderCharacterPanel() {
    var a = sanitizeAppearance(save.appearance);
    function chips(key, title) {
      var html = '<div class="appearance-group" role="group" aria-label="' + esc(title) + '">' +
        '<h3>' + esc(title) + '</h3><div class="chip-row">';
      APPEARANCE_OPTIONS[key].forEach(function (o) {
        var swatch = o.skin || o.c;
        html += '<button type="button" class="chip' + (a[key] === o.id ? ' active' : '') +
          '" aria-pressed="' + (a[key] === o.id) + '" data-action="appearance" data-key="' + key +
          '" data-id="' + o.id + '">' +
          (swatch ? '<span class="swatch" aria-hidden="true" style="background:' + swatch + '"></span>' : '') +
          esc(o.label) + '</button>';
      });
      html += '</div>';
      if (key === 'facialHair' && a.hairStyle === 'hijab')
        html += '<p class="small muted">Covered while the hijab is on. Your choice is kept for when you change the hair.</p>';
      return html + '</div>';
    }
    function slider(key) {
      var c = APPEARANCE_SLIDERS[key], id = 'appearance-' + key;
      return '<div class="appearance-group appearance-slider">' +
        '<div class="slider-head"><h3><label for="' + id + '">' + esc(c.label) + '</label></h3>' +
        '<output id="' + id + '-value" for="' + id + '">' +
        esc(appearanceSliderLabel(key, a[key])) + '</output></div>' +
        '<input type="range" id="' + id + '" min="' + c.min + '" max="' + c.max +
        '" step="' + c.step + '" value="' + a[key] + '" data-appearance-slider="' + key +
        '" aria-describedby="' + id + '-help">' +
        '<div class="slider-ends" aria-hidden="true"><span>' + esc(c.low) + '</span><span>' +
        esc(c.high) + '</span></div>' +
        '<p class="small muted" id="' + id + '-help">' + esc(c.help) + '</p></div>';
    }
    var controls = chips('skin', 'Skin tone') + chips('hairStyle', 'Hair or covering') +
      chips('hairColor', 'Hair colour') +
      (a.hairStyle === 'hijab' ? chips('covering', 'Hijab colour') : '') +
      chips('body', 'Body') + slider('bodyShape') + slider('build') + slider('height') +
      chips('facialHair', 'Facial hair');
    return '<section class="card appearance"><h2>Your character, always free</h2>' +
      '<p class="muted">Skin tone, hair, body, shape, build, height and facial hair cost no coins, ever. ' +
      'Drag a slider and the student changes with it. Your choices save on this device and travel in your ' +
      'backup code, and every hoodie, jacket, cap and bag in the shop is fitted to the student you pick.</p>' +
      '<div class="appearance-layout"><div class="appearance-preview" id="appearance-preview">' +
      characterSVG(save.equipped, { uid: 'character', appearance: save.appearance }) + '</div>' +
      '<div class="appearance-controls">' + controls +
      '<div class="button-row"><button type="button" class="btn btn-ghost" ' +
      'data-action="reset-appearance">Back to the original student</button></div>' +
      '</div></div></section>';
  }
  function renderShop() {
    var html = '<section class="shop-top"><div class="shop-art">' + characterSVG(save.equipped, { uid: 'shop', appearance: save.appearance }) + '</div>' +
      '<div><p class="eyebrow">Shop</p><h1>Dress your student for exam morning.</h1>' +
      '<p class="muted">' + SHOP_ITEMS.length + ' cosmetics and ' + POWER_UPS.length +
      ' power-ups, every one at a fixed coin price. Who your student is (the Your character tab) is always free. No real money, no random boxes. A correct answer pays 5 coins, finishing a round pays more, and spendable experience points exchange at 5 for 1 coin. Your level runs on lifetime points, so spending never lowers it.</p>' +
      '<p><strong>' + save.coins + ' coins</strong> · ' + save.spendableXP + ' spendable experience points</p>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="exchange" data-amount="50">Exchange 50 experience points for 10 coins</button>' +
      '<button type="button" class="btn btn-ghost" data-action="exchange" data-amount="all">Exchange all</button></div></div></section>';
    html += '<div class="slot-tabs" role="tablist" aria-label="Shop sections">';
    ['character', 'powerups'].concat(Object.keys(SLOT_LABELS)).forEach(function (slot) {
      html += '<button type="button" role="tab" aria-selected="' + (shopSlot === slot) +
        '" class="slot-tab' + (shopSlot === slot ? ' active' : '') + '\" data-action=\"slot\" data-slot=\"' + slot + '\">' +
        esc(slot === 'character' ? 'Your character · Free' : slot === 'powerups' ? 'Power-ups' : SLOT_LABELS[slot]) + '</button>';
    });
    html += '</div>';
    if (shopSlot === 'character') return html + renderCharacterPanel();
    if (shopSlot === 'powerups') {
      html += '<div class="shop-grid">';
      POWER_UPS.forEach(function (u) {
        html += '<article class="shop-card"><div class="power-big" aria-hidden="true">' + esc(u.icon) + '</div>' +
          '<p class="rarity">You have ' + save.powerUps[u.id] + '</p><h3>' + esc(u.name) + '</h3>' +
          '<p class="small muted">' + esc(u.desc) + '</p><p class="small muted"><strong>Earn it:</strong> ' + esc(u.earned) + '</p>' +
          '<button type="button" class="btn ' + (save.coins >= u.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy-power" data-id="' + u.id + '"' + (save.coins >= u.price ? '' : ' disabled') + '>' +
          (save.coins >= u.price ? 'Buy for ' + u.price + ' coins' : u.price + ' coins · need ' + (u.price - save.coins) + ' more') +
          '</button></article>';
      });
      return html + '</div>';
    }
    html += '<div class="shop-grid">';
    SHOP_ITEMS.filter(function (i) { return i.slot === shopSlot; }).forEach(function (item) {
      var owned = save.ownedItems.indexOf(item.id) >= 0;
      var on = save.equipped[item.slot] === item.id;
      html += '<article class="shop-card rarity-' + item.rarity.toLowerCase() + '">' +
        '<div class="shop-preview">' + itemPreview(item) + '</div>' +
        '<p class="rarity">' + esc(item.rarity) + (item.price ? ' · ' + item.price + ' coins' : ' · Free') + '</p>' +
        '<h3>' + esc(item.name) + '</h3>';
      if (owned)
        html += '<button type="button" class="btn ' + (on ? 'btn-ghost' : 'btn-primary') +
          '" data-action="equip" data-id="' + item.id + '">' + (on ? 'Wearing it now' : 'Wear it') + '</button>';
      else
        html += '<button type="button" class="btn ' + (save.coins >= item.price ? 'btn-primary' : 'btn-ghost') +
          '" data-action="buy" data-id="' + item.id + '"' + (save.coins >= item.price ? '' : ' disabled') + '>' +
          (save.coins >= item.price ? 'Buy for ' + item.price + ' coins' : 'Need ' + (item.price - save.coins) + ' more coins') + '</button>';
      html += '</article>';
    });
    return html + '</div>';
  }

  function renderProfile() {
    var li = levelInfo(save.lifetimeXP);
    var cards = cardStats(DATA.flashcards, save.cardMarks);
    var html = '<p class="eyebrow">Progress</p><h1>Your study record</h1>' +
      '<div class="stats-grid">' +
      [['Level', li.level], ['Lifetime experience points', save.lifetimeXP],
       ['Spendable experience points', save.spendableXP], ['Coins', save.coins],
       ['Answered', save.totalAnswered],
       ['Correct', save.totalAnswered ? Math.round(save.totalCorrect / save.totalAnswered * 100) + ' percent' : '0 percent'],
       ['Current streak', save.streak], ['Best streak', save.bestStreak],
       ['Day streak', effectiveDailyStreak(save)],
       ['Missed waiting', poolForMode(DATA, 'missed', null, save.missed).length],
       ['Flashcards known', cards.known + ' of ' + cards.total],
       ['Still learning', cards.learning]
      ].map(function (r) {
        return '<div class="stat-card"><span>' + esc(r[0]) + '</span><strong>' + esc(r[1]) + '</strong></div>';
      }).join('') + '</div>';
    html += '<section class="section"><h2>Category accuracy</h2><div class="card">';
    DATA.categories.forEach(function (c) {
      var qs = poolForMode(DATA, 'category', c.id, save.missed, 'all');
      if (!qs.length) return;
      var right = 0, wrong = 0;
      qs.forEach(function (q) {
        var p = save.perQuestion[q.id] || {}; right += p.right || 0; wrong += p.wrong || 0;
      });
      var total = right + wrong;
      html += '<div class="accuracy-row"><div><strong>' + esc(c.title) + '</strong></div><span>' +
        (total ? Math.round(right / total * 100) + ' percent of ' + total + ' answers' : 'Not started') + '</span>' +
        '<span class="bar small-bar"><span style="width:' + (total ? Math.round(right / total * 100) : 0) + '%"></span></span></div>';
    });
    html += '</div></section><section class="section"><h2>Recent rounds</h2><div class="card">' +
      (save.history.length ? '<ul class="history">' + save.history.slice(0, 15).map(function (h) {
        return '<li><strong>' + esc(h.mode) + '</strong><span>' + h.score + ' of ' + h.total + ' · +' + h.xp +
          ' experience points · +' + h.coins + ' coins · ' + esc(h.date) + '</span></li>';
      }).join('') + '</ul>' : '<p class="muted">No rounds finished yet. A Quick 10 is a good first session.</p>') +
      '</div></section>';
    html += '<section class="section"><h2>Settings and backup</h2><div class="card">' +
      '<label class="check-row"><input type="checkbox" id="reduced-motion"' + (save.reducedMotion ? ' checked' : '') +
      '> Reduce motion and celebration effects</label>' +
      '<p class="muted">Progress, flashcard markings included, saves in this browser on this device only. Copy a backup code before clearing site data or moving devices, then paste it here to restore.</p>' +
      '<label for="backup-out"><strong>Your backup code</strong></label>' +
      '<textarea id="backup-out" readonly rows="4">' + esc(encodeBackup(save)) + '</textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-ghost" data-action="copy-backup">Copy backup code</button></div>' +
      '<label for="backup-in"><strong>Restore a backup code</strong></label>' +
      '<textarea id="backup-in" rows="4" placeholder="Paste a backup code from this quiz"></textarea>' +
      '<div class="button-row"><button type="button" class="btn btn-primary" data-action="import-backup">Restore backup</button>' +
      '<button type="button" class="btn btn-danger" data-action="reset">Erase progress on this device</button></div>' +
      '</div></section>';
    return html;
  }

  function celebrate(levelUp) {
    if (reducedMotion()) return;
    var fx = ITEM_BY_ID[save.equipped.effect] || ITEM_BY_ID[DEFAULT_EQUIPPED.effect];
    var layer = document.createElement('div');
    layer.className = 'celebration'; layer.setAttribute('aria-hidden', 'true');
    /* Round 10 rim: 600ms ease-out, softer peak, thin rim + soft
       inset; the level-up variant (900ms, higher peak) is chosen
       only from the already-existing levelUp result flag, passed in
       by the answer handler as a presentation parameter. Particle
       fall and the 1600ms cleanup are unchanged. */
    var rim = document.createElement('span');
    rim.className = 'celebration-rim' + (levelUp ? ' levelup' : '');
    layer.appendChild(rim);
    for (var i = 0; i < 34; i++) {
      var p = document.createElement('span');
      p.className = 'particle fx-' + fx.art;
      p.style.background = i % 2 ? fx.c2 : fx.c1;
      p.style.left = (8 + Math.random() * 84) + 'vw';
      p.style.animationDelay = (Math.random() * .18) + 's';
      p.style.setProperty('--drift', (Math.random() * 140 - 70) + 'px');
      p.style.setProperty('--spin', (Math.random() * 540 - 270) + 'deg');
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 1600);
  }

  /* Alternate TEAS formats graded as themselves: multiple select
     (exact set, no partial credit), typed numeric, ordered response
     (tap sequence), hot spot (marker on an unlabelled diagram). */
  function tdScene(scene) {
    var art = {
      heart: '<path d="M50 92C20 70 14 48 18 30 21 14 38 8 50 20 62 8 79 14 82 30 86 48 80 70 50 92Z" fill="#7a3442"/><path d="M50 18v70M20 46h60" stroke="#2a0b16" stroke-width="3"/><path d="M42 18c0-10 16-10 16 0" fill="none" stroke="#ff8a73" stroke-width="6"/>',
      cell: '<ellipse cx="50" cy="50" rx="46" ry="42" fill="#24382f" stroke="#8fe0bd" stroke-width="3"/><circle cx="50" cy="50" r="17" fill="#6b2d40" stroke="#f3e5cb" stroke-width="2"/><ellipse cx="82" cy="24" rx="10" ry="6" fill="#f4a940" transform="rotate(-25 82 24)"/><ellipse cx="18" cy="78" rx="10" ry="6" fill="#8ec9e8" transform="rotate(20 18 78)"/><circle cx="28" cy="26" r="2.5" fill="#f3e5cb"/><circle cx="74" cy="74" r="2.5" fill="#f3e5cb"/>',
      lungs: '<path d="M50 4v26M50 30 32 44M50 30l18 14" stroke="#f3e5cb" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M34 36C14 40 10 66 16 82c8 6 24 4 28-2V44Z" fill="#a85a55"/><path d="M66 36c20 4 24 30 18 46-8 6-24 4-28-2V44Z" fill="#a85a55"/><path d="M8 94c14-10 70-10 84 0" stroke="#8ec9e8" stroke-width="6" fill="none" stroke-linecap="round"/>'
    };
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (art[scene] || art.cell) + '</svg>';
  }
  function renderTypes() {
    var drills = root.TEAS_TYPE_DRILLS || [];
    if (!drills.length) return '<p class="notice">No question-type drills loaded.</p>';
    if (td.done) return '<section class="section"><h1>Real TEAS question types</h1><div class="card">' +
      '<p><strong>' + td.score + ' of ' + drills.length + ' correct.</strong> No partial credit, just like ATI: ' +
      'a select-all set or an order is right only when it is exactly right.</p>' +
      '<div class="button-row"><button type="button" class="btn btn-primary" data-action="td-restart">Run them again</button>' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="home" data-force="1">All rounds</button></div></div></section>';
    var d = drills[td.i], html = '<section class="quiz-head">' +
      '<button type="button" class="btn btn-ghost" data-action="nav" data-screen="home" data-force="1">All rounds</button>' +
      '<p class="muted">Question types · ' + (td.i + 1) + ' of ' + drills.length + ' · score ' + td.score + '</p></section>' +
      '<article class="card question-card"><p class="eyebrow">' + esc(d.label) + '</p>' +
      '<h2 class="question">' + esc(d.q) + '</h2>';
    if (d.type === 'multi') {
      html += '<p class="small muted">Select every correct answer. One extra or one missing makes the whole question wrong.</p><div class="choices">' +
        d.options.map(function (o, i) {
          var on = td.sel.indexOf(i) >= 0;
          return '<button type="button" class="choice td-choice' + (on ? ' td-on' : '') +
            (td.checked !== null && d.correct.indexOf(i) >= 0 ? ' correct' : '') +
            '" data-action="td-toggle" data-index="' + i + '" aria-pressed="' + on + '"' +
            (td.checked !== null ? ' disabled' : '') + '><span class="choice-letter">' + (on ? '✓' : '□') +
            '</span><span class="choice-text">' + esc(o) + '</span></button>';
        }).join('') + '</div>';
    } else if (d.type === 'numeric') {
      html += '<label class="td-numeric">Your answer <input id="td-value" type="text" inputmode="decimal" ' +
        'aria-label="Type the numeric answer" autocomplete="off" value="' + esc(td.draft || '') + '"' +
        (td.checked !== null ? ' disabled' : '') +
        '> ' + esc(d.unit || '') + '</label>';
    } else if (d.type === 'ordered') {
      html += '<p class="small muted">Tap the items in order. Tap Clear to start the sequence over.</p><div class="choices">' +
        d.options.map(function (o, i) {
          var at = td.order.indexOf(i);
          return '<button type="button" class="choice td-choice' + (at >= 0 ? ' td-on' : '') +
            '" data-action="td-order" data-index="' + i + '"' + (td.checked !== null || at >= 0 ? ' disabled' : '') +
            '><span class="choice-letter">' + (at >= 0 ? at + 1 : '·') + '</span><span class="choice-text">' + esc(o) + '</span></button>';
        }).join('') + '</div>' +
        (td.checked === null ? '<button type="button" class="btn btn-ghost" data-action="td-clear">Clear order</button>' : '');
    } else if (d.type === 'hotspot') {
      html += '<div class="td-hotspot">' + tdScene(d.scene) + d.markers.map(function (m, i) {
        return '<button type="button" class="td-marker' + (td.hot === i ? ' td-on' : '') +
          (td.checked !== null && d.correct === i ? ' td-right' : '') +
          '" style="left:' + m[0] + '%;top:' + m[1] + '%" data-action="td-hot" data-index="' + i +
          '" aria-label="Marker ' + (i + 1) +
          (td.checked !== null && d.names ? ': ' + d.names[i] : '') +
          '" aria-pressed="' + (td.hot === i) + '"' +
          (td.checked !== null ? ' disabled' : '') + '>' + (i + 1) + '</button>';
      }).join('') + '</div><p class="small muted">Unlabelled on purpose, like the real hot spot. The explanation names every marker after you check.</p>';
      /* After Check only, a numbered key pairs each marker number with
         its name (Round 6, T4 part 1), so the review names what the
         numbers were without anything leaking before the answer. The
         names carry tappable definitions like everywhere else. */
      if (td.checked !== null && d.names) {
        html += '<ol class="td-key">' + d.markers.map(function (m, i) {
          return '<li>' + terms(d.names[i]) +
            (i === d.correct ? ' · <span class="td-key-flag">Correct</span>' : '') +
            (i !== d.correct && td.hot === i ? ' · <span class="td-key-flag">Your pick</span>' : '') +
            '</li>';
        }).join('') + '</ol>';
      }
    }
    if (td.checked === null) {
      html += '<button type="button" class="btn btn-primary btn-wide" data-action="td-check">Check answer</button>';
    } else {
      html += '<p class="notice" aria-live="polite"><strong>' + (td.checked ? 'Correct.' : 'Not quite.') +
        '</strong> ' + terms(d.why) + '</p>' +
        '<button type="button" class="btn btn-primary btn-wide" data-action="td-next">' +
        (td.i + 1 >= drills.length ? 'See results' : 'Next drill') + '</button>';
    }
    return html + '</article>';
  }
  function tdResetItem() { td.sel = []; td.order = []; td.hot = -1; td.draft = ''; td.checked = null; }

  function render() {
    applyTheme();
    app.innerHTML = screen === 'shop' ? renderShop()
      : screen === 'profile' ? renderProfile()
      : screen === 'cards' && DATA.flashcards.length ? renderCards()
      : screen === 'reference' ? renderReference()
      : screen === 'types' ? renderTypes()
      : screen === 'exam' ? renderExam()
      : screen === 'quiz' && quiz ? renderQuiz()
      : screen === 'results' ? renderResults() : renderHome();
    renderHeader();
    ensureTimer();
    wireCards();
    var rm = document.getElementById('reduced-motion');
    if (rm) rm.addEventListener('change', function () {
      save.reducedMotion = rm.checked; persist(); applyTheme();
      toast(rm.checked ? 'Motion reduced.' : 'Motion back on.');
    });
  }
  /* Tab switches never lose a place (Dec 14, 2026). The round, the
     question-type drills, the flashcards and the shop section already
     live in quiz / td / fc / shopSlot (and the calculator in
     exam-tools.js) and render() rebuilds them from that state, so
     navigation must only pick the right screen and put the scroll
     back: Practice ('home') returns to the exact question, drill,
     exam or results screen it was left on, and only Leave round,
     finishing, an explicit All rounds, or starting a new round ends
     it. A section clock is an absolute deadline, so leaving the quiz
     banks the time left and returning re-arms that same remainder:
     the clock never resets, burns, or expires on another tab. It
     still runs normally while the quiz is on screen. */
  var scrollByScreen = {}, practiceScreen = 'home';
  function go(next, force) {
    captureFaceScroll();
    scrollByScreen[screen] = root.scrollY || 0;
    if (['home','quiz','results','exam','types'].indexOf(screen) >= 0) practiceScreen = screen;
    if (force) practiceScreen = next;
    if (!force && next === 'home' && practiceScreen !== 'home' &&
        (practiceScreen !== 'quiz' || quiz)) next = practiceScreen;
    if (quiz && quiz.plan.length && !quiz.finished) {
      if (screen === 'quiz' && next !== 'quiz' && quiz.pausedMs == null)
        quiz.pausedMs = Math.max(0, quiz.deadline - Date.now());
      else if (next === 'quiz' && quiz.pausedMs != null) {
        quiz.deadline = Date.now() + quiz.pausedMs;
        quiz.pausedMs = null;
      }
    }
    screen = next; render();
    root.scrollTo(0, scrollByScreen[screen] || 0);
    var appEl = document.getElementById('app');
    if (appEl && !reducedMotion()) {
      appEl.classList.remove('r10-screen-in'); void appEl.offsetWidth;
      appEl.classList.add('r10-screen-in');
    }
  }

  var lastTermFocus = null;
  function openTerm(key, trigger) {
    var g = TERM_INDEX[key];
    if (!g) return;
    lastTermFocus = trigger || null;
    document.getElementById('term-title').textContent = g.term;
    var full = document.getElementById('term-full');
    full.textContent = g.full || ''; full.hidden = !g.full;
    document.getElementById('term-def').textContent = g.def;
    document.getElementById('term-example').textContent = g.example || '';
    document.getElementById('term-example-wrap').hidden = !g.example;
    var termPanelEl = document.getElementById('term-panel');
    termPanelEl.classList.remove('r10-def-in'); void termPanelEl.offsetWidth;
    fx(termPanelEl, 'r10-def-in');
    document.getElementById('term-panel').hidden = false;
    document.getElementById('term-scrim').hidden = false;
    document.getElementById('term-close').focus();
  }
  function closeTerm() {
    document.getElementById('term-panel').hidden = true;
    document.getElementById('term-scrim').hidden = true;
    if (lastTermFocus && document.contains(lastTermFocus)) lastTermFocus.focus({ preventScroll: true });
    lastTermFocus = null;
  }
  function fcMark(mark) {
    captureFaceScroll();
    var deck = fcDeck();
    if (!deck.length) return;
    var card = deck[fc.index];
    var result = markCard(save, card.id, mark);
    persist();
    var after = fcDeck();
    /* If the card left the deck (Still learning only, marked known),
       this index already points at the next card. Otherwise advance,
       stopping at the end rather than wrapping silently. */
    if (after.length && after[fc.index] && after[fc.index].id === card.id && fc.index < after.length - 1)
      fc.index++;
    fc.flipped = false;
    render();
    if (result.xp) toast('Know it. +' + result.xp + ' experience points, first time for this card.');
  }

  document.addEventListener('click', function (e) {
    unlockSound(); /* a click is the user gesture Web Audio needs */
    if (e.target.id === 'term-scrim') { closeTerm(); return; }
    var el = e.target.closest('[data-action]');
    if (!el) {
      /* Panel taps: a choice answers, a flashcard flips. Definition
         buttons carry data-action, so they never reach this branch and
         can never answer or flip by accident. */
      var panel = e.target.closest('[data-choice]');
      if (panel && screen === 'quiz') { answerChoice(Number(panel.dataset.choice)); return; }
      var card = e.target.closest('#flashcard');
      if (card && screen === 'cards') {
        if (card.dataset.swiped) { delete card.dataset.swiped; return; }
        fc.flipped = !fc.flipped; render();
        if (fc.flipped) fx(document.querySelector('.flashcard .quiz-visual'), 'r10-reveal');
        var again = document.getElementById('flashcard');
        if (again) again.focus({ preventScroll: true });
      }
      return;
    }
    if (el.disabled) return;
    var action = el.dataset.action, id = el.dataset.id, result;
    if (action === 'sound-toggle') {
      soundOn = !soundOn;
      try { localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off'); } catch (err) { /* private mode */ }
      if (soundOn) unlockSound();
      renderHeader(); /* header only: screen, scroll and any clock stay exactly as they were */
    }
    else if (action === 'nav') go(el.dataset.screen, el.dataset.force === '1');
    else if (action === 'exam') { currentExam = el.dataset.exam; go('exam'); }
    else if (action === 'exam-filter') { examFilter = el.dataset.exam; render(); }
    else if (action === 'fc-exam') { fc.exam = el.dataset.exam; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'start') startQuiz(el.dataset.mode, el.dataset.category,
      { exam: el.dataset.exam, sectionId: el.dataset.section, subId: el.dataset.sub,
        topic: el.dataset.topic, timed: el.dataset.timed === '1', examFilter: el.dataset.examfilter });
    else if (action === 'again' && lastRound && lastRound.again) startQuiz(lastRound.again.mode, lastRound.again.categoryId, lastRound.again.opts);
    else if (action === 'quit') { stopTimer(); var back = quiz && quiz.examId; quiz = null; if (back) { currentExam = back; go('exam'); } else go('home'); }
    else if (action === 'answer') answerChoice(Number(el.dataset.index));
    else if (action === 'next') nextQuestion();
    else if (action === 'toggle-formulas') {
      save.showFormulas = !save.showFormulas; persist(); render();
      var formulaToggle = document.querySelector('[data-action="toggle-formulas"]');
      if (formulaToggle) formulaToggle.focus({ preventScroll: true });
    }
    else if (action === 'term') openTerm(el.dataset.term, el);
    else if (action === 'close-term') closeTerm();
    else if (action === 'level-filter') { levelFilter = el.dataset.level; render(); }
    else if (action === 'fc-level') { fc.level = el.dataset.level; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-learning') { fc.onlyLearning = !fc.onlyLearning; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-shuffle') {
      fc.shuffled = true;
      fc.order = shuffle(DATA.flashcards.map(function (c) { return c.id; }));
      fc.index = 0; fc.flipped = false; render();
    }
    else if (action === 'fc-unshuffle') { fc.shuffled = false; fc.order = null; fc.index = 0; fc.flipped = false; render(); }
    else if (action === 'fc-prev') fcMove(-1);
    else if (action === 'fc-next') fcMove(1);
    else if (action === 'fc-mark') fcMark(el.dataset.mark);
    else if (action === 'fc-reset') {
      if (!root.confirm('Reset every flashcard marking? Quiz progress, coins, and levels stay. Cards already rewarded will not pay experience points again.')) return;
      save.cardMarks = {}; fc.index = 0; fc.flipped = false; persist(); render();
      toast('Flashcard markings reset.');
    }
    else if (action === 'slot') { shopSlot = el.dataset.slot; render(); }
    else if (action === 'appearance') {
      if (!setAppearance(save, el.dataset.key, id).ok) return;
      persist(); render();
      fx(document.querySelector('.appearance-preview'), 'r10-preview-in');
      var again = document.querySelector('[data-action="appearance"][data-key="' + el.dataset.key +
                                         '"][data-id="' + id + '"]');
      if (again) again.focus({ preventScroll: true });
    }
    else if (action === 'reset-appearance') {
      save.appearance = Object.assign({}, DEFAULT_APPEARANCE);
      persist(); render(); toast('Back to the original student.');
    }
    else if (action === 'power') {
      if (id === 'hint' || id === 'fifty-fifty') {
        var entry = current();
        result = useElimination(save, id, entry.order.length, correctDisplay(entry),
                                quiz.removed.concat(quiz.crossed));
        if (result.ok) { quiz.removed = quiz.removed.concat(result.removed); quiz.eliminationUsed = true; }
        else toast('That helper cannot be used here.');
      } else {
        result = activatePowerUp(save, id);
        if (!result.ok)
          toast(result.reason === 'multiplier'
            ? 'One experience point multiplier at a time. Finish the one already ready first.'
            : 'That power-up is not available right now.');
        else toast(POWER_UP_BY_ID[id].name + ' is ready.');
      }
      persist(); render(); if (result && result.ok) playSound('power');
    }
    else if (action === 'buy') {
      result = buyItem(save, id);
      toast(result.ok ? result.item.name + ' bought and worn.' : 'Not enough coins yet.');
      persist(); render(); if (result && result.ok) playSound('purchase');
      if (result && result.ok) { fx(document.querySelector('.shop-art'), 'r10-preview-in');
        fx(document.querySelector('.appearance-preview'), 'r10-preview-in'); }
    }
    else if (action === 'equip') { toggleEquip(save, id); persist(); render();
      fx(document.querySelector('.shop-art'), 'r10-preview-in');
      fx(document.querySelector('.appearance-preview'), 'r10-preview-in'); }
    else if (action === 'buy-power') {
      result = buyPowerUp(save, id);
      toast(result.ok ? result.item.name + ' added. You have ' + result.count + '.' : 'Not enough coins yet.');
      persist(); render(); if (result && result.ok) playSound('purchase');
    }
    else if (action === 'exchange') {
      result = exchangeXP(save, el.dataset.amount === 'all' ? 'all' : Number(el.dataset.amount));
      toast(result.ok ? 'Exchanged ' + result.xp + ' experience points for ' + result.coins + ' coins.'
                      : 'Not enough spendable experience points for that exchange.');
      persist(); render(); if (result && result.ok) playSound('purchase');
    }
    else if (action === 'copy-backup') {
      var box = document.getElementById('backup-out');
      box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).then(
        function () { toast('Backup code copied.'); }, function () { toast('Code selected. Copy it now.'); });
      else toast('Code selected. Copy it now.');
    }
    else if (action === 'import-backup') {
      var restored = decodeBackup(document.getElementById('backup-in').value);
      if (!restored) { toast('That is not a backup code from this quiz. Nothing changed.'); return; }
      save = restored; quiz = null; persist(); go('profile'); toast('Backup restored.');
    }
    else if (action === 'td-toggle') {
      var ti = Number(el.dataset.index), at = td.sel.indexOf(ti);
      if (at >= 0) td.sel.splice(at, 1); else td.sel.push(ti);
      render();
    }
    else if (action === 'td-order') { td.order.push(Number(el.dataset.index)); render(); }
    else if (action === 'td-clear') { td.order = []; render(); }
    else if (action === 'td-hot') { td.hot = Number(el.dataset.index); render(); }
    else if (action === 'td-check') {
      var d = (root.TEAS_TYPE_DRILLS || [])[td.i];
      if (!d) return;
      if (d.type === 'multi') td.checked = td.sel.length === d.correct.length &&
        d.correct.every(function (i) { return td.sel.indexOf(i) >= 0; });
      else if (d.type === 'numeric') {
        var v = document.getElementById('td-value');
        var num = v ? Number(String(v.value).replace(/,/g, '').trim()) : NaN;
        if (!v || String(v.value).trim() === '' || !isFinite(num)) { toast('Type a number first.'); return; }
        td.checked = Math.abs(num - d.answer) < 0.001;
      }
      else if (d.type === 'ordered') {
        if (td.order.length !== d.correct.length) { toast('Tap every item into the order first.'); return; }
        td.checked = d.correct.every(function (x, i) { return td.order[i] === x; });
      }
      else { if (td.hot < 0) { toast('Click a marker first.'); return; } td.checked = td.hot === d.correct; }
      if (td.checked) td.score++;
      render();
      fx(document.querySelector('article.card'), td.checked ? 'r10-fx-good' : 'r10-fx-bad');
      playSound(td.checked ? 'correct' : 'wrong');
    }
    else if (action === 'td-next') {
      td.i++; tdResetItem();
      if (td.i >= (root.TEAS_TYPE_DRILLS || []).length) td.done = true;
      render(); if (!td.done) fx(document.querySelector('article.card'), 'r10-question-in');
      if (td.done) playSound('finish');
    }
    else if (action === 'td-restart') { td = { i: 0, sel: [], order: [], hot: -1, draft: '', checked: null, score: 0, done: false }; render(); }
    else if (action === 'reset') {
      if (!root.confirm('Erase all progress for this quiz on this device? A backup code can restore it later.')) return;
      save = defaultSave(); quiz = null; lastRound = null; persist(); go('home');
    }
  });
  /* Slider drags redraw only the two student previews and the value, with
     no full render, so the drag (and keyboard focus) is never broken.
     Every step saves, so a closed tab mid-drag keeps the student shown. */
  document.addEventListener('input', function (e) {
    /* The typed numeric drill answer is draft state, kept on td as it
       is typed, so a re-render (Check) or a tab detour restores it
       exactly instead of rebuilding an empty field (Round 6, T1). */
    if (e.target && e.target.id === 'td-value') { td.draft = e.target.value; return; }
    var key = e.target && e.target.dataset && e.target.dataset.appearanceSlider;
    if (!key || !setAppearance(save, key, Number(e.target.value)).ok) return;
    persist();
    var value = document.getElementById('appearance-' + key + '-value');
    if (value) value.textContent = appearanceSliderLabel(key, save.appearance[key]);
    var preview = document.getElementById('appearance-preview');
    if (preview) preview.innerHTML =
      characterSVG(save.equipped, { uid: 'character', appearance: save.appearance });
    var shopArt = document.querySelector('.shop-art');
    if (shopArt) shopArt.innerHTML =
      characterSVG(save.equipped, { uid: 'shop', appearance: save.appearance });
  });
  /* Disclosure state is place, too (Round 6, N3 family): an expanded
     worked solution or other-choices panel on the quiz screen is
     remembered per question, so a re-render or a tab detour reopens it
     exactly as it was left. The toggle event does not bubble, so this
     listens in the capture phase. */
  document.addEventListener('toggle', function (e) {
    var t = e.target;
    if (!t || !t.classList || screen !== 'quiz' || !quiz || !quiz.answered) return;
    var entry = current();
    if (!entry) return;
    if (t.classList.contains('worked-details')) quiz.openDetails[entry.item.id + ':worked'] = t.open;
    else if (t.classList.contains('others')) quiz.openDetails[entry.item.id + ':others'] = t.open;
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeTerm(); return; }
    /* While a definition panel is open, card shortcuts stay out of the
       way entirely (Round 6, N5 twin): arrows must not move the card
       behind the panel and strand focus on the hidden close button. */
    var termPanel = document.getElementById('term-panel');
    if (termPanel && !termPanel.hidden) return;
    if (screen !== 'cards') return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'INPUT') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); fcMove(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); fcMove(-1); }
    else if ((e.key === ' ' || e.key === 'Enter') && e.target.id === 'flashcard') {
      e.preventDefault(); fc.flipped = !fc.flipped; render();
      if (fc.flipped) fx(document.querySelector('.flashcard .quiz-visual'), 'r10-reveal');
      var card = document.getElementById('flashcard');
      if (card) card.focus({ preventScroll: true });
    }
    else if ((e.key === 'k' || e.key === 'K') && tag !== 'BUTTON') fcMark('known');
    else if ((e.key === 'l' || e.key === 'L') && tag !== 'BUTTON') fcMark('learning');
  });

  render();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(function () { /* offline copy is a bonus */ });
})(typeof window !== 'undefined' ? window : globalThis);
