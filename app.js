// Game Parameters
const STARTING_BALANCE = 10000;
const WIN_TARGET = 50000;
const BANKRUPTCY_LIMIT = 1000;
const TOTAL_ROUNDS = 10;
const BLACK_SWAN_CHANCE = 0.15;

// Asset Database (8 assets total)
const ALL_ASSETS = {
  stocks: {
    name: "Blue-Chip Stocks",
    emoji: "📈",
    volatility: "Moderate",
    description: "Shares in large, established conglomerates. Offers stable dividends and consistent growth.",
    example: "Invest 20% to gain stability in rising markets.",
    baseYieldRange: [-0.08, 0.12]
  },
  crypto: {
    name: "Cryptocurrency",
    emoji: "🪙",
    volatility: "High",
    description: "Major digital currencies like Bitcoin and Ethereum. Volatile but highly liquid.",
    example: "Invest 15% to ride decentralization waves.",
    baseYieldRange: [-0.25, 0.35]
  },
  funds: {
    name: "Mutual Funds",
    emoji: "📊",
    volatility: "Low",
    description: "Index funds tracking the S&P 500. Highly diversified, lowest chance of severe collapse.",
    example: "Park 40% to buffer against negative macro events.",
    baseYieldRange: [-0.03, 0.08]
  },
  startups: {
    name: "AI Startups",
    emoji: "🚀",
    volatility: "Very High",
    description: "Seed-stage investments in artificial intelligence and automation. Extremely high failure/success rates.",
    example: "Allocate 10% to capture massive tech multipliers.",
    baseYieldRange: [-0.40, 0.80]
  },
  bonds: {
    name: "High-Yield Bonds",
    emoji: "🧳",
    volatility: "Low",
    description: "Fixed-income debt instruments issued by corporations. Reliable yield during market declines.",
    example: "Allocate 20% for steady returns during interest rate hikes.",
    baseYieldRange: [0.02, 0.07]
  },
  options: {
    name: "Short Options",
    emoji: "🎲",
    volatility: "Extreme",
    description: "Leveraged options contracts. High margin decay. Massive payout or total loss of premium.",
    example: "Allocate 5% to hedge or take aggressive short positions.",
    baseYieldRange: [-0.60, 1.20]
  },
  gold: {
    name: "Gold & Commodities",
    emoji: "👑",
    volatility: "Low",
    description: "Physical assets like gold bullion and oil. Acts as a hedge against inflation and system collapse.",
    example: "Put 15% in Gold if global crisis headlines appear.",
    baseYieldRange: [-0.02, 0.10]
  },
  memes: {
    name: "Meme Coins & NFTs",
    emoji: "🐸",
    volatility: "Extreme",
    description: "Hype-driven community tokens. Can skyrocket based on internet virality or collapse to absolute zero.",
    example: "Put 5% to gamble on social media noise clues.",
    baseYieldRange: [-0.80, 2.00]
  }
};

// Macro Trends
const MACRO_TRENDS = [
  {
    headline: "Federal Reserve hints at interest rate hike to combat inflation",
    impact: { stocks: -0.05, crypto: -0.15, funds: -0.03, startups: -0.20, bonds: 0.03, options: 0.10, gold: 0.05, memes: -0.25 },
    desc: "Higher rates draw capital away from speculative assets into fixed-income bonds and safe stores of value."
  },
  {
    headline: "Global energy supply tensions push oil and grain prices up",
    impact: { stocks: -0.04, crypto: -0.05, funds: -0.02, startups: -0.10, bonds: -0.01, options: 0.15, gold: 0.18, memes: -0.10 },
    desc: "Resource scarcity boosts commodities (Gold/Oil) while dampening tech startup expansion margins."
  },
  {
    headline: "Central banks expand quantitative easing, pumping liquidity into markets",
    impact: { stocks: 0.12, crypto: 0.25, funds: 0.06, startups: 0.30, bonds: 0.01, options: 0.20, gold: 0.08, memes: 0.50 },
    desc: "Capital injection triggers broad asset rallies, particularly boosting high-beta speculative assets."
  },
  {
    headline: "US-China tech manufacturing trade frictions rise as microchip restrictions tighten",
    impact: { stocks: -0.06, crypto: -0.04, funds: -0.03, startups: -0.15, bonds: 0.02, options: 0.07, gold: 0.10, memes: -0.12 },
    desc: "Technology restrictions suppress cross-border high-tech startup valuations and stock flows."
  },
  {
    headline: "Red Sea freight transport costs surge 45% following maritime security alerts",
    impact: { stocks: -0.05, crypto: -0.02, funds: -0.03, startups: -0.08, bonds: 0.01, options: 0.12, gold: 0.15, memes: -0.05 },
    desc: "Supply chain disruptions spark sudden energy inflation, boosting physical commodities and gold hedges."
  }
];

// Direct Intel clues
const INTEL_CLUES = [
  {
    headline: "Semiconductor supply bottlenecks worsen; tech sector production drops",
    asset: "stocks",
    yieldModifier: -0.15,
    desc: "Microchip shortages slow assembly lines, directly hurting large technology stocks."
  },
  {
    headline: "Sovereign nation declares major cryptocurrency legal tender for transactions",
    asset: "crypto",
    yieldModifier: 0.35,
    desc: "Government adoption validates crypto, triggering huge digital asset inflows."
  },
  {
    headline: "Venture capitalists announce record-breaking $20B fund for AI startups",
    asset: "startups",
    yieldModifier: 0.55,
    desc: "Massive liquidity inflows drive valuations of early-stage AI startups up."
  },
  {
    headline: "Major bond index hits highest yield in a decade as institutional buying peaks",
    asset: "bonds",
    yieldModifier: 0.08,
    desc: "High yields attract safety-seeking institutional funds, boosting bond prices."
  },
  {
    headline: "Audit discovers systemic leverage inflation inside options market maker desk",
    asset: "options",
    yieldModifier: -0.40,
    desc: "Liquidity panic triggers option premium cascades and contract write-downs."
  },
  {
    headline: "International gold reserves demand hits record high amid currency concerns",
    asset: "gold",
    yieldModifier: 0.20,
    desc: "Sovereign buying drives physical precious metal demand upward."
  },
  {
    headline: "Social media tech mogul tweets support for trending dog-themed meme token",
    asset: "memes",
    yieldModifier: 1.20,
    desc: "Viral hype triggers immediate retail buying frenzy in meme tokens."
  },
  {
    headline: "Geopolitical trade restrictions ease as tariff scaling targets are met",
    asset: "stocks",
    yieldModifier: 0.18,
    desc: "Reduced tariffs boost large international blue-chip stock margins."
  },
  {
    headline: "Consensus reached on national sovereign debt ceiling limit extensions",
    asset: "bonds",
    yieldModifier: 0.06,
    desc: "Sovereign default fears vanish, restoring trust in low-yield bond markets."
  },
  {
    headline: "Major economy details new electric vehicle battery and grid transition subsidies",
    asset: "startups",
    yieldModifier: 0.35,
    desc: "Tax subsidies immediately boost funding into clean energy technology startups."
  }
];

// Red Herring/Noise Headlines
const NOISE_HEADLINES = [
  { headline: "Celebrity investor purchases multi-million dollar private island in South Pacific" },
  { headline: "Viral video of dancing cats causes brief internet server outages" },
  { headline: "Leading shoe manufacturer announces carbon-neutral sneaker line" },
  { headline: "Premium coffee chain launches space-themed beverage program" },
  { headline: "New fitness app gains traction offering rewards for daily walking steps" }
];

// Black Swan Catastrophic / Boom Events
const BLACK_SWANS = [
  {
    title: "Global Pandemic Lockdown 🦠",
    desc: "A sudden pandemic forces global quarantine. Supply chains freeze. High-risk funding crashes, while safety-hedges rally.",
    yields: { stocks: -0.35, crypto: -0.30, funds: -0.15, startups: -0.50, bonds: 0.04, options: -0.60, gold: 0.35, memes: -0.70 }
  },
  {
    title: "Government Crypto Ban 🚫",
    desc: "A coalition of major economies outlaws digital asset custody and transactions, triggering massive panic sell-offs.",
    yields: { stocks: 0.10, crypto: -0.80, funds: 0.05, startups: 0.08, bonds: 0.02, options: -0.30, gold: 0.25, memes: -0.99 }
  },
  {
    title: "Nuclear Fusion Energy Breakthrough ⚛️",
    desc: "Scientists achieve commercial-grade net energy gain using fusion. Infinite cheap energy is unlocked, driving tech and startups into hyper-drive.",
    yields: { stocks: 0.30, crypto: 0.40, funds: 0.15, startups: 1.50, bonds: -0.05, options: 0.80, gold: -0.25, memes: 0.60 }
  },
  {
    title: "Legacy Bank Accounting Fraud 📉",
    desc: "A top-5 global bank collapses overnight due to systemic accounting fraud, throwing traditional stock indices into a tailspin.",
    yields: { stocks: -0.40, crypto: 0.70, funds: -0.20, startups: -0.25, bonds: -0.10, options: 0.40, gold: 0.40, memes: 0.30 }
  }
];

// Game State variables
let state = {
  currentBalance: STARTING_BALANCE,
  currentRound: 1,
  activeAssets: [],
  currentClues: {},
  allocations: {}, // Key: assetKey, Value: percentage (0-100)
  prevAllocations: {}, // For rebalancing fee
  history: [] // Array of { round, prevBalance, feeCharged, newBalance, yields, allocations, blackSwan }
};

// DOM Elements
const screenIntro = document.getElementById('screen-intro');
const screenNews = document.getElementById('screen-news');
const screenAllocation = document.getElementById('screen-allocation');
const screenLoading = document.getElementById('screen-loading');
const screenResults = document.getElementById('screen-results');
const screenFinal = document.getElementById('screen-final');

const startCampaignBtn = document.getElementById('start-campaign-btn');
const newsProceedBtn = document.getElementById('news-proceed-btn');
const resultsNextBtn = document.getElementById('results-next-btn');
const finalRestartBtn = document.getElementById('final-restart-btn');

const howToUseBtn = document.getElementById('how-to-use-btn');
const howToUseModal = document.getElementById('how-to-use-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseConfirmBtn = document.getElementById('modal-close-confirm-btn');

// Page load initialization
document.addEventListener('DOMContentLoaded', () => {
  setupModalEvents();
  setupButtonFlows();
});

// Modal Logic
function setupModalEvents() {
  const openModal = () => howToUseModal.classList.add('show');
  const closeModal = () => howToUseModal.classList.remove('show');
  
  howToUseBtn.addEventListener('click', openModal);
  modalCloseBtn.addEventListener('click', closeModal);
  modalCloseConfirmBtn.addEventListener('click', closeModal);

  howToUseModal.addEventListener('click', (e) => {
    if (e.target === howToUseModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && howToUseModal.classList.contains('show')) {
      closeModal();
    }
  });
}

// State Screen Switcher
function showScreen(screen) {
  const screens = [screenIntro, screenNews, screenAllocation, screenLoading, screenResults, screenFinal];
  screens.forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  
  screen.style.display = 'flex';
  requestAnimationFrame(() => {
    screen.classList.add('active');
  });
}

// Flow configuration
function setupButtonFlows() {
  startCampaignBtn.addEventListener('click', () => {
    initGame();
    generateAndShowNews();
  });

  newsProceedBtn.addEventListener('click', () => {
    renderAllocationScreen();
  });

  resultsNextBtn.addEventListener('click', () => {
    // Check game over triggers
    if (state.currentBalance >= WIN_TARGET || state.currentBalance < BANKRUPTCY_LIMIT || state.currentRound >= TOTAL_ROUNDS) {
      showFinalAudit();
    } else {
      state.currentRound++;
      generateAndShowNews();
    }
  });

  finalRestartBtn.addEventListener('click', () => {
    initGame();
    generateAndShowNews();
  });
}

// Initialize game
function initGame() {
  state.currentBalance = STARTING_BALANCE;
  state.currentRound = 1;
  state.allocations = {};
  state.prevAllocations = {};
  state.history = [];
}

// Generate round news clues
function generateAndShowNews() {
  document.getElementById('news-episode-badge').textContent = `QUARTER ${state.currentRound} INTEL 📡`;
  
  // Select active assets for this round
  // Blue-Chip Stocks and Mutual Funds are always available to anchor the portfolio.
  const core = ['stocks', 'funds'];
  const pool = ['crypto', 'startups', 'bonds', 'options', 'gold', 'memes'];
  
  // Shuffle pool and select 4 assets
  const shuffledPool = pool.sort(() => 0.5 - Math.random());
  state.activeAssets = [...core, ...shuffledPool.slice(0, 4)];

  // Pick one random macro indicator
  const macroIdx = Math.floor(Math.random() * MACRO_TRENDS.length);
  const macro = MACRO_TRENDS[macroIdx];

  // Pick one direct hint that relates to one of our active assets
  const matchingIntel = INTEL_CLUES.filter(clue => state.activeAssets.includes(clue.asset));
  const hint = matchingIntel[Math.floor(Math.random() * matchingIntel.length)];

  // Pick one distraction noise
  const distract = NOISE_HEADLINES[Math.floor(Math.random() * NOISE_HEADLINES.length)];

  state.currentClues = { macro, hint };

  // Update News feeds in terminal
  document.getElementById('news-headline-macro').textContent = macro.headline;
  document.getElementById('news-headline-hint').textContent = hint.headline;
  document.getElementById('news-headline-distract').textContent = distract.headline;

  showScreen(screenNews);
}

// Render dynamic allocation inputs
function renderAllocationScreen() {
  document.getElementById('allocation-round-title').textContent = `Quarter ${state.currentRound} Allocations`;
  document.getElementById('allocation-balance-value').textContent = `■${Math.round(state.currentBalance).toLocaleString()}`;
  document.getElementById('allocation-general-error').textContent = '';

  const container = document.getElementById('dynamic-inputs-container');
  container.innerHTML = '';

  // Initialize allocations state if not set
  state.activeAssets.forEach(key => {
    if (state.allocations[key] === undefined) {
      state.allocations[key] = 0;
    }
  });

  state.activeAssets.forEach(key => {
    const asset = ALL_ASSETS[key];
    const savedVal = state.allocations[key] || 0;

    const group = document.createElement('div');
    group.className = 'slider-group';
    group.innerHTML = `
      <div class="input-label-row">
        <label for="slide-${key}">${asset.emoji} ${asset.name}</label>
        <div class="info-tooltip-container">
          <span class="info-icon" tabindex="0">i</span>
          <div class="tooltip-box">
            <p class="tooltip-title">${asset.name}</p>
            <p class="tooltip-body">${asset.description}</p>
            <p class="tooltip-example"><strong>Tip:</strong> ${asset.example}</p>
          </div>
        </div>
      </div>
      <div class="slider-row">
        <input type="range" id="slide-${key}" name="${key}" min="0" max="100" value="${savedVal}">
        <span id="display-${key}" class="slider-value-display">${savedVal}%</span>
      </div>
    `;

    container.appendChild(group);

    // Live update listeners
    const slider = group.querySelector('input');
    const display = group.querySelector('.slider-value-display');

    slider.addEventListener('input', () => {
      display.textContent = `${slider.value}%`;
      state.allocations[key] = parseInt(slider.value) || 0;
      updatePoolProgress();
    });
  });

  // Setup form submission handler
  const form = document.getElementById('portfolio-form');
  form.onsubmit = (e) => {
    e.preventDefault();
    if (validateAllocationSum()) {
      triggerLoadingTransition(() => {
        calculateQuarterYields();
      });
    }
  };

  updatePoolProgress();
  showScreen(screenAllocation);
}

function updatePoolProgress() {
  let total = 0;
  state.activeAssets.forEach(key => {
    total += state.allocations[key] || 0;
  });

  const poolText = document.getElementById('allocation-pool-pct');
  const fill = document.getElementById('allocation-pool-progress');

  poolText.textContent = `${total}% / 100%`;
  fill.style.width = `${Math.min(total, 100)}%`;

  if (total > 100) {
    fill.className = 'pool-progress-fill overlimit';
    poolText.style.color = 'var(--color-accent-loss)';
  } else if (total === 100) {
    fill.className = 'pool-progress-fill';
    poolText.style.color = 'var(--color-accent-gain)';
  } else {
    fill.className = 'pool-progress-fill';
    poolText.style.color = 'var(--color-text-main)';
  }
}

function validateAllocationSum() {
  let total = 0;
  state.activeAssets.forEach(key => {
    total += state.allocations[key] || 0;
  });

  const err = document.getElementById('allocation-general-error');
  if (total !== 100) {
    err.textContent = `Allocations must total exactly 100%. (Current total: ${total}%)`;
    return false;
  }

  err.textContent = '';
  return true;
}

// Transition loader
function triggerLoadingTransition(callback) {
  showScreen(screenLoading);
  
  const loadingTickers = [
    "* ORDER TRANSMITTED * SECURITY CLEARANCE SECURED * BROKERAGE FEE ESTIMATION IN PROGRESS... *",
    "* RUNNING RANDOM MONTE CARLO INTEGRATIONS * SYSTEM HEDGES VERIFIED * DECRYPTING STORY DATA... *",
    "* COMMITTING TRANSACTION DATA TO HISTORICAL LEDGER * PREPARING ECONOMIC FEEDBACK PORTAL... *"
  ];
  document.getElementById('ticker-text').textContent = loadingTickers[state.currentRound % loadingTickers.length];

  setTimeout(() => {
    callback();
  }, 1600);
}

// Run math
function calculateQuarterYields() {
  const prevBalance = state.currentBalance;
  
  // Calculate rebalancing fee
  let diffSum = 0;
  const allKeys = new Set([...Object.keys(state.allocations), ...Object.keys(state.prevAllocations)]);
  allKeys.forEach(key => {
    const valNew = state.allocations[key] || 0;
    const valOld = state.prevAllocations[key] || 0;
    diffSum += Math.abs(valNew - valOld);
  });

  const rebalancedPercentage = diffSum / 2;
  const brokerageFee = state.history.length > 0 ? (rebalancedPercentage / 100) * 0.01 * prevBalance : 0;
  
  const investmentCapital = prevBalance - brokerageFee;

  let blackSwan = null;
  if (state.currentRound > 1 && Math.random() < BLACK_SWAN_CHANCE) {
    blackSwan = BLACK_SWANS[Math.floor(Math.random() * BLACK_SWANS.length)];
  }

  const roundYields = {};
  const roundYieldDetails = {}; // Stores base, macro, intel breakdowns
  const newAssetValues = {};

  state.activeAssets.forEach(key => {
    const allocPct = state.allocations[key] || 0;
    const allocatedMoney = (allocPct / 100) * investmentCapital;
    
    let yieldVal = 0;
    let base = 0;
    let macroMod = 0;
    let intelMod = 0;

    if (blackSwan) {
      yieldVal = blackSwan.yields[key] !== undefined ? blackSwan.yields[key] : 0;
    } else {
      const asset = ALL_ASSETS[key];
      const baseMin = asset.baseYieldRange[0];
      const baseMax = asset.baseYieldRange[1];
      base = baseMin + Math.random() * (baseMax - baseMin);

      macroMod = state.currentClues.macro.impact[key] || 0;

      if (state.currentClues.hint.asset === key) {
        intelMod = state.currentClues.hint.yieldModifier;
      }

      yieldVal = base + macroMod + intelMod;
    }

    roundYields[key] = yieldVal;
    roundYieldDetails[key] = { base, macro: macroMod, intel: intelMod, total: yieldVal };
    newAssetValues[key] = Math.round(allocatedMoney * (1 + yieldVal));
  });

  let endBalance = 0;
  state.activeAssets.forEach(key => {
    endBalance += newAssetValues[key];
  });

  state.currentBalance = endBalance;
  state.prevAllocations = { ...state.allocations };

  const historyRecord = {
    round: state.currentRound,
    prevBalance,
    feeCharged: brokerageFee,
    rebalancedPct: rebalancedPercentage,
    newBalance: endBalance,
    yields: roundYields,
    yieldDetails: roundYieldDetails,
    allocations: { ...state.allocations },
    blackSwan
  };
  state.history.push(historyRecord);

  renderResultsScreen(historyRecord, newAssetValues);
}

function renderResultsScreen(record, newAssetValues) {
  const banner = document.getElementById('black-swan-banner');
  if (record.blackSwan) {
    banner.style.display = 'block';
    document.getElementById('black-swan-title').textContent = record.blackSwan.title;
    document.getElementById('black-swan-desc').textContent = record.blackSwan.desc;
  } else {
    banner.style.display = 'none';
  }

  const feeAlert = document.getElementById('rebalance-fee-alert');
  if (record.feeCharged > 0) {
    feeAlert.style.display = 'flex';
    document.getElementById('rebalance-fee-text').textContent = `Charged ■${Math.round(record.feeCharged).toLocaleString()} rebalancing fee (1%) for portfolio restructure adjustments.`;
  } else {
    feeAlert.style.display = 'none';
  }

  // Populate dynamic results grid
  const grid = document.getElementById('results-grid-container');
  grid.innerHTML = '';

  state.activeAssets.forEach(key => {
    const asset = ALL_ASSETS[key];
    const allocPct = record.allocations[key] || 0;
    const investedMoney = Math.round((allocPct / 100) * (record.prevBalance - record.feeCharged));
    const currVal = newAssetValues[key] || 0;
    const yieldVal = record.yields[key] || 0;

    const card = document.createElement('div');
    card.className = 'card result-item-card';
    card.innerHTML = `
      <h3>${asset.emoji} ${asset.name}</h3>
      <div class="result-values">
        <div class="val-group">
          <span class="val-label">Allocation:</span>
          <span class="val-num">${allocPct}%</span>
        </div>
        <div class="val-group">
          <span class="val-label">Invested:</span>
          <span class="val-num">■${investedMoney.toLocaleString()}</span>
        </div>
        <div class="val-group">
          <span class="val-label">New Value:</span>
          <span class="val-num">■${currVal.toLocaleString()}</span>
        </div>
      </div>
      <div class="change-tag">${yieldVal >= 0 ? '+' : ''}${(yieldVal * 100).toFixed(0)}%</div>
    `;

    const badge = card.querySelector('.change-tag');
    if (yieldVal > 0) {
      badge.className = 'change-tag gain';
    } else if (yieldVal < 0) {
      badge.className = 'change-tag loss';
    } else {
      badge.className = 'change-tag neutral';
    }

    grid.appendChild(card);
  });

  // Populate Detailed Audit Report Text Elements
  const feeSummaryEl = document.getElementById('breakdown-fee-summary');
  if (state.history.length <= 1) {
    feeSummaryEl.textContent = `Quarter 1 Initial allocations set. No rebalancing fee was assessed. Capital invested: ■${Math.round(record.prevBalance).toLocaleString()}.`;
  } else {
    feeSummaryEl.textContent = `Rebalanced ${record.rebalancedPct.toFixed(0)}% of previous portfolio holdings. Transaction volume processed: ■${Math.round(record.prevBalance * (record.rebalancedPct / 100)).toLocaleString()}. Brokerage fee charged: ■${Math.round(record.feeCharged).toLocaleString()} (1% rate). Capital deployed: ■${Math.round(record.prevBalance - record.feeCharged).toLocaleString()}.`;
  }

  const yieldsListEl = document.getElementById('breakdown-yields-list');
  yieldsListEl.innerHTML = '';

  state.activeAssets.forEach(key => {
    const asset = ALL_ASSETS[key];
    const details = record.yieldDetails[key];
    const allocPct = record.allocations[key] || 0;
    
    if (allocPct === 0) return; // Skip display for assets that had no money allocated to reduce clutter

    const line = document.createElement('div');
    line.style.display = 'flex';
    line.style.justifyContent = 'space-between';
    line.style.padding = '0.3rem 0';
    line.style.borderBottom = '1px solid rgba(255, 255, 255, 0.03)';
    
    const pctString = (val) => `${val >= 0 ? '+' : ''}${(val * 100).toFixed(1)}%`;

    if (record.blackSwan) {
      line.innerHTML = `
        <span style="font-weight: 500;">${asset.emoji} ${asset.name}</span>
        <span style="color: var(--color-accent-loss);">Black Swan override: ${pctString(record.yields[key])}</span>
      `;
    } else {
      let breakdownText = `Base ${pctString(details.base)} | Macro ${pctString(details.macro)}`;
      if (details.intel !== 0) {
        breakdownText += ` | Geopolitical ${pctString(details.intel)}`;
      }
      
      line.innerHTML = `
        <span><strong style="color: var(--color-text-main);">${asset.emoji} ${asset.name}</strong> (${allocPct}%)</span>
        <span style="color: var(--color-text-muted); font-size: 0.8rem; margin-right: auto; margin-left: 10px;">[${breakdownText}]</span>
        <span style="font-weight: 700; color: ${details.total >= 0 ? 'var(--color-accent-gain)' : 'var(--color-accent-loss)'};">${pctString(details.total)}</span>
      `;
    }
    yieldsListEl.appendChild(line);
  });

  // Update total card values
  document.getElementById('results-round-subtitle').textContent = `Quarter ${record.round} Performance Statistics`;
  document.getElementById('res-total-prev').textContent = `■${Math.round(record.prevBalance).toLocaleString()}`;
  document.getElementById('res-total-curr').textContent = `■${Math.round(record.newBalance).toLocaleString()}`;
  
  const netReturn = record.newBalance - record.prevBalance;
  const pct = ((netReturn / record.prevBalance) * 100).toFixed(1);
  const plusSign = netReturn >= 0 ? '+' : '';
  const netEl = document.getElementById('res-total-net');
  netEl.textContent = `${plusSign}■${Math.round(netReturn).toLocaleString()} (${plusSign}${pct}%)`;

  if (netReturn >= 0) {
    netEl.className = 'summary-net-val text-gain';
  } else {
    netEl.className = 'summary-net-val text-loss';
  }

  // Set advisory debrief text
  let feedback = "";
  if (record.blackSwan) {
    feedback = `A Black Swan emergency (${record.blackSwan.title}) disrupted standard indicators. Safe assets like Mutual Funds or Gold offered shields, while speculative plays suffered heavy drawdowns.`;
  } else {
    const hintAsset = state.currentClues.hint.asset;
    const hintYield = record.yields[hintAsset];
    const hintAlloc = record.allocations[hintAsset] || 0;

    if (hintYield > 0 && hintAlloc >= 30) {
      feedback = `Excellent deduction! You noticed the intel feed hinting at ${ALL_ASSETS[hintAsset].name} and correctly overweighted your allocation, capturing massive alpha yields. 📈`;
    } else if (hintYield < 0 && hintAlloc >= 25) {
      feedback = `Risk alert! The intelligence logs warned of issues in ${ALL_ASSETS[hintAsset].name}, but your high allocation of ${hintAlloc}% dragged down your overall yields. Diversify or scale down next round. ⚠️`;
    } else {
      feedback = `Good diversification. Balancing capital buffer indices allowed you to weather macro trends. Read next quarter's hints carefully to spot outperforming sectors. 📊`;
    }
  }
  document.getElementById('res-educational-feedback').textContent = feedback;

  showScreen(screenResults);
}

// Show game summary page
function showFinalAudit() {
  const finalBal = state.currentBalance;
  document.getElementById('final-net-worth').textContent = `■${Math.round(finalBal).toLocaleString()}`;

  const headerTitle = document.getElementById('final-header-title');
  const headerSub = document.getElementById('final-header-sub');
  const titleEl = document.getElementById('final-status-title');
  const descEl = document.getElementById('final-status-desc');

  const netClass = finalBal >= STARTING_BALANCE ? 'text-gain' : 'text-loss';
  document.getElementById('final-net-worth').className = netClass;

  if (finalBal >= WIN_TARGET) {
    headerTitle.textContent = "🏆 Quest Cleared: Financial Guru";
    headerSub.textContent = "You successfully achieved the ■50,000 wealth threshold!";
    titleEl.textContent = "Verdict: 👑 Sovereign Cyber Whale (Elite Tier)";
    descEl.textContent = `Incredible execution! You successfully achieved a final balance of ■${Math.round(finalBal).toLocaleString()} by masterfully decyphering terminal bulletins, rebalancing at minimal cost, and surviving unpredictable macro storms. Wall Street wants to manage your assets.`;
  } else if (finalBal < BANKRUPTCY_LIMIT) {
    headerTitle.textContent = "💀 Quest Failed: Bankruptcy";
    headerSub.textContent = "Your asset balance dropped below the ■1,000 threshold.";
    titleEl.textContent = "Verdict: 💸 Margin-Called Trader (Liquidated)";
    descEl.textContent = `A brutal market lesson. Over-allocating to speculative assets right before Black Swan events or losing too much wealth to trading fees depleted your reserves. Diversification and risk hedgings are non-negotiable for survival.`;
  } else {
    headerTitle.textContent = "⌛ Campaign Survived";
    headerSub.textContent = "You completed all 10 Quarters of play.";
    
    if (finalBal >= 15000) {
      titleEl.textContent = "Verdict: 🚀 Strategic Portfolio Manager (Growth Tier)";
      descEl.textContent = `Great performance. You navigated all 10 economic seasons to end with a net capital of ■${Math.round(finalBal).toLocaleString()}. Your steady balancing buffers protected you from absolute ruin while capturing clean yields.`;
    } else {
      titleEl.textContent = "Verdict: ⚖️ Index Saver (Inflation-Prone Tier)";
      descEl.textContent = `You survived all 10 rounds, ending with ■${Math.round(finalBal).toLocaleString()}. While you avoided bankruptcies, excessive transaction taxes or overly conservative allocations left significant gains unclaimed. Try focusing on direct clues!`;
    }
  }

  // Populate history log
  const historyList = document.getElementById('final-history-list');
  historyList.innerHTML = '';
  
  state.history.forEach((h, idx) => {
    const change = h.newBalance - h.prevBalance;
    const plusSign = change >= 0 ? '+' : '';
    const pct = ((change / h.prevBalance) * 100).toFixed(1);
    const colorClass = change >= 0 ? 'text-gain' : 'text-loss';

    const item = document.createElement('div');
    item.className = 'history-item';
    item.style.marginBottom = "0.8rem";
    
    let eventName = h.blackSwan ? ` - Black Swan: ${h.blackSwan.title}` : '';
    
    item.innerHTML = `
      <div class="history-item-left">
        <span class="hist-ep-title">Quarter ${idx + 1}${eventName}</span>
        <span class="hist-ep-desc">Ending Balance: ■${Math.round(h.newBalance).toLocaleString()} | Brokerage Tax: ■${Math.round(h.feeCharged).toLocaleString()}</span>
      </div>
      <div class="hist-ep-net ${colorClass}">${plusSign}■${Math.round(change).toLocaleString()} (${plusSign}${pct}%)</div>
    `;
    historyList.appendChild(item);
  });

  showScreen(screenFinal);

  // Draw chart
  setTimeout(() => {
    drawPortfolioChart();
  }, 450);
}

// Canvas trend-line renderer
function drawPortfolioChart() {
  const canvas = document.getElementById('portfolio-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * window.devicePixelRatio;
  canvas.height = rect.height * window.devicePixelRatio;
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

  const width = rect.width;
  const height = rect.height;

  ctx.clearRect(0, 0, width, height);

  const data = [STARTING_BALANCE, ...state.history.map(h => h.newBalance)];
  const labels = ["Start", ...state.history.map((h, i) => `Q${i + 1}`)];
  
  const minVal = Math.min(...data) * 0.9;
  const maxVal = Math.max(...data) * 1.1;
  const valRange = maxVal - minVal;

  const points = data.map((val, idx) => {
    const x = 50 + ((width - 80) / (data.length - 1)) * idx;
    const y = height - 30 - ((val - minVal) / valRange) * (height - 60);
    return { x, y, val, label: labels[idx] };
  });

  // Grid
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#64748b";
  ctx.font = "10px 'Space Grotesk', sans-serif";
  ctx.textAlign = "right";
  
  for (let i = 0; i <= 3; i++) {
    const y = 30 + ((height - 60) / 3) * i;
    ctx.beginPath();
    ctx.moveTo(45, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();
    
    const gridVal = maxVal - (valRange / 3) * i;
    ctx.fillText(`■${Math.round(gridVal).toLocaleString()}`, 40, y + 4);
  }

  // Trend line
  ctx.strokeStyle = "#00ffd0";
  ctx.lineWidth = 3;
  ctx.shadowColor = "rgba(0, 255, 208, 0.4)";
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Gradient area
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(0, 255, 208, 0.15)");
  gradient.addColorStop(1, "rgba(6, 9, 19, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.lineTo(points[points.length - 1].x, height - 30);
  ctx.lineTo(points[0].x, height - 30);
  ctx.closePath();
  ctx.fill();

  // Dots
  points.forEach((p, idx) => {
    ctx.fillStyle = "#8b5cf6";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#64748b";
    ctx.textAlign = "center";
    ctx.fillText(p.label, p.x, height - 10);
  });
}
