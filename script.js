var YEAR_NAMES = ["", "元", "二", "三", "四", "五"];
var ABILITY_KEYS = ["military", "politics", "economy", "livelihood", "reform"];
var MAX_ABILITY_DISTANCE = Math.sqrt(5) * 100;
var SCORE_WEIGHTS = {
  military: 0.2,
  politics: 0.25,
  economy: 0.2,
  livelihood: 0.2,
  reform: 0.15
};

var HISTORICAL_EMPERORS = emperors.map(function (emperor) {
  return {
    name: emperor.name,
    abilities: {
      military: emperor.military,
      politics: emperor.politics,
      economy: emperor.economy,
      livelihood: emperor.people,
      reform: emperor.reform
    }
  };
});

var DEFAULT_ABILITIES = {
  military: 50,
  politics: 50,
  economy: 50,
  livelihood: 50,
  reform: 50
};

var state = {
  treasury: 5000,
  morale: 80,
  military: 75,
  abilities: {},
  year: 1,
  eventIndex: 0,
  eventQueue: []
};

function cloneAbilities(source) {
  return {
    military: source.military,
    politics: source.politics,
    economy: source.economy,
    livelihood: source.livelihood,
    reform: source.reform
  };
}

function shuffleArray(arr) {
  var copy = arr.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function getYearLabel(year) {
  return "登基" + YEAR_NAMES[year] + "年";
}

function getRating(morale) {
  if (morale >= 90) return "千古明君";
  if (morale >= 70) return "一代明君";
  if (morale >= 50) return "守成之君";
  return "昏君";
}

function calcComprehensiveScore(abilities) {
  var score =
    abilities.military * SCORE_WEIGHTS.military +
    abilities.politics * SCORE_WEIGHTS.politics +
    abilities.economy * SCORE_WEIGHTS.economy +
    abilities.livelihood * SCORE_WEIGHTS.livelihood +
    abilities.reform * SCORE_WEIGHTS.reform;
  return Math.round(score);
}

function applyEffects(effects) {
  if (effects.treasury) state.treasury += effects.treasury;
  if (effects.morale) state.morale += effects.morale;
  if (effects.military) state.military += effects.military;

  if (effects.abilities) {
    ABILITY_KEYS.forEach(function (key) {
      if (effects.abilities[key]) {
        state.abilities[key] += effects.abilities[key];
      }
    });
  }
}

function calcSimilarity(playerAbilities, emperorAbilities) {
  var sumSq = 0;
  ABILITY_KEYS.forEach(function (key) {
    var diff = playerAbilities[key] - emperorAbilities[key];
    sumSq += diff * diff;
  });
  var distance = Math.sqrt(sumSq);
  var similarity = (1 - distance / MAX_ABILITY_DISTANCE) * 100;
  return Math.max(0, Math.round(similarity));
}

function findClosestEmperor(playerAbilities) {
  var bestEmperor = HISTORICAL_EMPERORS[0];
  var bestSimilarity = calcSimilarity(playerAbilities, bestEmperor.abilities);

  for (var i = 1; i < HISTORICAL_EMPERORS.length; i++) {
    var emperor = HISTORICAL_EMPERORS[i];
    var similarity = calcSimilarity(playerAbilities, emperor.abilities);
    if (similarity > bestSimilarity) {
      bestSimilarity = similarity;
      bestEmperor = emperor;
    }
  }

  return { emperor: bestEmperor, similarity: bestSimilarity };
}

function buildRanking(playerAbilities) {
  var entries = HISTORICAL_EMPERORS.map(function (emperor) {
    return {
      name: emperor.name,
      score: calcComprehensiveScore(emperor.abilities),
      isPlayer: false
    };
  });

  entries.push({
    name: "你",
    score: calcComprehensiveScore(playerAbilities),
    isPlayer: true
  });

  entries.sort(function (a, b) {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    if (a.isPlayer) return 1;
    if (b.isPlayer) return -1;
    return 0;
  });

  entries.forEach(function (entry, index) {
    entry.rank = index + 1;
  });

  return entries;
}

function getRankingWindow(entries, playerRank) {
  var total = entries.length;
  var start = Math.max(1, playerRank - 2);
  var end = Math.min(total, playerRank + 2);

  if (end - start < 4) {
    if (start === 1) {
      end = Math.min(total, 5);
    } else if (end === total) {
      start = Math.max(1, total - 4);
    }
  }

  return entries.filter(function (entry) {
    return entry.rank >= start && entry.rank <= end;
  });
}

function renderRankingList(entries, playerRank) {
  var listEl = document.getElementById("rank-list");
  listEl.innerHTML = "";
  var windowEntries = getRankingWindow(entries, playerRank);

  windowEntries.forEach(function (entry) {
    var row = document.createElement("div");
    row.className = "rank-item" + (entry.isPlayer ? " player" : "");
    row.textContent = "第" + entry.rank + "名 " + entry.name + " " + entry.score;
    listEl.appendChild(row);
  });
}

function renderStats() {
  document.getElementById("treasury").textContent = state.treasury + "万两";
  document.getElementById("morale").textContent = state.morale;
  document.getElementById("military").textContent = state.military;
  document.getElementById("year-label").textContent = getYearLabel(state.year);

  document.getElementById("ab-military").textContent = state.abilities.military;
  document.getElementById("ab-politics").textContent = state.abilities.politics;
  document.getElementById("ab-economy").textContent = state.abilities.economy;
  document.getElementById("ab-livelihood").textContent = state.abilities.livelihood;
  document.getElementById("ab-reform").textContent = state.abilities.reform;
}

function renderEvent() {
  var event = state.eventQueue[state.eventIndex];
  document.getElementById("event-title").textContent = event.reportTitle;
  document.getElementById("event-text").textContent = event.description;

  var choicesEl = document.getElementById("choices");
  choicesEl.innerHTML = "";

  event.options.forEach(function (choice, index) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = choice.label;
    btn.addEventListener("click", function () {
      onChoice(index);
    });
    choicesEl.appendChild(btn);
  });
}

function onChoice(choiceIndex) {
  var event = state.eventQueue[state.eventIndex];
  applyEffects(event.options[choiceIndex].effects);
  state.eventIndex += 1;

  if (state.eventIndex >= state.eventQueue.length) {
    showEndScreen();
    return;
  }

  state.year += 1;
  renderStats();
  renderEvent();
}

function showEndScreen() {
  var match = findClosestEmperor(state.abilities);
  var ranking = buildRanking(state.abilities);
  var playerEntry = ranking.filter(function (entry) {
    return entry.isPlayer;
  })[0];
  var playerScore = playerEntry.score;
  var playerRank = playerEntry.rank;

  document.getElementById("court-screen").classList.add("hidden");
  document.getElementById("end-screen").classList.remove("hidden");
  document.getElementById("final-rating").textContent = getRating(state.morale);
  document.getElementById("match-emperor").textContent = match.emperor.name;
  document.getElementById("match-similarity").textContent = match.similarity + "%";
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("player-rank").textContent = playerRank;
  renderRankingList(ranking, playerRank);

  document.getElementById("end-treasury").textContent = state.treasury + "万两";
  document.getElementById("end-morale").textContent = state.morale;
  document.getElementById("end-military").textContent = state.military;

  document.getElementById("end-ab-military").textContent = state.abilities.military;
  document.getElementById("end-ab-politics").textContent = state.abilities.politics;
  document.getElementById("end-ab-economy").textContent = state.abilities.economy;
  document.getElementById("end-ab-livelihood").textContent = state.abilities.livelihood;
  document.getElementById("end-ab-reform").textContent = state.abilities.reform;
}

function startGame() {
  state = {
    treasury: 5000,
    morale: 80,
    military: 75,
    abilities: cloneAbilities(DEFAULT_ABILITIES),
    year: 1,
    eventIndex: 0,
    eventQueue: shuffleArray(events)
  };

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("end-screen").classList.add("hidden");
  document.getElementById("court-screen").classList.remove("hidden");

  renderStats();
  renderEvent();
}

function resetToStart() {
  document.getElementById("end-screen").classList.add("hidden");
  document.getElementById("court-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}

document.getElementById("btn-ascend").addEventListener("click", function () {
  alert("陛下万岁万岁万万岁！");
  startGame();
});

document.getElementById("btn-restart").addEventListener("click", resetToStart);
