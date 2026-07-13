// Simulation Configuration & Episodes
const STARTING_BALANCE = 10000;

const EPISODES = [
  {
    badge: "EPISODE 1: THE AI GOLDRUSH",
    title: "The Generative Spark",
    description: "A sudden breakthrough in artificial intelligence triggers a massive wave of venture investment. Model capabilities double overnight. However, legacy tech giants face sudden antitrust audits from the Department of Justice.",
    headline: "Venture Capital Hits Record Highs; Blue Chips Checked by Regulators",
    eventDesc: "Startups in the AI sector are skyrocketing. Blue-chip stock growth is dampened by regulators. Cryptocurrencies experience moderate hype, and diversified mutual funds show steady single-digit gains.",
    // Asset multipliers: gain or loss decimal
    yields: {
      stocks: -0.05,    // -5% (due to regulatory pressure)
      crypto: 0.15,     // +15%
      funds: 0.04,      // +4%
      startups: 0.95    // +95% (massive boom)
    },
    debriefs: {
      success: "Incredible allocation! Feeding seed capital directly to Startups during the AI boom yielded astronomical returns.",
      warning: "You stayed conservative. While Mutual Funds kept you safe, your minimal exposure to Startups left substantial wealth on the table.",
      neutral: "Your balanced strategy mitigated the Blue-Chip stock dip, but heavier weight in Startups would have yielded a fortune."
    }
  },
  {
    badge: "EPISODE 2: THE INFLATION SHOCKWAVE",
    title: "Central Banks Strike Back",
    description: "Global energy supply strains trigger a sharp, sudden spike in inflation. In response, central banks globally hike interest rates by 1.5% in a surprise emergency meeting. Liquid venture capital dries up overnight.",
    headline: "Markets Bleed as Interest Rates Jump; Startups Feel the Freeze",
    eventDesc: "Venture capital runs dry, crushing startup valuations. High interest rates trigger a sell-off in speculative tech and crypto. Stable mutual funds take a hit but buffer the worst of the shockwave.",
    yields: {
      stocks: -0.18,    // -18%
      crypto: -0.45,    // -45%
      funds: -0.08,      // -8%
      startups: -0.55   // -55% (crash)
    },
    debriefs: {
      success: "Superb risk management! Placing your capital in Mutual Funds instead of spec-heavy Startups or Crypto saved your portfolio from absolute ruin.",
      warning: "A brutal round. Holding heavy positions in Crypto and Startups during an interest rate shock is a classic recipe for capital destruction.",
      neutral: "A difficult environment for any investor. Your moderate diversification cushioned the blow, but it was still a red round."
    }
  },
  {
    badge: "EPISODE 3: THE DECENTRALIZED DAWN",
    title: "The Legacy System Crackdown",
    description: "A prominent blue-chip software conglomerate collapses under a multi-billion dollar accounting fraud scandal. The traditional stock market goes into a panic, causing investors to seek refuge in decentralized digital assets.",
    headline: "Systemic Audit Panic Sparks Crypto Flight",
    eventDesc: "Corporate trust falls to a record low. Stocks and mutual funds tank. However, capital floods into major cryptocurrencies as an alternative store of value. Startup funding remains sluggish.",
    yields: {
      stocks: -0.35,    // -35%
      crypto: 0.80,     // +80%
      funds: -0.12,     // -12%
      startups: -0.10    // -10%
    },
    debriefs: {
      success: "Spectacular play! You anticipated the systemic flight to safety and rode the massive Crypto rally to massive gains.",
      warning: "Traditional markets failed you. Sticking purely to Blue-Chip Stocks and Mutual Funds during an audit scandal cost you a third of your value.",
      neutral: "A volatile finish. Your returns were flat as the gains in Crypto were cancelled out by your exposure to traditional stocks."
    }
  }
];

// App State
let state = {
  currentBalance: STARTING_BALANCE,
  currentEpisode: 0,
  allocations: {
    stocks: 0,
    crypto: 0,
    funds: 0,
    startups: 0
  },
  history: [] // Array of { episode: 0, prevBalance: X, newBalance: Y, yields: {}, prevAllocations: {} }
};

// DOM Elements
const screenIntro = document.getElementById('screen-intro');
const screenLoading = document.getElementById('screen-loading');
const screenScenario = document.getElementById('screen-scenario');
const screenResults = document.getElementById('screen-results');
const screenFinal = document.getElementById('screen-final');

const howToUseBtn = document.getElementById('how-to-use-btn');
const howToUseModal = document.getElementById('how-to-use-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseConfirmBtn = document.getElementById('modal-close-confirm-btn');

const allocationForm = document.getElementById('allocation-form');
const introRemainingBalance = document.getElementById('intro-remaining-balance');

const allocInputs = {
  stocks: document.getElementById('alloc-stocks'),
  crypto: document.getElementById('alloc-crypto'),
  funds: document.getElementById('alloc-funds'),
  startups: document.getElementById('alloc-startups')
};

const errorElements = {
  stocks: document.getElementById('error-stocks'),
  crypto: document.getElementById('error-crypto'),
  funds: document.getElementById('error-funds'),
  startups: document.getElementById('error-startups')
};

const formGeneralError = document.getElementById('form-general-error');

// Event listener setup
document.addEventListener('DOMContentLoaded', () => {
  setupModalEvents();
  setupValidationEvents();
  setupGameFlow();
});

// Screen switcher helper
function showScreen(screen) {
  const screens = [screenIntro, screenLoading, screenScenario, screenResults, screenFinal];
  screens.forEach(s => {
    s.classList.remove('active');
  });
  
  // Wait a frame for transition reset
  requestAnimationFrame(() => {
    screen.classList.add('active');
  });
}

// Modal logic
function setupModalEvents() {
  const openModal = () => howToUseModal.classList.add('show');
  const closeModal = () => howToUseModal.classList.remove('show');
  
  howToUseBtn.addEventListener('click', openModal);
  modalCloseBtn.addEventListener('click', closeModal);
  modalCloseConfirmBtn.addEventListener('click', closeModal);

  // Close when clicking outside modal box
  howToUseModal.addEventListener('click', (e) => {
    if (e.target === howToUseModal) {
      closeModal();
    }
  });

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && howToUseModal.classList.contains('show')) {
      closeModal();
    }
  });
}

// Live calculation & form validation
function setupValidationEvents() {
  const inputs = Object.values(allocInputs);
  
  inputs.forEach(input => {
    // Recalculate remaining balance on input
    input.addEventListener('input', () => {
      validateInput(input);
      updateRemainingDisplay();
    });

    input.addEventListener('blur', () => {
      validateInput(input);
      updateRemainingDisplay();
    });
  });

  allocationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Allocate the values
      state.allocations.stocks = parseFloat(allocInputs.stocks.value) || 0;
      state.allocations.crypto = parseFloat(allocInputs.crypto.value) || 0;
      state.allocations.funds = parseFloat(allocInputs.funds.value) || 0;
      state.allocations.startups = parseFloat(allocInputs.startups.value) || 0;

      // Start the loading simulation
      triggerScenarioStage();
    }
  });
}

function validateInput(input) {
  const name = input.name;
  const val = input.value;
  const errorEl = errorElements[name];
  
  if (val === '') {
    errorEl.textContent = '';
    return true;
  }

  const num = parseFloat(val);
  if (isNaN(num)) {
    errorEl.textContent = `Please enter a valid number for ${input.previousElementSibling.firstElementChild.textContent}.`;
    input.classList.add('invalid');
    return false;
  }

  if (num < 0) {
    errorEl.textContent = 'Investment amount cannot be negative.';
    input.classList.add('invalid');
    return false;
  }

  if (num > state.currentBalance) {
    errorEl.textContent = `Investment cannot exceed your current balance of ■${state.currentBalance.toLocaleString()}.`;
    input.classList.add('invalid');
    return false;
  }

  errorEl.textContent = '';
  input.classList.remove('invalid');
  return true;
}

function updateRemainingDisplay() {
  let totalAllocated = 0;
  Object.values(allocInputs).forEach(input => {
    totalAllocated += parseFloat(input.value) || 0;
  });

  const remaining = state.currentBalance - totalAllocated;
  introRemainingBalance.textContent = `■${remaining.toLocaleString()}`;
  
  if (remaining < 0) {
    introRemainingBalance.style.color = 'var(--color-accent-loss)';
  } else if (remaining === 0) {
    introRemainingBalance.style.color = 'var(--color-accent-gain)';
  } else {
    introRemainingBalance.style.color = 'var(--color-text-main)';
  }
}

function validateForm() {
  let isValid = true;
  let totalAllocated = 0;
  formGeneralError.textContent = '';

  // Validate each field individually
  Object.values(allocInputs).forEach(input => {
    if (!validateInput(input)) {
      isValid = false;
    }
    totalAllocated += parseFloat(input.value) || 0;
  });

  if (!isValid) {
    formGeneralError.textContent = 'Please correct the errors in the fields above.';
    return false;
  }

  // Check total sum matches current balance exactly
  if (totalAllocated !== state.currentBalance) {
    formGeneralError.textContent = `Your total allocation must be exactly equal to your balance of ■${state.currentBalance.toLocaleString()}. (Current total allocated: ■${totalAllocated.toLocaleString()})`;
    return false;
  }

  return true;
}

// Game Flow Logic
function setupGameFlow() {
  // Scenario proceed button clicked
  document.getElementById('scenario-proceed-btn').addEventListener('click', () => {
    triggerLoadingTransition(() => {
      calculateAndShowResults();
    });
  });

  // Next round proceed
  document.getElementById('results-next-btn').addEventListener('click', () => {
    state.currentEpisode++;
    if (state.currentEpisode < EPISODES.length) {
      // Set up next allocation screen
      prepareNextAllocationScreen();
    } else {
      showFinalAudit();
    }
  });

  // Restart game
  document.getElementById('final-restart-btn').addEventListener('click', () => {
    resetGame();
  });
}

function triggerScenarioStage() {
  triggerLoadingTransition(() => {
    const episode = EPISODES[state.currentEpisode];
    document.getElementById('scenario-episode-badge').textContent = episode.badge;
    document.getElementById('scenario-title').textContent = episode.title;
    document.getElementById('scenario-text').textContent = episode.description;
    document.getElementById('scenario-event-headline').textContent = episode.headline;
    document.getElementById('scenario-event-desc').textContent = episode.eventDesc;
    
    showScreen(screenScenario);
  });
}

function triggerLoadingTransition(callback) {
  showScreen(screenLoading);
  
  // Custom news ticker variations based on round
  const tickers = [
    "* STOCKS VOLATILE * INFLATION INDEX SURGES * AI STARTUP SECURES BILLION DOLLAR SEED * BTC RISES *",
    "* INTEREST RATE DECISION INMINENT * COMMODITIES RALLY * BOND YIELDS SPIKE * CRYPTO SELL-OFF *",
    "* SYSTEM AUDITS COMMENCE * TRADITIONAL BANKS CAUTIOUS * CRYPTO FLOWS INCREASE * STARTUPS FLATTEN *"
  ];
  document.getElementById('ticker-text').textContent = tickers[state.currentEpisode % tickers.length];

  // Force minimum 1.5s loader transition to show premium visual polish
  setTimeout(() => {
    callback();
  }, 1500);
}

function calculateAndShowResults() {
  const episode = EPISODES[state.currentEpisode];
  const alloc = state.allocations;
  const yields = episode.yields;

  // Compute values
  const prevStocks = alloc.stocks;
  const prevCrypto = alloc.crypto;
  const prevFunds = alloc.funds;
  const prevStartups = alloc.startups;

  const currStocks = Math.round(prevStocks * (1 + yields.stocks));
  const currCrypto = Math.round(prevCrypto * (1 + yields.crypto));
  const currFunds = Math.round(prevFunds * (1 + yields.funds));
  const currStartups = Math.round(prevStartups * (1 + yields.startups));

  const prevTotal = prevStocks + prevCrypto + prevFunds + prevStartups;
  const currTotal = currStocks + currCrypto + currFunds + currStartups;
  const netReturn = currTotal - prevTotal;
  const percentReturn = ((netReturn / prevTotal) * 100).toFixed(1);

  // Update State
  state.currentBalance = currTotal;
  state.history.push({
    episodeIndex: state.currentEpisode,
    prevBalance: prevTotal,
    newBalance: currTotal,
    allocations: { ...alloc },
    yields: { ...yields },
    results: {
      stocks: currStocks,
      crypto: currCrypto,
      funds: currFunds,
      startups: currStartups
    }
  });

  // Populate UI Results Grid
  populateResultCard('res-stocks', prevStocks, currStocks, yields.stocks);
  populateResultCard('res-crypto', prevCrypto, currCrypto, yields.crypto);
  populateResultCard('res-funds', prevFunds, currFunds, yields.funds);
  populateResultCard('res-startups', prevStartups, currStartups, yields.startups);

  // Update total numbers
  document.getElementById('results-round-subtitle').textContent = episode.badge;
  document.getElementById('res-total-prev').textContent = `■${prevTotal.toLocaleString()}`;
  document.getElementById('res-total-curr').textContent = `■${currTotal.toLocaleString()}`;
  
  const netEl = document.getElementById('res-total-net');
  const plusSign = netReturn >= 0 ? '+' : '';
  netEl.textContent = `${plusSign}■${netReturn.toLocaleString()} (${plusSign}${percentReturn}%)`;
  
  if (netReturn >= 0) {
    netEl.className = 'summary-net-val text-gain';
  } else {
    netEl.className = 'summary-net-val text-loss';
  }

  // Educational Feedback selection
  let debriefText = episode.debriefs.neutral;
  if (prevStartups > prevTotal * 0.4 && state.currentEpisode === 0) {
    debriefText = episode.debriefs.success;
  } else if (prevFunds > prevTotal * 0.4 && state.currentEpisode === 1) {
    debriefText = episode.debriefs.success;
  } else if (prevCrypto > prevTotal * 0.4 && state.currentEpisode === 2) {
    debriefText = episode.debriefs.success;
  } else if (state.currentEpisode === 0 && prevStartups === 0) {
    debriefText = episode.debriefs.warning;
  } else if (state.currentEpisode === 1 && (prevStartups > prevTotal * 0.4 || prevCrypto > prevTotal * 0.4)) {
    debriefText = episode.debriefs.warning;
  } else if (state.currentEpisode === 2 && (prevStocks > prevTotal * 0.4 || prevFunds > prevTotal * 0.4)) {
    debriefText = episode.debriefs.warning;
  }

  document.getElementById('res-educational-feedback').textContent = debriefText;

  showScreen(screenResults);
}

function populateResultCard(prefix, prev, curr, yieldVal) {
  document.getElementById(`${prefix}-prev`).textContent = `■${prev.toLocaleString()}`;
  document.getElementById(`${prefix}-curr`).textContent = `■${curr.toLocaleString()}`;
  
  const changeEl = document.getElementById(`${prefix}-change`);
  const pct = (yieldVal * 100).toFixed(0);
  const plusSign = yieldVal >= 0 ? '+' : '';
  
  changeEl.textContent = `${plusSign}${pct}%`;
  
  if (yieldVal > 0) {
    changeEl.className = 'change-tag gain';
  } else if (yieldVal < 0) {
    changeEl.className = 'change-tag loss';
  } else {
    changeEl.className = 'change-tag neutral';
  }
}

function prepareNextAllocationScreen() {
  // Update header screen with new starting total
  document.querySelector('#screen-intro .story-badge').textContent = `EPISODE ${state.currentEpisode + 1}`;
  document.querySelector('#screen-intro .story-title').textContent = `Reallocating ■${state.currentBalance.toLocaleString()}`;
  
  document.querySelector('#screen-intro .story-text').innerHTML = `
    Round ${state.currentEpisode} financial updates have settled. You now control <strong>■${state.currentBalance.toLocaleString()}</strong> in liquid funds. 
    The market is heating up. Re-allocate your capital based on the latest global trends.
  `;

  // Reset inputs to equal split as placeholder, or empty
  Object.values(allocInputs).forEach(input => {
    input.value = '';
    input.classList.remove('invalid');
  });
  
  Object.values(errorElements).forEach(el => {
    el.textContent = '';
  });

  formGeneralError.textContent = '';
  updateRemainingDisplay();
  showScreen(screenIntro);
}

function showFinalAudit() {
  const nw = state.currentBalance;
  document.getElementById('final-net-worth').textContent = `■${nw.toLocaleString()}`;
  
  const titleEl = document.getElementById('final-status-title');
  const descEl = document.getElementById('final-status-desc');
  const nwClass = nw >= STARTING_BALANCE ? 'text-gain' : 'text-loss';
  document.getElementById('final-net-worth').className = nwClass;

  // Grade user performance
  if (nw > 15000) {
    titleEl.textContent = "Verdict: Legendary Venture Capitalist (Elite Tier)";
    descEl.textContent = "Incredible trading! You captured high-velocity opportunities in startups and cryptocurrency while successfully shielding your portfolio from inflation crashes. Wall Street wants your resume.";
  } else if (nw >= 10500) {
    titleEl.textContent = "Verdict: Professional Portfolio Manager (Steady Tier)";
    descEl.textContent = "Great job! You navigated a highly volatile economic period and ended in green. Your cautious, balanced approaches kept you safe from the worst shocks.";
  } else if (nw >= 8000) {
    titleEl.textContent = "Verdict: Retail Index Saver (Conservative Tier)";
    descEl.textContent = "You finished near break-even. While you didn't lose everything, you missed significant sector expansions or suffered from severe rate shock. Focus on balanced positioning.";
  } else {
    titleEl.textContent = "Verdict: Liquidated Trader (Novice Tier)";
    descEl.textContent = "A harsh market lesson. Over-leveraging on highly speculative assets right before major crashes depleted your net worth. Remember, diversification is key to survival.";
  }

  // History List
  const historyList = document.getElementById('final-history-list');
  historyList.innerHTML = '';
  
  state.history.forEach((h, idx) => {
    const ep = EPISODES[h.episodeIndex];
    const change = h.newBalance - h.prevBalance;
    const plusSign = change >= 0 ? '+' : '';
    const pct = ((change / h.prevBalance) * 100).toFixed(1);
    const colorClass = change >= 0 ? 'text-gain' : 'text-loss';

    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-item-left">
        <span class="hist-ep-title">Round ${idx + 1}: ${ep.title}</span>
        <span class="hist-ep-desc">Allocations: Stocks (■${h.allocations.stocks}) | Crypto (■${h.allocations.crypto}) | Funds (■${h.allocations.funds}) | Startups (■${h.allocations.startups})</span>
      </div>
      <div class="hist-ep-net ${colorClass}">${plusSign}■${change.toLocaleString()} (${plusSign}${pct}%)</div>
    `;
    historyList.appendChild(item);
  });

  showScreen(screenFinal);
}

function resetGame() {
  state.currentBalance = STARTING_BALANCE;
  state.currentEpisode = 0;
  state.allocations = { stocks: 0, crypto: 0, funds: 0, startups: 0 };
  state.history = [];

  document.querySelector('#screen-intro .story-badge').textContent = "PROLOGUE: THE OPENING BELL";
  document.querySelector('#screen-intro .story-title').textContent = "Your $10,000 Opportunity";
  document.querySelector('#screen-intro .story-text').innerHTML = `
    You stand in a high-rise office overlooking the financial district. The air is tense. Your analyst hands you a tablet: 
    <strong>"We've cleared ■10,000 in liquid capital. The market is highly reactive. How are we allocating this, chief?"</strong>
  `;

  Object.values(allocInputs).forEach(input => {
    input.value = '';
    input.classList.remove('invalid');
  });
  
  Object.values(errorElements).forEach(el => {
    el.textContent = '';
  });

  formGeneralError.textContent = '';
  updateRemainingDisplay();
  showScreen(screenIntro);
}
