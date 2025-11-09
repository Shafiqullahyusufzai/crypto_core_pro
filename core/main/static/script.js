// Mock Data
const mockData = {
    coins: [
        { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 100000.50, change: 2.5, volume: 28500000000, marketCap: 885000000000, color: '#F7931A' },
        { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3210.75, change: 1.8, volume: 15200000000, marketCap: 385000000000, color: '#627EEA' },
        { id: 3, name: 'Tether', symbol: 'USDT', price: 1.00, change: 0.0, volume: 48500000000, marketCap: 83000000000, color: '#26A17B' },
        { id: 4, name: 'Cardano', symbol: 'ADA', price: 0.52, change: -0.5, volume: 850000000, marketCap: 18500000000, color: '#0033AD' },
        { id: 5, name: 'Binance Coin', symbol: 'BNB', price: 380.25, change: 3.2, volume: 1200000000, marketCap: 58000000000, color: '#F3BA2F' },
        { id: 6, name: 'XRP', symbol: 'XRP', price: 0.62, change: -1.2, volume: 1850000000, marketCap: 33500000000, color: '#23292F' },
        { id: 7, name: 'Solana', symbol: 'SOL', price: 102.45, change: 5.7, volume: 2500000000, marketCap: 42000000000, color: '#00FFA3' },
        { id: 8, name: 'Polkadot', symbol: 'DOT', price: 7.25, change: 0.8, volume: 450000000, marketCap: 9200000000, color: '#E6007A' }
    ],
    walletBalances: [
        { asset: 'BTC', balance: 0.275, available: 0.225, locked: 0.05, usdValue: 12458.32 },
        { asset: 'ETH', balance: 3.5, available: 3.2, locked: 0.3, usdValue: 11237.63 },
        { asset: 'USDT', balance: 5000, available: 5000, locked: 0, usdValue: 5000 },
        { asset: 'ADA', balance: 1500, available: 1500, locked: 0, usdValue: 780 }
    ],
    transactions: [
        { id: 1, type: 'buy', asset: 'BTC', amount: 0.05, usdValue: 2250, status: 'completed', date: '2023-10-15 14:30' },
        { id: 2, type: 'sell', asset: 'ETH', amount: 10.5, usdValue: -32500, status: 'completed', date: '2023-10-14 09:15' },
        { id: 3, type: 'deposit', asset: 'USDT', amount: 5000, usdValue: 5000, status: 'completed', date: '2023-10-12 16:45' },
        { id: 4, type: 'withdrawal', asset: 'BTC', amount: -0.01, usdValue: -452, status: 'pending', date: '2023-10-11 11:20' }
    ],
    p2pOffers: [
        { id: 1, user: 'CryptoTrader', rating: 4.9, trades: 1245, payment: 'Azizi', currency: 'BTC', price: 45400, limit: '500-5000 USD', available: 1.25 },
        { id: 2, user: 'BitcoinSeller', rating: 4.8, trades: 892, payment: 'Islami', currency: 'BTC', price: 45350, limit: '100-2000 USD', available: 0.85 },
        { id: 3, user: 'DigitalExchange', rating: 4.95, trades: 2103, payment: 'Pashtani', currency: 'ETH', price: 3220, limit: '50-5000 USD', available: 15.5 },
        { id: 4, user: 'CryptoWorld', rating: 4.7, trades: 567, payment: 'Bank-e-Millie', currency: 'USDT', price: 1.01, limit: '10-10000 USD', available: 5000 }
    ]
};

// App State
const state = {
    currentPage: 'home',
    theme: localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    demoMode: false,
    quoteExpiry: null,
    chartData: null
};

// DOM Elements
const elements = {
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navMenu: document.getElementById('navMenu'),
    demoModeBtn: document.getElementById('demoModeBtn'),
    toastContainer: document.getElementById('toastContainer'),
    pages: document.querySelectorAll('.page'),
    navLinks: document.querySelectorAll('.nav-link'),
    coinsTable: document.getElementById('coinsTable'),
    walletBalances: document.getElementById('walletBalances'),
    offersList: document.querySelector('.offers-list'),
    priceChart: document.getElementById('priceChart')
};

// Initialize App
function initApp() {
    // Set initial theme
    document.documentElement.setAttribute('data-theme', state.theme);
    
    // Initialize pages
    initPages();
    
    // Initialize mock data
    initMockData();
    
    // Initialize event listeners
    initEventListeners();
    
    // Start mock WebSocket
    startMockWebSocket();
    
    // Initialize chart
    initChart();
    
    // Show welcome toast
    showToast('Welcome to Crypto Core!', 'info');
}

// Initialize Pages
function initPages() {
    // Show home page by default
    showPage('home');
    
    // Set active nav link
    setActiveNavLink('home');
}

// Initialize Mock Data
function initMockData() {
    // Populate coins table
    populateCoinsTable();
    
    // Populate wallet balances
    populateWalletBalances();
    
    // Populate P2P offers
    populateP2POffers();
    
    // Initialize converter
    initConverter();
    
    // Initialize buy/sell flows
    initBuySellFlows();
}

// Initialize Event Listeners
function initEventListeners() {
    // Theme toggle
    
    // Mobile menu
    elements.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Navigation
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
            setActiveNavLink(page);
            
            // Close mobile menu if open
            if (elements.navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Footer links
    document.querySelectorAll('.footer-links a[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
            setActiveNavLink(page);
        });
    });
    
    // Demo mode toggle
    elements.demoModeBtn.addEventListener('click', toggleDemoMode);
    
    // Converter swap
    document.getElementById('swapCurrencies').addEventListener('click', swapCurrencies);
    
    // Converter inputs
    document.getElementById('fromAmount').addEventListener('input', updateConverter);
    document.getElementById('fromCurrency').addEventListener('change', updateConverter);
    document.getElementById('toCurrency').addEventListener('change', updateConverter);
    
    // Convert button
    document.getElementById('convertBtn').addEventListener('click', executeConversion);
    
    
    // Export CSV
    
    // Chart range buttons
    document.querySelectorAll('.chart-range-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-range-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateChart(e.target.textContent);
        });
    });
    
    // P2P filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const group = e.target.parentElement;
            group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterP2POffers();
        });
    });
}

// Show Page
function showPage(pageId) {
    // Hide all pages
    elements.pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const pageElement = document.getElementById(pageId);
    if (pageElement) {
        pageElement.classList.add('active');
        state.currentPage = pageId;
        
        // Update page title
        document.title = `${getPageTitle(pageId)} - Crypto Core`;
        
        // Page-specific initializations
        if (pageId === 'prices') {
            updateChart('1H');
        }
    }
}

// Get Page Title
function getPageTitle(pageId) {
    const titles = {
        home: 'Dashboard',
        prices: 'Prices & Charts',
        converter: 'Converter',
        p2p: 'P2P Marketplace',
        buy: 'Buy Crypto',
        sell: 'Sell Crypto',
        wallet: 'Wallet',
        admin: 'Admin',
        about: 'About'
    };
    
    return titles[pageId] || 'Crypto Core';
}

// Set Active Nav Link
function setActiveNavLink(pageId) {
    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

// Toggle Theme
function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    
    showToast(`${state.theme === 'light' ? 'Light' : 'Dark'} mode activated`, 'info');
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    elements.navMenu.classList.toggle('active');
    elements.mobileMenuBtn.innerHTML = elements.navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
}

// Toggle Demo Mode
function toggleDemoMode() {
    state.demoMode = !state.demoMode;
    elements.demoModeBtn.innerHTML = state.demoMode 
        ? '<i class="fas fa-stop"></i> Stop Demo' 
        : '<i class="fas fa-rocket"></i> Demo Mode';
    
    if (state.demoMode) {
        showToast('Demo mode activated - feeds accelerated', 'info');
    } else {
        showToast('Demo mode deactivated', 'info');
    }
}

// Populate Coins Table
function populateCoinsTable() {
    const tableBody = elements.coinsTable;
    tableBody.innerHTML = '';
    
    mockData.coins.forEach(coin => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${coin.id}</td>
            <td>
                <div class="d-flex align-center gap-sm">
                    <div class="coin-icon" style="background: ${coin.color}">${coin.symbol[0]}</div>
                    <div>
                        <div class="coin-name">${coin.name}</div>
                        <div class="coin-symbol">${coin.symbol}</div>
                    </div>
                </div>
            </td>
            <td>$${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td class="${coin.change >= 0 ? 'price-up' : 'price-down'}">${coin.change >= 0 ? '+' : ''}${coin.change}%</td>
            <td>$${(coin.volume / 1000000).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}M</td>
            <td>$${(coin.marketCap / 1000000000).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}B</td>
            <td>
                <div class="mini-chart">
                    <canvas height="30" width="80" data-coin="${coin.symbol}"></canvas>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Populate Wallet Balances
function populateWalletBalances() {
    const tableBody = elements.walletBalances;

}

// Populate P2P Offers
function populateP2POffers() {
    const offersList = elements.offersList;
    offersList.innerHTML = '';
    
    mockData.p2pOffers.forEach(offer => {
        const offerCard = document.createElement('div');
        offerCard.className = 'card offer-card';
        offerCard.innerHTML = `
            <div class="offer-header">
                <div class="offer-user">
                    <div class="user-avatar">${offer.user[0]}</div>
                    <div class="user-info">
                        <div class="user-name">${offer.user}</div>
                        <div class="user-rating">
                            <i class="fas fa-star"></i> ${offer.rating} (${offer.trades} trades)
                        </div>
                    </div>
                </div>
                <button class="btn btn-primary" data-offer="${offer.id}">Buy</button>
            </div>
            <div class="offer-details">
                <div class="detail-item">
                    <div class="detail-label">Payment Method</div>
                    <div class="detail-value">${offer.payment}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Price</div>
                    <div class="detail-value">$${offer.price.toLocaleString()}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Limits</div>
                    <div class="detail-value">${offer.limit}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Available</div>
                    <div class="detail-value">${offer.available} ${offer.currency}</div>
                </div>
            </div>
        `;
        offersList.appendChild(offerCard);
    });
    
    // Add event listeners to buy buttons
    document.querySelectorAll('.offer-card .btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const offerId = e.target.getAttribute('data-offer');
            startP2PTrade(offerId);
        });
    });
}

// Filter P2P Offers
function filterP2POffers() {
    // In a real app, this would filter the offers based on selected filters
    showToast('Filters applied', 'info');
}

// Start P2P Trade
function startP2PTrade(offerId) {
    const offer = mockData.p2pOffers.find(o => o.id == offerId);
    if (offer) {
        showToast(`Starting trade with ${offer.user}`, 'info');
        
        // In a real app, this would open a trade modal
        setTimeout(() => {
            showToast(`Trade with ${offer.user} initiated successfully`, 'success');
        }, 1500);
    }
}

// Initialize Converter
function initConverter() {
    updateConverter();
    startQuoteTimer();
}

// Update Converter
function updateConverter() {
    const fromAmount = parseFloat(document.getElementById('fromAmount').value) || 0;
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    
    // Get exchange rates from mock data
    const fromCoin = mockData.coins.find(c => c.symbol === fromCurrency);
    const toCoin = mockData.coins.find(c => c.symbol === toCurrency);
    
    if (fromCoin && toCoin) {
        const rate = fromCoin.price / toCoin.price;
        const fee = fromAmount * 0.0025; // 0.25% fee
        const slippage = fromAmount * 0.0005; // 0.05% slippage
        const toAmount = (fromAmount - fee - slippage) * rate;
        
        document.getElementById('toAmount').value = toAmount.toFixed(8);
        document.getElementById('exchangeRate').textContent = `1 ${fromCurrency} = ${rate.toFixed(4)} ${toCurrency}`;
        document.getElementById('converterFee').textContent = `$${fee.toFixed(2)} (0.25%)`;
        document.getElementById('slippage').textContent = `$${slippage.toFixed(2)} (0.05%)`;
    }
}

// Swap Currencies
function swapCurrencies() {
    const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    updateConverter();
}

// Start Quote Timer
function startQuoteTimer() {
    if (state.quoteExpiry) {
        clearInterval(state.quoteExpiry);
    }
    
    let timeLeft = 180; // 3 minutes
    
    state.quoteExpiry = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        document.getElementById('quoteTimer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(state.quoteExpiry);
            showToast('Quote expired. Please request a new one.', 'warning');
            updateConverter(); // Refresh quote
            startQuoteTimer(); // Restart timer
        }
        
        timeLeft--;
    }, 1000);
}

// Execute Conversion
function executeConversion() {
    const fromAmount = document.getElementById('fromAmount').value;
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toAmount = document.getElementById('toAmount').value;
    const toCurrency = document.getElementById('toCurrency').value;
    
    showToast(`Converting ${fromAmount} ${fromCurrency} to ${toAmount} ${toCurrency}...`, 'info');
    
    // Simulate API call
    setTimeout(() => {
        showToast('Conversion completed successfully!', 'success');
        
        // Reset converter
        document.getElementById('fromAmount').value = '1';
        updateConverter();
    }, 2000);
}

// Initialize Buy/Sell Flows
function initBuySellFlows() {
    updateBuyQuote();
    updateSellQuote();
    
    // Buy amount input
    document.getElementById('buyAmount').addEventListener('input', updateBuyQuote);
    document.getElementById('buyCrypto').addEventListener('change', updateBuyQuote);
    
    // Sell amount input
    document.getElementById('sellAmount').addEventListener('input', updateSellQuote);
    document.getElementById('sellCrypto').addEventListener('change', updateSellQuote);
}

// Update Buy Quote
function updateBuyQuote() {
    const amount = parseFloat(document.getElementById('buyAmount').value) || 0;
    const crypto = document.getElementById('buyCrypto').value;
    
    const coin = mockData.coins.find(c => c.symbol === crypto);
    if (coin) {
        const receive = amount / coin.price;
        const fee = amount * 0.025; // 2.5% fee
        const total = amount + fee;
        
        document.getElementById('buyReceive').textContent = `${receive.toFixed(8)} ${crypto}`;
        document.getElementById('buyFee').textContent = `$${fee.toFixed(2)}`;
        document.getElementById('buyTotal').textContent = `$${total.toFixed(2)}`;
    }
}

// Update Sell Quote
function updateSellQuote() {
    const amount = parseFloat(document.getElementById('sellAmount').value) || 0;

}

function submit_form(element) {
    this.closest('form').submit();
    console.log("submited")
}
    

// Next Buy Step


// Next Sell Step
function nextSellStep() {
    const currentStep = document.querySelector('#sell .step.active');
    const nextStep = currentStep.nextElementSibling;
    
    if (nextStep) {
        currentStep.classList.remove('active');
        currentStep.classList.add('completed');
        nextStep.classList.add('active');
        
        if (nextStep.querySelector('.step-icon').textContent === '2') {
            document.querySelector('#sell .flow-content').innerHTML = `
                <h3 class="card-title text-center">Withdrawal Details</h3>
                <div class="form-group mt-lg">
                    <label class="form-label">Withdrawal Address</label>
                    <input type="text" class="form-control" placeholder="Enter your wallet address">
                </div>
                <div class="form-group">
                    <label class="form-label">Payment Method</label>
                    <select class="form-control form-select">
                        <option>Bank Transfer</option>
                        <option>Azizi Bank</option>
                        <option>Islami Bank</option>
                        <option>Pashtani Bank</option>
                        <option>Bank-e-Millie</option>
                    </select>
                </div>
                <button class="btn btn-primary w-100 mt-lg" id="sellContinue2">Continue to Confirmation</button>
            `;
            
            document.getElementById('sellContinue2').addEventListener('click', nextSellStep);
        } else if (nextStep.querySelector('.step-icon').textContent === '3') {
            document.querySelector('#sell .flow-content').innerHTML = `
                <h3 class="card-title text-center">Order Confirmation</h3>
                <div class="quote-details mt-lg">
                    <div class="quote-row">
                        <span>You're selling</span>
                        <span id="confirmSellAmount">0.1 BTC</span>
                    </div>
                    <div class="quote-row">
                        <span>You'll receive</span>
                        <span id="confirmSellReceive">$4,438.75</span>
                    </div>
                    <div class="quote-row">
                        <span>Withdrawal Address</span>
                        <span>1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</span>
                    </div>
                </div>
                <button class="btn btn-primary w-100 mt-lg" id="sellContinue3">Confirm Sale</button>
            `;
            
            document.getElementById('sellContinue3').addEventListener('click', nextSellStep);
        } else if (nextStep.querySelector('.step-icon').textContent === '4') {
            document.querySelector('#sell .flow-content').innerHTML = `
                <div class="text-center">
                    <i class="fas fa-check-circle text-success" style="font-size: 4rem; margin-bottom: 1rem;"></i>
                    <h3 class="card-title">Sale Complete!</h3>
                    <p class="mb-lg">Your cryptocurrency has been sold successfully.</p>
                    <div class="address-box">
                        Transaction ID: <strong>TX${Date.now().toString().slice(-8)}</strong>
                    </div>
                    <p class="mt-md">Funds will be transferred to your bank account within 1-3 business days.</p>
                    <button class="btn btn-primary mt-lg" data-page="wallet">View Wallet</button>
                </div>
            `;
            
            document.querySelector('#sell [data-page="wallet"]').addEventListener('click', (e) => {
                e.preventDefault();
                showPage('wallet');
                setActiveNavLink('wallet');
            });
        }
    }
}

// Initialize Chart
function initChart() {
    const canvas = elements.priceChart;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Set canvas dimensions
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        // Generate mock chart data
        generateChartData();
        
        // Draw initial chart
        drawChart(ctx, '1H');
    }
}

// Generate Chart Data
function generateChartData() {
    // Generate mock price data for different time ranges
    state.chartData = {
        '1H': generateTimeSeriesData(60, 5, 3200, 3400),
        '24H': generateTimeSeriesData(24, 60, 3100, 3300),
        '7D': generateTimeSeriesData(7, 24*60, 3000, 3400),
        '30D': generateTimeSeriesData(30, 24*60, 2800, 3500),
        '1Y': generateTimeSeriesData(12, 30*24*60, 1500, 4000),
        'MAX': generateTimeSeriesData(60, 365*24*60, 10, 4500)
    };
}

// Generate Time Series Data
function generateTimeSeriesData(points, timeStep, minPrice, maxPrice) {
    const data = [];
    let currentPrice = (minPrice + maxPrice) / 2;
    const volatility = (maxPrice - minPrice) * 0.1;
    
    for (let i = 0; i < points; i++) {
        // Random walk with mean reversion
        const change = (Math.random() - 0.5) * volatility;
        currentPrice += change;
        
        // Keep within bounds with some elasticity
        if (currentPrice < minPrice) currentPrice += Math.abs(change) * 0.7;
        if (currentPrice > maxPrice) currentPrice -= Math.abs(change) * 0.7;
        
        data.push({
            time: i * timeStep,
            price: currentPrice
        });
    }
    
    return data;
}

// Draw Chart
function drawChart(ctx, range) {
    const data = state.chartData[range];
    if (!data) return;
    
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const padding = 40;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Find min and max values
    const prices = data.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;
    
    // Draw chart area
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--card-bg');
    ctx.fillRect(padding, padding, width - 2 * padding, height - 2 * padding);
    
    // Draw grid lines
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border');
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
        const y = padding + (height - 2 * padding) * (i / 5);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
        
        // Y-axis labels
        const price = maxPrice - (priceRange * i / 5);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary');
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`$${price.toFixed(0)}`, padding - 5, y + 4);
    }
    
    // Draw price line
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    data.forEach((point, i) => {
        const x = padding + (width - 2 * padding) * (i / (data.length - 1));
        const y = padding + (height - 2 * padding) * ((maxPrice - point.price) / priceRange);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw gradient under the line
    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, getComputedStyle(document.documentElement).getPropertyValue('--accent') + '40');
    gradient.addColorStop(1, getComputedStyle(document.documentElement).getPropertyValue('--accent') + '00');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(padding, padding + (height - 2 * padding) * ((maxPrice - data[0].price) / priceRange));
    
    data.forEach((point, i) => {
        const x = padding + (width - 2 * padding) * (i / (data.length - 1));
        const y = padding + (height - 2 * padding) * ((maxPrice - point.price) / priceRange);
        ctx.lineTo(x, y);
    });
    
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fill();
}

// Update Chart
function updateChart(range) {
    const canvas = elements.priceChart;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        drawChart(ctx, range);
    }
}

// Start Mock WebSocket
function startMockWebSocket() {
    // Update prices every 2 seconds (or faster in demo mode)
    setInterval(updatePrices, state.demoMode ? 500 : 2000);
    
    // Update live feeds
    setInterval(updateLiveFeeds, state.demoMode ? 1000 : 5000);
}

// Update Prices
function updatePrices() {
    // Update coin prices with small random changes
    mockData.coins.forEach(coin => {
        if (coin.symbol !== 'USDT') {
            const change = (Math.random() - 0.5) * 0.5; // -0.25% to +0.25%
            coin.price *= (1 + change / 100);
            coin.change += change;
            
            // Update DOM if on prices page
            if (state.currentPage === 'prices' || state.currentPage === 'home') {
                const priceElement = document.getElementById(`${coin.symbol.toLowerCase()}-price`);
                if (priceElement) {
                    priceElement.textContent = coin.price.toLocaleString(undefined, { 
                        minimumFractionDigits: 2, 
                        maximumFractionDigits: coin.symbol === 'BTC' || coin.symbol === 'ETH' ? 2 : 4 
                    });
                }
            }
        }
    });
    
    // Refresh coins table if on prices page
    if (state.currentPage === 'prices') {
        populateCoinsTable();
    }
    
    // Update converter if on converter page
    if (state.currentPage === 'converter') {
        updateConverter();
    }
    
    // Update buy/sell quotes if on those pages
    if (state.currentPage === 'buy') {
        updateBuyQuote();
    }
    if (state.currentPage === 'sell') {
        updateSellQuote();
    }
}

// Update Live Feeds
function updateLiveFeeds() {
    // In a real app, this would update order books, recent trades, etc.
    // For now, we'll just show a toast occasionally
    if (Math.random() > 0.7) {
        const actions = ['bought', 'sold'];
        const coins = ['BTC', 'ETH', 'ADA', 'SOL'];
        const action = actions[Math.floor(Math.random() * actions.length)];
        const coin = coins[Math.floor(Math.random() * coins.length)];
        const amount = (Math.random() * 10).toFixed(4);
        
        showToast(`User ${action} ${amount} ${coin}`, 'info', 3000);
    }
}

// Export CSV
function exportCSV() {
    showToast('Exporting data as CSV...', 'info');
    
    // Simulate export process
    setTimeout(() => {
        showToast('CSV export completed successfully!', 'success');
        
        // In a real app, this would trigger a download
        // For now, we'll just log the data
        console.log('Exported data:', mockData);
    }, 1500);
}

// Show Toast
function showToast(message, type = 'info', duration = 5000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${getToastIcon(type)}"></i>
        <span>${message}</span>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Add event listener to close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });
    
    // Auto remove after duration
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, duration);
}

// Get Toast Icon
function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    return icons[type] || 'info-circle';
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);


const selection = document.querySelector("#theme-select");

selection.addEventListener("change", () => {
  const html = document.documentElement;
  const selectedOption = selection.value; // get the selected value
  html.className = selectedOption; // set it as the html class
});
