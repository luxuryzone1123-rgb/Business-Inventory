// Main Application Logic

// State
let currentScreen = 'homeScreen';
let currentFilter = 'all';
let currentLanguage = getLanguage();
let selectedDate = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD

// DOM Elements
const screens = document.querySelectorAll('.screen');
const navItems = document.querySelectorAll('.nav-item');
const langToggle = document.getElementById('langToggle');
const toast = document.getElementById('toast');

// Form Elements
const productForm = document.getElementById('productForm');
const buyPriceInput = document.getElementById('buyPrice');
const sellPriceInput = document.getElementById('sellPrice');
const marginCalculator = document.getElementById('marginCalculator');
const marginValue = document.getElementById('marginValue');
const marginPercent = document.getElementById('marginPercent');

// Filter Tabs
const filterTabs = document.querySelectorAll('.filter-tab');

// Date Picker Elements
const datePicker = document.getElementById('datePicker');
const todayBtn = document.getElementById('todayBtn');

// Modal Elements
const editModal = document.getElementById('editModal');
const deleteModal = document.getElementById('deleteModal');
const editProductForm = document.getElementById('editProductForm');
const closeModal = document.getElementById('closeModal');
const closeDeleteModal = document.getElementById('closeDeleteModal');
const cancelEdit = document.getElementById('cancelEdit');
const cancelDelete = document.getElementById('cancelDelete');
const confirmDelete = document.getElementById('confirmDelete');
let productToDelete = null;

// Chatbot Elements
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const chatMessages = document.getElementById('chatMessages');

// Export Buttons
const exportButtons = document.querySelectorAll('.btn-export');

// Reset Button
const resetDataBtn = document.getElementById('resetDataBtn');

// Confirmation Modal
const confirmModal = document.getElementById('confirmModal');
const confirmMessage = document.getElementById('confirmMessage');
const closeConfirmModal = document.getElementById('closeConfirmModal');
const cancelConfirm = document.getElementById('cancelConfirm');
const confirmAction = document.getElementById('confirmAction');

let confirmCallback = null;

// Home Product List
const homeProductList = document.getElementById('homeProductList');

// Initialize App
function initApp() {
    // Set initial language
    setLanguageMode(currentLanguage);
    
    // Set initial date picker value
    datePicker.value = selectedDate;
    
    // Setup event listeners
    setupNavigation();
    setupLanguageToggle();
    setupProductForm();
    setupMarginCalculator();
    setupFilterTabs();
    setupDatePicker();
    setupModalListeners();
    setupChatbot();
    setupExportButtons();
    setupResetButton();
    setupConfirmationModal();
    
    // Initial data load
    updateDashboard();
    updateStockList();
    updateReports();
    updateAIInsight();
}

// Navigation
function setupNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const screenId = item.dataset.screen;
            switchScreen(screenId);
        });
    });
}

function switchScreen(screenId) {
    // Update active screen
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    
    // Update active nav item
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.screen === screenId) {
            item.classList.add('active');
        }
    });
    
    currentScreen = screenId;
    
    // Refresh data when switching screens
    if (screenId === 'homeScreen') {
        updateDashboard();
        updateAIInsight();
    } else if (screenId === 'stockScreen') {
        updateStockList();
    } else if (screenId === 'reportScreen') {
        updateReports();
    }
}

// Language Toggle
function setupLanguageToggle() {
    langToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'ur' : 'en';
        setLanguage(currentLanguage);
        setLanguageMode(currentLanguage);
        langToggle.textContent = currentLanguage === 'en' ? 'اردو' : 'English';
    });
}

function setLanguageMode(lang) {
    if (lang === 'ur') {
        document.body.classList.add('urdu-mode');
    } else {
        document.body.classList.remove('urdu-mode');
    }
}

// Product Form
function setupProductForm() {
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const product = {
            name: document.getElementById('productName').value,
            category: document.getElementById('productCategory').value,
            buyPrice: parseFloat(document.getElementById('buyPrice').value),
            sellPrice: parseFloat(document.getElementById('sellPrice').value),
            quantity: parseInt(document.getElementById('quantity').value)
        };
        
        addProduct(product);
        productForm.reset();
        marginCalculator.classList.add('hidden');
        
        showToast(currentLanguage === 'en' ? 'Product added ✓' : 'مصنوعات شامل ہو گئے ✓');
        
        // Switch to stock screen
        switchScreen('stockScreen');
    });
}

// Margin Calculator
function setupMarginCalculator() {
    buyPriceInput.addEventListener('input', updateMargin);
    sellPriceInput.addEventListener('input', updateMargin);
}

function updateMargin() {
    const buyPrice = parseFloat(buyPriceInput.value) || 0;
    const sellPrice = parseFloat(sellPriceInput.value) || 0;
    
    if (buyPrice > 0 && sellPrice > 0) {
        const margin = calculateMargin(buyPrice, sellPrice);
        
        marginCalculator.classList.remove('hidden');
        marginValue.textContent = `Rs ${margin.profit.toFixed(2)}`;
        marginValue.classList.remove('profit', 'loss');
        
        if (margin.isProfit) {
            marginValue.classList.add('profit');
            marginPercent.textContent = `+${margin.marginPercent}%`;
            marginPercent.classList.remove('loss');
            marginPercent.classList.add('profit');
        } else if (margin.isLoss) {
            marginValue.classList.add('loss');
            marginPercent.textContent = `${margin.marginPercent}%`;
            marginPercent.classList.remove('profit');
            marginPercent.classList.add('loss');
        } else {
            marginPercent.textContent = '0%';
            marginPercent.classList.remove('profit', 'loss');
        }
    } else {
        marginCalculator.classList.add('hidden');
    }
}

// Filter Tabs
function setupFilterTabs() {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            updateStockList();
        });
    });
}

// Date Picker
function setupDatePicker() {
    datePicker.addEventListener('change', (e) => {
        selectedDate = e.target.value;
        updateDailySummary();
        updateSalesHistory();
    });
    
    todayBtn.addEventListener('click', () => {
        selectedDate = new Date().toISOString().split('T')[0];
        datePicker.value = selectedDate;
        updateDailySummary();
        updateSalesHistory();
    });
}

// Modal Listeners
function setupModalListeners() {
    // Edit modal close buttons
    closeModal.addEventListener('click', () => {
        editModal.classList.add('hidden');
    });
    
    cancelEdit.addEventListener('click', () => {
        editModal.classList.add('hidden');
    });
    
    // Delete modal close buttons
    closeDeleteModal.addEventListener('click', () => {
        deleteModal.classList.add('hidden');
        productToDelete = null;
    });
    
    cancelDelete.addEventListener('click', () => {
        deleteModal.classList.add('hidden');
        productToDelete = null;
    });
    
    // Confirm delete
    confirmDelete.addEventListener('click', () => {
        if (productToDelete) {
            deleteProduct(productToDelete);
            showToast(currentLanguage === 'en' ? 'Product deleted ✓' : 'مصنوعات حذف ہو گئے ✓');
            updateStockList();
            updateDashboard();
            deleteModal.classList.add('hidden');
            productToDelete = null;
        }
    });
    
    // Edit form submit
    editProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const productId = document.getElementById('editProductId').value;
        const updates = {
            name: document.getElementById('editProductName').value,
            category: document.getElementById('editProductCategory').value,
            buyPrice: parseFloat(document.getElementById('editBuyPrice').value),
            sellPrice: parseFloat(document.getElementById('editSellPrice').value),
            quantity: parseInt(document.getElementById('editQuantity').value)
        };
        
        const updated = updateProduct(productId, updates);
        
        if (updated) {
            showToast(currentLanguage === 'en' ? 'Product updated ✓' : 'مصنوعات اپ ڈیٹ ہو گئے ✓');
            editModal.classList.add('hidden');
            editProductForm.reset();
            updateStockList();
            updateDashboard();
        }
    });
    
    // Close modals on backdrop click
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.classList.add('hidden');
        }
    });
    
    deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) {
            deleteModal.classList.add('hidden');
            productToDelete = null;
        }
    });
}

// Chatbot Setup
function setupChatbot() {
    // Send message on button click
    sendChat.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            processChatMessage(message);
            chatInput.value = '';
        }
    });
    
    // Send message on Enter key
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = chatInput.value.trim();
            if (message) {
                processChatMessage(message);
                chatInput.value = '';
            }
        }
    });
    
    // Quick command buttons
    document.querySelectorAll('.quick-cmd').forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.dataset.cmd;
            processChatMessage(cmd);
        });
    });
}

// Process Chat Message
function processChatMessage(message) {
    // Add user message to chat
    addChatMessage(message, 'user');
    
    // Process command
    const lowerMessage = message.toLowerCase();
    let response = '';
    
    // Check for different commands
    if (lowerMessage.includes('best') || lowerMessage.includes('بہترین') || lowerMessage.includes('top selling') || lowerMessage.includes('سب زیادہ فروخت')) {
        response = handleBestSellingProduct();
    } else if (lowerMessage.includes('total sales') || lowerMessage.includes('کل فروخت') || (lowerMessage.includes('sales') && lowerMessage.includes('total'))) {
        response = handleTotalSalesQuery();
    } else if (lowerMessage.includes('total profit') || lowerMessage.includes('کل منافع') || (lowerMessage.includes('profit') && lowerMessage.includes('total'))) {
        response = handleTotalProfitQuery();
    } else if (lowerMessage.includes('remaining stock') || lowerMessage.includes('باقی اسٹاک') || lowerMessage.includes('stock left') || lowerMessage.includes('inventory')) {
        response = handleRemainingStockQuery();
    } else if (lowerMessage.includes('product') || lowerMessage.includes('مصنوعات') || lowerMessage.includes('show products')) {
        response = handleShowProducts();
    } else if (lowerMessage.includes('sale') || lowerMessage.includes('فروخت') || lowerMessage.includes('daily sales') || lowerMessage.includes('today')) {
        response = handleDailySales();
    } else if (lowerMessage.includes('stock') || lowerMessage.includes('اسٹاک') || lowerMessage.includes('low stock')) {
        response = handleLowStock();
    } else if (lowerMessage.includes('profit') || lowerMessage.includes('منافع')) {
        response = handleProfitQuery();
    } else if (lowerMessage.includes('business') || lowerMessage.includes('کاروبار') || lowerMessage.includes('doing') || lowerMessage.includes('status') || lowerMessage.includes('حیثیت')) {
        response = handleBusinessStatus();
    } else if (lowerMessage.includes('help') || lowerMessage.includes('مدد')) {
        response = getHelpMessage();
    } else {
        response = getUnknownCommandMessage();
    }
    
    // Add bot response with slight delay for realism
    setTimeout(() => {
        addChatMessage(response, 'bot');
    }, 300);
}

// Add Chat Message
function addChatMessage(content, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    messageDiv.innerHTML = `<div class="message-content">${content}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Handle Show Products Command
function handleShowProducts() {
    const products = getProducts();
    
    if (products.length === 0) {
        return currentLanguage === 'en' 
            ? 'No products in inventory yet. Add some products to get started!'
            : 'ابھی انوینٹری میں کوئی مصنوعات نہیں ہیں۔ شروع کرنے کے لیے کچھ مصنوعات شامل کریں!';
    }
    
    let tableHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>${currentLanguage === 'en' ? 'Product' : 'مصنوعات'}</th>
                    <th>${currentLanguage === 'en' ? 'Qty' : 'مقدار'}</th>
                    <th>${currentLanguage === 'en' ? 'Buy' : 'خرید'}</th>
                    <th>${currentLanguage === 'en' ? 'Sell' : 'فروخت'}</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    products.forEach(product => {
        tableHTML += `
            <tr>
                <td>${product.name}</td>
                <td>${product.quantity}</td>
                <td>Rs ${product.buyPrice}</td>
                <td>Rs ${product.sellPrice}</td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table>';
    tableHTML += `<p style="margin-top: 0.5rem; font-size: 0.8125rem; color: var(--text-secondary);">${currentLanguage === 'en' ? `Total: ${products.length} products` : `کل: ${products.length} مصنوعات`}</p>`;
    
    return tableHTML;
}

// Handle Daily Sales Command
function handleDailySales() {
    const today = new Date().toDateString();
    const dailyStats = getDailyStats(today);
    const sales = getSalesByDate(today);
    
    if (sales.length === 0) {
        return currentLanguage === 'en'
            ? 'No sales recorded today yet.'
            : 'آج ابھی تک کوئی فروخت ریکارڈ نہیں ہوئی۔';
    }
    
    let response = `
        <p style="margin-bottom: 0.5rem; font-weight: 600;">${currentLanguage === 'en' ? 'Today\'s Sales Summary:' : 'آج کی فروخت کا خلاصہ:'}</p>
        <table class="data-table">
            <thead>
                <tr>
                    <th>${currentLanguage === 'en' ? 'Metric' : 'میٹرک'}</th>
                    <th>${currentLanguage === 'en' ? 'Value' : 'قدر'}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Revenue' : 'آمدنی'}</td>
                    <td class="data-value">Rs ${dailyStats.totalRevenue.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Net Profit' : 'خالص منافع'}</td>
                    <td class="data-value ${dailyStats.netProfit >= 0 ? 'positive' : 'negative'}">${dailyStats.netProfit >= 0 ? '+' : ''}Rs ${dailyStats.netProfit.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Transactions' : 'لین دین'}</td>
                    <td class="data-value">${dailyStats.transactionCount}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Items Sold' : 'فروخت ہوئے'}</td>
                    <td class="data-value">${dailyStats.itemsSold}</td>
                </tr>
            </tbody>
        </table>
    `;
    
    return response;
}

// Handle Low Stock Command
function handleLowStock() {
    const products = getProducts();
    const lowStockProducts = products.filter(p => p.quantity < 5);
    
    if (lowStockProducts.length === 0) {
        return currentLanguage === 'en'
            ? '✅ All products are well stocked!'
            : '✅ تمام مصنوعات اچھی طرح اسٹاک ہیں!';
    }
    
    let response = `
        <p style="margin-bottom: 0.5rem; font-weight: 600;">${currentLanguage === 'en' ? '⚠️ Low Stock Items:' : '⚠️ کم اسٹاک آئٹمز:'}</p>
        <table class="data-table">
            <thead>
                <tr>
                    <th>${currentLanguage === 'en' ? 'Product' : 'مصنوعات'}</th>
                    <th>${currentLanguage === 'en' ? 'Stock' : 'اسٹاک'}</th>
                    <th>${currentLanguage === 'en' ? 'Status' : 'حیثیت'}</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    lowStockProducts.forEach(product => {
        const status = product.quantity === 0 
            ? (currentLanguage === 'en' ? '🚨 Out of stock' : '🚨 اسٹاک ختم')
            : (currentLanguage === 'en' ? '⚠️ Low' : '⚠️ کم');
        
        response += `
            <tr>
                <td>${product.name}</td>
                <td class="data-value ${product.quantity === 0 ? 'negative' : ''}">${product.quantity}</td>
                <td>${status}</td>
            </tr>
        `;
    });
    
    response += '</tbody></table>';
    return response;
}

// Handle Profit Query
function handleProfitQuery() {
    const stats = calculateBusinessStats();
    const netProfit = stats.totalProfit - stats.totalLoss;
    
    return `
        <p style="margin-bottom: 0.5rem; font-weight: 600;">${currentLanguage === 'en' ? 'Profit Summary:' : 'منافع کا خلاصہ:'}</p>
        <table class="data-table">
            <thead>
                <tr>
                    <th>${currentLanguage === 'en' ? 'Type' : 'قسم'}</th>
                    <th>${currentLanguage === 'en' ? 'Amount' : 'رقم'}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Total Profit' : 'کل منافع'}</td>
                    <td class="data-value positive">Rs ${stats.totalProfit.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Total Loss' : 'کل نقصان'}</td>
                    <td class="data-value negative">Rs ${stats.totalLoss.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Net Profit' : 'خالص منافع'}</td>
                    <td class="data-value ${netProfit >= 0 ? 'positive' : 'negative'}">${netProfit >= 0 ? '+' : ''}Rs ${netProfit.toFixed(0)}</td>
                </tr>
            </tbody>
        </table>
    `;
}

// Handle Business Status Query
function handleBusinessStatus() {
    const stats = calculateBusinessStats();
    const totalSales = stats.totalSalesRevenue;
    const totalCost = stats.totalInvested;
    const netProfit = stats.totalProfit - stats.totalLoss;
    
    let statusMessage = '';
    let emoji = '';
    
    if (netProfit > 0) {
        emoji = '✨';
        statusMessage = currentLanguage === 'en'
            ? `Your business is doing ${netProfit > 1000 ? 'excellent' : 'well'}! You are in profit with total earnings of <strong>Rs ${netProfit.toFixed(0)}</strong>. 🎉`
            : `آپ کا کاروبار ${netProfit > 1000 ? 'عمدہ' : 'اچھا'} کر رہا ہے! آپ منافع میں ہیں اور کل آمدنی <strong>Rs ${netProfit.toFixed(0)}</strong> ہے۔ 🎉`;
    } else if (netProfit < 0) {
        emoji = '📉';
        statusMessage = currentLanguage === 'en'
            ? `Your business is currently in loss. You have a net loss of <strong>Rs ${Math.abs(netProfit).toFixed(0)}</strong>. Consider reviewing your pricing or costs. 💡`
            : `آپ کا کاروبار فی الحال نقصان میں ہے۔ آپ کا خالص نقصان <strong>Rs ${Math.abs(netProfit).toFixed(0)}</strong> ہے۔ اپنی قیمتوں یا لاگت کا جائزہ لیں۔ 💡`;
    } else {
        emoji = '⚖️';
        statusMessage = currentLanguage === 'en'
            ? `Your business is at break-even point. You have <strong>Rs ${totalSales.toFixed(0)}</strong> in sales with no profit or loss yet. Keep working on it! 💪`
            : `آپ کا کاروبار بریک-اون پوائنٹ پر ہے۔ آپ کی فروخت <strong>Rs ${totalSales.toFixed(0)}</strong> ہے جبکہ ابھی تک کوئی منافع یا نقصان نہیں ہے۔ کام جاری رکھیں! 💪`;
    }
    
    return `
        <div style="margin-bottom: 1rem;">
            <span style="font-size: 2rem;">${emoji}</span>
            <p style="font-size: 1rem; line-height: 1.6; margin-top: 0.5rem;">${statusMessage}</p>
        </div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>${currentLanguage === 'en' ? 'Metric' : 'میٹرک'}</th>
                    <th>${currentLanguage === 'en' ? 'Value' : 'قدر'}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Total Sales' : 'کل فروخت'}</td>
                    <td class="data-value">Rs ${totalSales.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Total Cost' : 'کل لاگت'}</td>
                    <td class="data-value">Rs ${totalCost.toFixed(0)}</td>
                </tr>
                <tr>
                    <td>${currentLanguage === 'en' ? 'Net Profit/Loss' : 'خالص منافع/نقصان'}</td>
                    <td class="data-value ${netProfit >= 0 ? 'positive' : 'negative'}">${netProfit >= 0 ? '+' : ''}Rs ${netProfit.toFixed(0)}</td>
                </tr>
            </tbody>
        </table>
    `;
}

// Handle Total Sales Query
function handleTotalSalesQuery() {
    const stats = calculateBusinessStats();
    const sales = getSales();
    
    return currentLanguage === 'en'
        ? `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">💰 Total Sales</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--warning-color); margin-bottom: 0.5rem;">Rs ${stats.totalSalesRevenue.toFixed(0)}</p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">From ${sales.length} transactions</p>
        `
        : `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">💰 کل فروخت</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--warning-color); margin-bottom: 0.5rem;">Rs ${stats.totalSalesRevenue.toFixed(0)}</p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">${sales.length} لین دین سے</p>
        `;
}

// Handle Total Profit Query
function handleTotalProfitQuery() {
    const stats = calculateBusinessStats();
    const netProfit = stats.totalProfit - stats.totalLoss;
    
    if (netProfit >= 0) {
        return currentLanguage === 'en'
            ? `
                <p style="margin-bottom: 0.5rem; font-weight: 600;">📈 Total Profit</p>
                <p style="font-size: 1.25rem; font-weight: 700; color: var(--success-color); margin-bottom: 0.5rem;">+Rs ${netProfit.toFixed(0)}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">Great! Your business is profitable</p>
            `
            : `
                <p style="margin-bottom: 0.5rem; font-weight: 600;">📈 کل منافع</p>
                <p style="font-size: 1.25rem; font-weight: 700; color: var(--success-color); margin-bottom: 0.5rem;">+Rs ${netProfit.toFixed(0)}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">زبردست! آپ کا کاروبار منافع بخش ہے</p>
            `;
    } else {
        return currentLanguage === 'en'
            ? `
                <p style="margin-bottom: 0.5rem; font-weight: 600;">📉 Total Loss</p>
                <p style="font-size: 1.25rem; font-weight: 700; color: var(--danger-color); margin-bottom: 0.5rem;">-Rs ${Math.abs(netProfit).toFixed(0)}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">Review your pricing to improve profitability</p>
            `
            : `
                <p style="margin-bottom: 0.5rem; font-weight: 600;">📉 کل نقصان</p>
                <p style="font-size: 1.25rem; font-weight: 700; color: var(--danger-color); margin-bottom: 0.5rem;">-Rs ${Math.abs(netProfit).toFixed(0)}</p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">منافع بہتر بنانے کے لیے اپنی قیمتوں کا جائزہ لیں</p>
            `;
    }
}

// Handle Remaining Stock Query
function handleRemainingStockQuery() {
    const products = getProducts();
    const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
    
    if (products.length === 0) {
        return currentLanguage === 'en'
            ? `<p style="color: var(--text-secondary);">No products in inventory yet.</p>`
            : `<p style="color: var(--text-secondary);">ابھی انوینٹری میں کوئی مصنوعات نہیں ہیں۔</p>`;
    }
    
    return currentLanguage === 'en'
        ? `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">📦 Remaining Stock</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">${totalStock} items</p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">Across ${products.length} products</p>
        `
        : `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">📦 باقی اسٹاک</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">${totalStock} آئٹمز</p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">${products.length} مصنوعات میں</p>
        `;
}

// Handle Best Selling Product Query
function handleBestSellingProduct() {
    const sales = getSales();
    
    if (sales.length === 0) {
        return currentLanguage === 'en'
            ? `<p style="color: var(--text-secondary);">No sales recorded yet to determine best seller.</p>`
            : `<p style="color: var(--text-secondary);">بہترین فروخت کنندہ تلاش کرنے کے لیے ابھی تک کوئی فروخت ریکارڈ نہیں ہوئی۔</p>`;
    }
    
    // Calculate sales by product
    const productSales = {};
    sales.forEach(sale => {
        if (!productSales[sale.productName]) {
            productSales[sale.productName] = { quantity: 0, revenue: 0 };
        }
        productSales[sale.productName].quantity += sale.quantity;
        productSales[sale.productName].revenue += sale.sellPrice * sale.quantity;
    });
    
    // Find best seller by quantity
    let bestSeller = null;
    let maxQuantity = 0;
    
    for (const [name, data] of Object.entries(productSales)) {
        if (data.quantity > maxQuantity) {
            maxQuantity = data.quantity;
            bestSeller = { name, ...data };
        }
    }
    
    if (!bestSeller) {
        return currentLanguage === 'en'
            ? `<p style="color: var(--text-secondary);">Unable to determine best seller.</p>`
            : `<p style="color: var(--text-secondary);">بہترین فروخت کنندہ تلاش کرنے میں ناکام۔</p>`;
    }
    
    return currentLanguage === 'en'
        ? `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">🏆 Best Selling Product</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">${bestSeller.name}</p>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">
                <p>${bestSeller.quantity} items sold</p>
                <p>Rs ${bestSeller.revenue.toFixed(0)} in revenue</p>
            </div>
        `
        : `
            <p style="margin-bottom: 0.5rem; font-weight: 600;">🏆 سب سے زیادہ فروخت ہونے والی مصنوعات</p>
            <p style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">${bestSeller.name}</p>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">
                <p>${bestSeller.quantity} آئٹمز فروخت ہوئے</p>
                <p>Rs ${bestSeller.revenue.toFixed(0)} کی آمدنی</p>
            </div>
        `;
}

// Get Help Message
function getHelpMessage() {
    return currentLanguage === 'en'
        ? `
            <p style="margin-bottom: 0.5rem;">I can help you with:</p>
            <ul style="margin: 0; padding-left: 1.25rem;">
                <li>"Show products" - View all inventory</li>
                <li>"Daily sales" - Today's sales summary</li>
                <li>"Low stock" - Items that need restocking</li>
                <li>"Total sales" - Overall sales revenue</li>
                <li>"Total profit" - Overall profit/loss</li>
                <li>"Remaining stock" - Total inventory count</li>
                <li>"Best selling product" - Top performer</li>
                <li>"How is my business doing?" - Business status</li>
            </ul>
        `
        : `
            <p style="margin-bottom: 0.5rem;">میں آپ کی مدد کر سکتا ہوں:</p>
            <ul style="margin: 0; padding-left: 1.25rem;">
                <li>"Show products" - تمام انوینٹری دیکھیں</li>
                <li>"Daily sales" - آج کی فروخت کا خلاصہ</li>
                <li>"Low stock" - آئٹمز جو دوبارہ اسٹاک کی ضرورت ہیں</li>
                <li>"Total sales" - مجموعی فروخت کی آمدنی</li>
                <li>"Total profit" - مجموعی منافع/نقصان</li>
                <li>"Remaining stock" - مجموعی انوینٹری</li>
                <li>"Best selling product" - بہترین کارکردگی</li>
                <li>"How is my business doing?" - کاروباری حیثیت</li>
            </ul>
        `;
}

// Get Unknown Command Message
function getUnknownCommandMessage() {
    return currentLanguage === 'en'
        ? 'I didn\'t understand that. Try asking about products, sales, or stock. Type "help" for more options.'
        : 'میں سمجھ نہیں سکا۔ مصنوعات، فروخت، یا اسٹاک کے بارے میں پوچھنے کی کوشش کریں۔ مزید اختیارات کے لیے "help" ٹائپ کریں۔';
}

// Export Buttons Setup
function setupExportButtons() {
    exportButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const format = btn.dataset.format;
            const type = btn.dataset.type;
            
            if (format === 'csv') {
                if (type === 'products') {
                    exportProductsToCSV();
                } else if (type === 'sales') {
                    exportSalesToCSV();
                }
            } else if (format === 'json') {
                exportAllToJSON();
            }
        });
    });
}

// Reset Button Setup
function setupResetButton() {
    resetDataBtn.addEventListener('click', () => {
        const message = currentLanguage === 'en'
            ? 'Are you sure you want to reset ALL data? This will delete all products and sales. This action cannot be undone!'
            : 'کیا آپ واقعی تمام ڈیٹا ری سیٹ کرنا چاہتے ہیں؟ یہ تمام مصنوعات اور فروخت کو حذف کر دے گا۔ یہ عمل واپس نہیں کیا جا سکتا!';
        
        showConfirmation(message, () => {
            // Use storage.js clearAllData function
            clearAllData();
            
            // Update UI immediately
            updateDashboard();
            updateStockList();
            updateReports();
            updateHomeProductList();
            updateLowStockAlerts();
            
            showToast(currentLanguage === 'en' ? 'All data has been reset ✓' : 'تمام ڈیٹا ری سیٹ ہو گیا ✓');
        });
    });
}

// Confirmation Modal Setup
function setupConfirmationModal() {
    closeConfirmModal.addEventListener('click', hideConfirmationModal);
    cancelConfirm.addEventListener('click', hideConfirmationModal);
    confirmAction.addEventListener('click', () => {
        if (confirmCallback) {
            confirmCallback();
        }
        hideConfirmationModal();
    });
    
    // Close when clicking outside
    confirmModal.addEventListener('click', (e) => {
        if (e.target === confirmModal) {
            hideConfirmationModal();
        }
    });
}

// Show Confirmation Modal
function showConfirmation(message, callback) {
    confirmMessage.textContent = message;
    confirmCallback = callback;
    confirmModal.classList.remove('hidden');
}

// Hide Confirmation Modal
function hideConfirmationModal() {
    confirmModal.classList.add('hidden');
    confirmCallback = null;
}

// Export Products to CSV
function exportProductsToCSV() {
    const products = getProducts();
    
    if (products.length === 0) {
        showToast(currentLanguage === 'en' ? 'No products to export' : 'برآمد کرنے کے لیے کوئی مصنوعات نہیں');
        return;
    }
    
    const headers = ['Name', 'Category', 'Buy Price', 'Sell Price', 'Quantity', 'Profit Margin'];
    const csvContent = [
        headers.join(','),
        ...products.map(p => [
            `"${p.name}"`,
            `"${p.category}"`,
            p.buyPrice,
            p.sellPrice,
            p.quantity,
            `${((p.sellPrice - p.buyPrice) / p.buyPrice * 100).toFixed(1)}%`
        ].join(','))
    ].join('\n');
    
    downloadFile(csvContent, 'products.csv', 'text/csv');
    showToast(currentLanguage === 'en' ? 'Products exported ✓' : 'مصنوعات برآمد ہو گئے ✓');
}

// Export Sales to CSV
function exportSalesToCSV() {
    const sales = getSales();
    
    if (sales.length === 0) {
        showToast(currentLanguage === 'en' ? 'No sales to export' : 'برآمد کرنے کے لیے کوئی فروخت نہیں');
        return;
    }
    
    const headers = ['Date', 'Product Name', 'Buy Price', 'Sell Price', 'Quantity', 'Revenue', 'Profit'];
    const csvContent = [
        headers.join(','),
        ...sales.map(s => [
            `"${new Date(s.timestamp).toLocaleDateString()}"`,
            `"${s.productName}"`,
            s.buyPrice,
            s.sellPrice,
            s.quantity,
            (s.sellPrice * s.quantity).toFixed(2),
            ((s.sellPrice - s.buyPrice) * s.quantity).toFixed(2)
        ].join(','))
    ].join('\n');
    
    downloadFile(csvContent, 'sales.csv', 'text/csv');
    showToast(currentLanguage === 'en' ? 'Sales exported ✓' : 'فروخت برآمد ہو گئی ✓');
}

// Export All Data to JSON
function exportAllToJSON() {
    const data = {
        exportDate: new Date().toISOString(),
        products: getProducts(),
        sales: getSales(),
        statistics: calculateBusinessStats()
    };
    
    const jsonContent = JSON.stringify(data, null, 2);
    downloadFile(jsonContent, 'business_data.json', 'application/json');
    showToast(currentLanguage === 'en' ? 'All data exported ✓' : 'تمام ڈیٹا برآمد ہو گیا ✓');
}

// Download File Helper
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Dashboard Update
function updateDashboard() {
    const stats = calculateBusinessStats();
    const sales = getSales();
    
    // Update main summary cards
    document.getElementById('totalSales').textContent = `Rs ${stats.totalSalesRevenue.toFixed(0)}`;
    const netProfit = stats.totalProfit - stats.totalLoss;
    document.getElementById('netProfit').textContent = `${netProfit >= 0 ? '+' : ''}Rs ${netProfit.toFixed(0)}`;
    document.getElementById('netProfit').style.color = netProfit >= 0 ? 'var(--success-color)' : 'var(--danger-color)';
    
    // Update quick stats
    document.getElementById('stockCount').textContent = stats.stockCount;
    document.getElementById('itemsSoldTotal').textContent = stats.itemsSold;
    document.getElementById('totalTransactions').textContent = sales.length;
    
    // Update low stock alerts
    updateLowStockAlerts();
    
    // Update home product list
    updateHomeProductList();
    
    // Update daily summary
    updateDailySummary();
    
    // Update sales history
    updateSalesHistory();
}

// Low Stock Alerts Update
function updateLowStockAlerts() {
    const products = getProducts();
    const lowStockProducts = products.filter(p => p.quantity < 5);
    const lowStockList = document.getElementById('lowStockList');
    const alertsSection = document.getElementById('lowStockAlerts');
    
    if (lowStockProducts.length === 0) {
        lowStockList.innerHTML = `
            <p class="empty-state">
                <span class="english">All products well stocked</span>
                <span class="urdu">تمام مصنوعات اچھی طرح اسٹاک ہیں</span>
            </p>
        `;
        alertsSection.style.display = 'none';
        return;
    }
    
    alertsSection.style.display = 'block';
    
    lowStockList.innerHTML = lowStockProducts.map(product => {
        const isCritical = product.quantity === 0;
        const isWarning = product.quantity > 0 && product.quantity < 3;
        const alertClass = isCritical ? 'critical' : isWarning ? 'warning' : '';
        
        return `
            <div class="alert-item ${alertClass}">
                <div class="alert-icon">${isCritical ? '🚨' : '⚠️'}</div>
                <div class="alert-info">
                    <div class="alert-product-name">${product.name}</div>
                    <div class="alert-stock-level">
                        ${isCritical 
                            ? (currentLanguage === 'en' ? 'Out of stock!' : 'اسٹاک ختم!')
                            : (currentLanguage === 'en' ? `Only ${product.quantity} left` : `صرف ${product.quantity} باقی`)
                        }
                    </div>
                </div>
                <button class="alert-action" onclick="switchScreen('stockScreen')">
                    <span class="english">Restock</span>
                    <span class="urdu">اسٹاک کریں</span>
                </button>
            </div>
        `;
    }).join('');
}

// Home Product List Update
function updateHomeProductList() {
    const products = getProducts();
    
    if (products.length === 0) {
        homeProductList.innerHTML = `
            <p class="empty-state">
                <span class="english">No products yet. Add your first product!</span>
                <span class="urdu">ابھی کوئی مصنوعات نہیں۔ اپنی پہلی مصنوعات شامل کریں!</span>
            </p>
        `;
        return;
    }
    
    homeProductList.innerHTML = products.map(product => `
        <div class="home-product-item" data-id="${product.id}">
            <div class="home-product-info">
                <div class="home-product-name">${product.name}</div>
                <div class="home-product-details">
                    <div class="home-product-detail">
                        <span>📦</span>
                        <span>${product.quantity}</span>
                    </div>
                    <div class="home-product-detail">
                        <span>💰</span>
                        <span>Rs ${product.sellPrice}</span>
                    </div>
                </div>
            </div>
            <div class="home-product-actions">
                <button class="home-delete-btn" onclick="deleteProductFromHome('${product.id}')" title="${currentLanguage === 'en' ? 'Delete' : 'حذف کریں'}">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}

// Delete Product from Home
function deleteProductFromHome(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showToast(currentLanguage === 'en' ? 'Product not found' : 'مصنوعات نہیں ملی');
        return;
    }
    
    const message = currentLanguage === 'en'
        ? `Are you sure you want to delete "${product.name}"?`
        : `کیا آپ واقعی "${product.name}" کو حذف کرنا چاہتے ہیں؟`;
    
    showConfirmation(message, () => {
        // Use storage.js function to delete product by ID
        deleteProduct(productId);
        
        // Update UI immediately
        updateHomeProductList();
        updateDashboard();
        updateStockList();
        updateReports();
        
        showToast(currentLanguage === 'en' ? 'Product deleted ✓' : 'مصنوعات حذف ہو گئی ✓');
    });
}

// Daily Summary Update
function updateDailySummary() {
    const dateObj = new Date(selectedDate);
    const dateString = dateObj.toDateString();
    const dailyStats = getDailyStats(dateString);
    
    // Update daily stats cards
    document.getElementById('dailyRevenue').textContent = `Rs ${dailyStats.totalRevenue.toFixed(0)}`;
    document.getElementById('dailyProfit').textContent = `${dailyStats.netProfit >= 0 ? '+' : ''}Rs ${dailyStats.netProfit.toFixed(0)}`;
    document.getElementById('dailyTransactions').textContent = dailyStats.transactionCount;
    document.getElementById('dailyItemsSold').textContent = dailyStats.itemsSold;
    
    // Update profit color
    const profitElement = document.getElementById('dailyProfit');
    profitElement.style.color = dailyStats.netProfit >= 0 ? 'var(--success-color)' : 'var(--danger-color)';
    
    // Compare with previous day if today
    const today = new Date().toDateString();
    if (dateString === today) {
        const comparison = compareWithYesterday();
        
        // Revenue change
        const revenueChangeEl = document.getElementById('revenueChange');
        if (comparison.yesterday.totalRevenue > 0) {
            revenueChangeEl.textContent = `${comparison.isRevenueUp ? '↑' : '↓'} ${Math.abs(comparison.revenueChange)}%`;
            revenueChangeEl.className = 'stat-change ' + (comparison.isRevenueUp ? 'positive' : 'negative');
        } else {
            revenueChangeEl.textContent = '-';
            revenueChangeEl.className = 'stat-change neutral';
        }
        
        // Profit change
        const profitChangeEl = document.getElementById('profitChange');
        if (comparison.yesterday.netProfit !== 0) {
            profitChangeEl.textContent = `${comparison.isProfitUp ? '↑' : '↓'} ${Math.abs(comparison.profitChange)}%`;
            profitChangeEl.className = 'stat-change ' + (comparison.isProfitUp ? 'positive' : 'negative');
        } else {
            profitChangeEl.textContent = '-';
            profitChangeEl.className = 'stat-change neutral';
        }
    } else {
        // Hide comparison for non-today dates
        document.getElementById('revenueChange').textContent = '';
        document.getElementById('profitChange').textContent = '';
    }
}

// Sales History Update
function updateSalesHistory() {
    const dateObj = new Date(selectedDate);
    const dateString = dateObj.toDateString();
    const sales = getSalesByDate(dateString);
    const salesHistoryContainer = document.getElementById('salesHistory');
    
    // Update title based on selected date
    const today = new Date().toDateString();
    const historyTitle = document.getElementById('historyTitle');
    const historyTitleUrdu = document.getElementById('historyTitleUrdu');
    
    if (dateString === today) {
        historyTitle.textContent = "Today's Sales";
        historyTitleUrdu.textContent = 'آج کی فروخت';
    } else {
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });
        historyTitle.textContent = `Sales - ${formattedDate}`;
        historyTitleUrdu.textContent = `فروخت - ${formattedDate}`;
    }
    
    if (sales.length === 0) {
        salesHistoryContainer.innerHTML = `
            <p class="empty-state">
                <span class="english">No sales for this date</span>
                <span class="urdu">اس تاریخ کوئی فروخت نہیں</span>
            </p>
        `;
    } else {
        salesHistoryContainer.innerHTML = sales.slice().reverse().map(sale => {
            const margin = calculateMargin(sale.buyPrice, sale.sellPrice);
            const profit = margin.profit * sale.quantity;
            const time = new Date(sale.timestamp).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            return `
                <div class="sale-item ${margin.isProfit ? 'profit' : margin.isLoss ? 'loss' : ''}">
                    <div class="sale-info">
                        <div class="sale-name">${sale.productName}</div>
                        <div class="sale-qty">Qty: ${sale.quantity}</div>
                    </div>
                    <div class="sale-time">${time}</div>
                    <div class="sale-profit ${profit >= 0 ? 'positive' : 'negative'}">
                        ${profit >= 0 ? '+' : ''}Rs ${profit.toFixed(0)}
                    </div>
                </div>
            `;
        }).join('');
    }
}

// AI Insight Update
function updateAIInsight() {
    const insight = aiAdvisor.getRandomInsight();
    const aiMessage = document.getElementById('aiMessage');
    aiMessage.innerHTML = `
        <span class="english">${insight.english}</span>
        <span class="urdu">${insight.urdu}</span>
    `;
}

// Stock List Update
function updateStockList() {
    const products = getProducts();
    const stockListContainer = document.getElementById('stockList');
    
    let filteredProducts = products;
    
    if (currentFilter === 'profit') {
        filteredProducts = products.filter(p => {
            const margin = calculateMargin(p.buyPrice, p.sellPrice);
            return margin.isProfit;
        });
    } else if (currentFilter === 'loss') {
        filteredProducts = products.filter(p => {
            const margin = calculateMargin(p.buyPrice, p.sellPrice);
            return margin.isLoss;
        });
    }
    
    if (filteredProducts.length === 0) {
        stockListContainer.innerHTML = `
            <p class="empty-state">
                <span class="english">No products in stock</span>
                <span class="urdu">اسٹاک میں کوئی مصنوعات نہیں</span>
            </p>
        `;
        return;
    }
    
    stockListContainer.innerHTML = filteredProducts.map(product => {
        const margin = calculateMargin(product.buyPrice, product.sellPrice);
        const isLowStock = product.quantity < 5;
        
        return `
            <div class="stock-item" data-product-id="${product.id}">
                <div class="stock-header">
                    <div>
                        <div class="stock-name">${product.name}</div>
                        <span class="stock-category">${product.category}</span>
                    </div>
                    <span class="stock-badge ${margin.isProfit ? 'profit' : margin.isLoss ? 'loss' : ''}">
                        ${margin.isProfit ? 'Profit' : margin.isLoss ? 'Loss' : 'Break-even'}
                    </span>
                </div>
                <div class="stock-details">
                    <div class="stock-detail">
                        <div class="stock-detail-label">
                            <span class="english">Buy</span>
                            <span class="urdu">خرید</span>
                        </div>
                        <div class="stock-detail-value">Rs ${product.buyPrice}</div>
                    </div>
                    <div class="stock-detail">
                        <div class="stock-detail-label">
                            <span class="english">Sell</span>
                            <span class="urdu">فروخت</span>
                        </div>
                        <div class="stock-detail-value">Rs ${product.sellPrice}</div>
                    </div>
                    <div class="stock-detail">
                        <div class="stock-detail-label">
                            <span class="english">Stock</span>
                            <span class="urdu">اسٹاک</span>
                        </div>
                        <div class="stock-detail-value ${isLowStock ? 'stock-low' : ''}">${product.quantity}</div>
                    </div>
                </div>
                <div class="stock-actions">
                    <input type="number" 
                           class="sell-quantity" 
                           min="1" 
                           max="${product.quantity}" 
                           placeholder="Qty to sell"
                           data-product-id="${product.id}">
                    <button class="btn btn-primary btn-sm sell-btn" data-product-id="${product.id}">
                        <span class="english">Sell</span>
                        <span class="urdu">بیچیں</span>
                    </button>
                </div>
                <div class="stock-edit-actions">
                    <button class="btn btn-secondary btn-sm edit-btn" data-product-id="${product.id}">
                        <span class="english">Edit</span>
                        <span class="urdu">ترمیم</span>
                    </button>
                    <button class="btn btn-danger btn-sm delete-btn" data-product-id="${product.id}">
                        <span class="english">Delete</span>
                        <span class="urdu">حذف</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add event listeners for sell, edit, and delete buttons
    setupStockItemListeners();
}

function setupStockItemListeners() {
    // Sell buttons
    document.querySelectorAll('.sell-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.productId;
            const input = document.querySelector(`.sell-quantity[data-product-id="${productId}"]`);
            const quantity = parseInt(input.value);
            
            if (quantity && quantity > 0) {
                sellProduct(productId, quantity);
            } else {
                showToast(currentLanguage === 'en' ? 'Please enter quantity' : 'مقدار درج کریں');
            }
        });
    });
    
    // Edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.productId;
            openEditModal(productId);
        });
    });
    
    // Delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.productId;
            openDeleteModal(productId);
        });
    });
}

// Sell Product
function sellProduct(productId, quantity) {
    const product = getProductById(productId);
    
    if (!product) {
        showToast(currentLanguage === 'en' ? 'Product not found' : 'مصنوعات نہیں ملا');
        return;
    }
    
    if (quantity > product.quantity) {
        showToast(currentLanguage === 'en' ? 'Not enough stock' : 'کافی اسٹاک نہیں');
        return;
    }
    
    // Create sale record
    const sale = {
        productName: product.name,
        buyPrice: product.buyPrice,
        sellPrice: product.sellPrice,
        quantity: quantity
    };
    
    addSale(sale);
    
    // Update product quantity
    updateProduct(productId, { quantity: product.quantity - quantity });
    
    // If quantity reaches 0, delete the product
    const updatedProduct = getProductById(productId);
    if (updatedProduct && updatedProduct.quantity === 0) {
        deleteProduct(productId);
    }
    
    showToast(currentLanguage === 'en' ? 'Sale recorded ✓' : 'فروخت ریکارڈ ہو گئی ✓');
    updateStockList();
    updateDashboard();
}

// Open Edit Modal
function openEditModal(productId) {
    const product = getProductById(productId);
    
    if (!product) {
        showToast(currentLanguage === 'en' ? 'Product not found' : 'مصنوعات نہیں ملا');
        return;
    }
    
    // Populate form with current product data
    document.getElementById('editProductId').value = product.id;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductCategory').value = product.category;
    document.getElementById('editBuyPrice').value = product.buyPrice;
    document.getElementById('editSellPrice').value = product.sellPrice;
    document.getElementById('editQuantity').value = product.quantity;
    
    // Show modal
    editModal.classList.remove('hidden');
}

// Open Delete Modal
function openDeleteModal(productId) {
    const product = getProductById(productId);
    
    if (!product) {
        showToast(currentLanguage === 'en' ? 'Product not found' : 'مصنوعات نہیں ملا');
        return;
    }
    
    productToDelete = productId;
    document.getElementById('deleteProductName').textContent = product.name;
    
    // Show modal
    deleteModal.classList.remove('hidden');
}

// Reports Update
function updateReports() {
    const stats = calculateBusinessStats();
    
    document.getElementById('totalInvested').textContent = `Rs ${stats.totalInvested.toFixed(0)}`;
    document.getElementById('totalEarned').textContent = `Rs ${stats.totalSalesRevenue.toFixed(0)}`;
    
    const netElement = document.getElementById('netProfitLoss');
    netElement.textContent = `${stats.netProfitLoss >= 0 ? '+' : ''}Rs ${stats.netProfitLoss.toFixed(0)}`;
    netElement.classList.remove('positive', 'negative');
    if (stats.netProfitLoss > 0) {
        netElement.classList.add('positive');
    } else if (stats.netProfitLoss < 0) {
        netElement.classList.add('negative');
    }
    
    document.getElementById('itemsSold').textContent = stats.itemsSold;
    
    // Update Weekly Summary
    updateWeeklySummary();
    
    // Update AI Analysis
    document.getElementById('aiAnalysis').innerHTML = aiAdvisor.getFullAnalysis();
    
    // Draw chart
    drawProfitChart();
}

// Weekly Summary Update
function updateWeeklySummary() {
    const weeklyData = getDailySalesSummary(7);
    const weeklySummaryContainer = document.getElementById('weeklySummary');
    
    if (weeklyData.length === 0) {
        weeklySummaryContainer.innerHTML = `
            <p class="empty-state">
                <span class="english">No sales data available</span>
                <span class="urdu">کوئی فروخت کا ڈیٹا دستیاب نہیں</span>
            </p>
        `;
        return;
    }
    
    weeklySummaryContainer.innerHTML = weeklyData.map(day => {
        const netProfit = day.totalProfit - day.totalLoss;
        const valueClass = netProfit > 0 ? 'positive' : netProfit < 0 ? 'negative' : 'neutral';
        const isToday = day.date === new Date().toDateString();
        
        return `
            <div class="weekly-day-item ${isToday ? 'today' : ''}">
                <div class="weekly-day-info">
                    <div class="weekly-day-date">
                        ${isToday ? 'Today' : day.formattedDate}
                        ${isToday ? '<span class="english"> (Today)</span><span class="urdu"> (آج)</span>' : ''}
                    </div>
                    <div class="weekly-day-stats">
                        ${day.transactionCount} ${day.transactionCount === 1 ? 'sale' : 'sales'} • ${day.itemsSold} items
                    </div>
                </div>
                <div class="weekly-day-value ${valueClass}">
                    ${netProfit >= 0 ? '+' : ''}Rs ${netProfit.toFixed(0)}
                </div>
            </div>
        `;
    }).join('');
}

// Draw Profit Chart
function drawProfitChart() {
    const canvas = document.getElementById('profitChart');
    const ctx = canvas.getContext('2d');
    const profitByProduct = getProfitByProduct();
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const products = Object.entries(profitByProduct);
    
    if (products.length === 0) {
        ctx.fillStyle = '#6b7280';
        ctx.font = '14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
            currentLanguage === 'en' ? 'No sales data yet' : 'ابھی کوئی فروخت کا ڈیٹا نہیں',
            canvas.width / 2,
            canvas.height / 2
        );
        return;
    }
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 200;
    
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    
    // Find max value for scaling
    const maxValue = Math.max(...products.map(([, value]) => Math.abs(value)));
    const scale = maxValue > 0 ? chartHeight / maxValue : 1;
    
    const barWidth = Math.min(60, chartWidth / products.length - 10);
    const gap = (chartWidth - barWidth * products.length) / (products.length + 1);
    
    // Draw bars
    products.forEach(([name, value], index) => {
        const x = padding + gap + index * (barWidth + gap);
        const barHeight = Math.abs(value) * scale;
        const y = padding + chartHeight - barHeight;
        
        // Color based on profit/loss
        ctx.fillStyle = value >= 0 ? '#10b981' : '#dc2626';
        
        // Draw bar
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Draw value
        ctx.fillStyle = '#1f2937';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Rs ${value.toFixed(0)}`, x + barWidth / 2, y - 5);
        
        // Draw product name (truncated)
        ctx.fillStyle = '#6b7280';
        ctx.font = '10px sans-serif';
        const displayName = name.length > 8 ? name.substring(0, 8) + '...' : name;
        ctx.fillText(displayName, x + barWidth / 2, canvas.height - padding + 15);
    });
    
    // Draw axis lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
}

// Toast Notification
function showToast(message) {
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);

// Redraw chart on window resize
window.addEventListener('resize', () => {
    if (currentScreen === 'reportScreen') {
        drawProfitChart();
    }
});
