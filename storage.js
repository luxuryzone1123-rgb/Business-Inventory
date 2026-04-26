// Storage utilities for localStorage management

const STORAGE_KEYS = {
    PRODUCTS: 'business_products',
    SALES: 'business_sales',
    LANGUAGE: 'business_language'
};

// Initialize storage with empty arrays if not exists
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SALES)) {
        localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LANGUAGE)) {
        localStorage.setItem(STORAGE_KEYS.LANGUAGE, 'en');
    }
}

// Get all products
function getProducts() {
    const products = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return products ? JSON.parse(products) : [];
}

// Save products
function saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

// Add a new product
function addProduct(product) {
    const products = getProducts();
    product.id = Date.now().toString();
    product.createdAt = new Date().toISOString();
    products.push(product);
    saveProducts(products);
    return product;
}

// Update a product
function updateProduct(productId, updates) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
        products[index] = { ...products[index], ...updates };
        saveProducts(products);
        return products[index];
    }
    return null;
}

// Delete a product
function deleteProduct(productId) {
    const products = getProducts();
    const filtered = products.filter(p => p.id !== productId);
    saveProducts(filtered);
}

// Get product by ID
function getProductById(productId) {
    const products = getProducts();
    return products.find(p => p.id === productId);
}

// Get all sales
function getSales() {
    const sales = localStorage.getItem(STORAGE_KEYS.SALES);
    return sales ? JSON.parse(sales) : [];
}

// Save sales
function saveSales(sales) {
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
}

// Add a new sale
function addSale(sale) {
    const sales = getSales();
    sale.id = Date.now().toString();
    sale.timestamp = new Date().toISOString();
    sales.push(sale);
    saveSales(sales);
    return sale;
}

// Get today's sales
function getTodaySales() {
    const sales = getSales();
    const today = new Date().toDateString();
    return sales.filter(sale => new Date(sale.timestamp).toDateString() === today);
}

// Get sales for a specific date
function getSalesByDate(dateString) {
    const sales = getSales();
    return sales.filter(sale => new Date(sale.timestamp).toDateString() === dateString);
}

// Get sales for a date range
function getSalesByDateRange(startDate, endDate) {
    const sales = getSales();
    const start = new Date(startDate).setHours(0, 0, 0, 0);
    const end = new Date(endDate).setHours(23, 59, 59, 999);
    return sales.filter(sale => {
        const saleDate = new Date(sale.timestamp).getTime();
        return saleDate >= start && saleDate <= end;
    });
}

// Get daily sales summary for the last N days
function getDailySalesSummary(days = 7) {
    const sales = getSales();
    const dailyData = {};
    
    // Initialize last N days
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateString = date.toDateString();
        dailyData[dateString] = {
            date: dateString,
            formattedDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            sales: [],
            totalRevenue: 0,
            totalProfit: 0,
            totalLoss: 0,
            itemsSold: 0,
            transactionCount: 0
        };
    }
    
    // Populate with sales data
    sales.forEach(sale => {
        const saleDate = new Date(sale.timestamp).toDateString();
        if (dailyData[saleDate]) {
            const margin = calculateMargin(sale.buyPrice, sale.sellPrice);
            const profit = margin.profit * sale.quantity;
            const revenue = sale.sellPrice * sale.quantity;
            
            dailyData[saleDate].sales.push(sale);
            dailyData[saleDate].totalRevenue += revenue;
            dailyData[saleDate].itemsSold += sale.quantity;
            dailyData[saleDate].transactionCount += 1;
            
            if (margin.isProfit) {
                dailyData[saleDate].totalProfit += profit;
            } else if (margin.isLoss) {
                dailyData[saleDate].totalLoss += Math.abs(profit);
            }
        }
    });
    
    return Object.values(dailyData);
}

// Get daily statistics for a specific date
function getDailyStats(dateString) {
    const sales = getSalesByDate(dateString);
    
    let totalRevenue = 0;
    let totalProfit = 0;
    let totalLoss = 0;
    let itemsSold = 0;
    let transactionCount = sales.length;
    
    sales.forEach(sale => {
        const margin = calculateMargin(sale.buyPrice, sale.sellPrice);
        const profit = margin.profit * sale.quantity;
        const revenue = sale.sellPrice * sale.quantity;
        
        totalRevenue += revenue;
        itemsSold += sale.quantity;
        
        if (margin.isProfit) {
            totalProfit += profit;
        } else if (margin.isLoss) {
            totalLoss += Math.abs(profit);
        }
    });
    
    return {
        date: dateString,
        totalRevenue,
        totalProfit,
        totalLoss,
        netProfit: totalProfit - totalLoss,
        itemsSold,
        transactionCount,
        averageSaleValue: transactionCount > 0 ? totalRevenue / transactionCount : 0
    };
}

// Get all unique dates with sales
function getSalesDates() {
    const sales = getSales();
    const dates = new Set();
    sales.forEach(sale => {
        dates.add(new Date(sale.timestamp).toDateString());
    });
    return Array.from(dates).sort((a, b) => new Date(b) - new Date(a));
}

// Compare today's sales with yesterday
function compareWithYesterday() {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const todayStats = getDailyStats(today.toDateString());
    const yesterdayStats = getDailyStats(yesterday.toDateString());
    
    const revenueChange = yesterdayStats.totalRevenue > 0 
        ? ((todayStats.totalRevenue - yesterdayStats.totalRevenue) / yesterdayStats.totalRevenue * 100).toFixed(1)
        : 0;
    
    const profitChange = yesterdayStats.netProfit > 0 
        ? ((todayStats.netProfit - yesterdayStats.netProfit) / Math.abs(yesterdayStats.netProfit) * 100).toFixed(1)
        : 0;
    
    return {
        today: todayStats,
        yesterday: yesterdayStats,
        revenueChange: parseFloat(revenueChange),
        profitChange: parseFloat(profitChange),
        isRevenueUp: todayStats.totalRevenue >= yesterdayStats.totalRevenue,
        isProfitUp: todayStats.netProfit >= yesterdayStats.netProfit
    };
}

// Get language preference
function getLanguage() {
    return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'en';
}

// Set language preference
function setLanguage(lang) {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
}

// Calculate profit/loss for a product
function calculateMargin(buyPrice, sellPrice) {
    const profit = sellPrice - buyPrice;
    const marginPercent = buyPrice > 0 ? ((profit / buyPrice) * 100).toFixed(2) : 0;
    return {
        profit,
        marginPercent: parseFloat(marginPercent),
        isProfit: profit > 0,
        isLoss: profit < 0,
        isBreakEven: profit === 0
    };
}

// Calculate business statistics
function calculateBusinessStats() {
    const products = getProducts();
    const sales = getSales();

    let totalProfit = 0;
    let totalLoss = 0;
    let totalSalesRevenue = 0;
    let totalInvested = 0;
    let itemsSold = 0;

    // Calculate from products
    products.forEach(product => {
        totalInvested += product.buyPrice * product.quantity;
    });

    // Calculate from sales
    sales.forEach(sale => {
        const margin = calculateMargin(sale.buyPrice, sale.sellPrice);
        const profit = margin.profit * sale.quantity;
        const revenue = sale.sellPrice * sale.quantity;

        totalSalesRevenue += revenue;
        itemsSold += sale.quantity;

        if (margin.isProfit) {
            totalProfit += profit;
        } else if (margin.isLoss) {
            totalLoss += Math.abs(profit);
        }
    });

    const netProfitLoss = totalProfit - totalLoss;

    return {
        totalProfit,
        totalLoss,
        totalSalesRevenue,
        totalInvested,
        itemsSold,
        netProfitLoss,
        stockCount: products.length
    };
}

// Get profit by product for chart
function getProfitByProduct() {
    const sales = getSales();
    const profitByProduct = {};

    sales.forEach(sale => {
        const margin = calculateMargin(sale.buyPrice, sale.sellPrice);
        const profit = margin.profit * sale.quantity;

        if (!profitByProduct[sale.productName]) {
            profitByProduct[sale.productName] = 0;
        }
        profitByProduct[sale.productName] += profit;
    });

    return profitByProduct;
}

// Clear all data (for testing)
function clearAllData() {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.SALES);
    initializeStorage();
}

// Initialize on load
initializeStorage();
