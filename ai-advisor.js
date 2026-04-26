// AI Advisor - Business intelligence and insights

class AIAdvisor {
    constructor() {
        this.insights = [];
    }

    // Generate insights based on business data
    generateInsights() {
        const products = getProducts();
        const sales = getSales();
        const stats = calculateBusinessStats();
        const profitByProduct = getProfitByProduct();

        this.insights = [];

        // Insight 1: Best margin product
        if (products.length > 0) {
            let bestMarginProduct = null;
            let bestMargin = -Infinity;

            products.forEach(product => {
                const margin = calculateMargin(product.buyPrice, product.sellPrice);
                if (margin.isProfit && margin.marginPercent > bestMargin) {
                    bestMargin = margin.marginPercent;
                    bestMarginProduct = product;
                }
            });

            if (bestMarginProduct) {
                this.insights.push({
                    type: 'success',
                    english: `Your best margin product is "${bestMarginProduct.name}" with ${bestMargin.toFixed(1)}% profit. Consider increasing its stock.`,
                    urdu: `"${bestMarginProduct.name}" آپ کا بہترین منافع والا مصنوعات ہے جس میں ${bestMargin.toFixed(1)}% منافع ہے۔ اس کا اسٹاک بڑھانے پر غور کریں۔`
                });
            }
        }

        // Insight 2: Loss warning
        const lossProducts = products.filter(p => {
            const margin = calculateMargin(p.buyPrice, p.sellPrice);
            return margin.isLoss;
        });

        if (lossProducts.length > 0) {
            const lossProductNames = lossProducts.map(p => p.name).join(', ');
            this.insights.push({
                type: 'warning',
                english: `You're selling at a loss on: ${lossProductNames}. Increase sell prices to improve profitability.`,
                urdu: `آپ نقصان پر فروخت کر رہے ہیں: ${lossProductNames}۔ منافع بہتر بنانے کے لیے فروخت کی قیمت بڑھائیں۔`
            });
        }

        // Insight 3: Low stock warning
        const lowStockProducts = products.filter(p => p.quantity < 5);
        if (lowStockProducts.length > 0) {
            const lowStockNames = lowStockProducts.map(p => p.name).join(', ');
            this.insights.push({
                type: 'warning',
                english: `Low stock alert: ${lowStockNames} (less than 5 items). Restock soon!`,
                urdu: `کم اسٹاک الرٹ: ${lowStockNames} (5 سے کم آئٹمز)۔ جلدی ری اسٹاک کریں!`
            });
        }

        // Insight 4: Motivational (when profit is positive)
        if (stats.totalProfit > 0) {
            this.insights.push({
                type: 'success',
                english: `Great job! You've made Rs ${stats.totalProfit.toFixed(0)} in profit. Keep up the good work! 🎉`,
                urdu: `شاباش! آپ نے Rs ${stats.totalProfit.toFixed(0)} کا منافع کما لیا ہے۔ اچھا کام جاری رکھیں! 🎉`
            });
        }

        // Insight 5: Break-even alert
        if (stats.totalProfit === 0 && stats.totalLoss === 0 && products.length > 0) {
            this.insights.push({
                type: 'info',
                english: `You're at break-even. Try to optimize your pricing strategy for better margins.`,
                urdu: `آپ بریک ایون پر ہیں۔ بہتر مارجن کے لیے اپنی قیمتوں کی حکمت عملی کو بہتر بنائیں۔`
            });
        }

        // Insight 6: Sales velocity (based on recent sales)
        if (sales.length > 0) {
            const recentSales = sales.slice(-10);
            const totalRecentQty = recentSales.reduce((sum, s) => sum + s.quantity, 0);
            
            if (totalRecentQty > 20) {
                this.insights.push({
                    type: 'success',
                    english: `High sales activity detected! Your business is performing well. Consider expanding inventory.`,
                    urdu: `زیادہ فروخت کی سرگرمی پائی گئی! آپ کا کاروبار اچھا کارکردگی دے رہا ہے۔ انوینٹری بڑھانے پر غور کریں۔`
                });
            }
        }

        // Insight 7: Top selling product
        if (sales.length > 0) {
            const salesByProduct = {};
            sales.forEach(sale => {
                if (!salesByProduct[sale.productName]) {
                    salesByProduct[sale.productName] = 0;
                }
                salesByProduct[sale.productName] += sale.quantity;
            });

            const topProduct = Object.entries(salesByProduct)
                .sort((a, b) => b[1] - a[1])[0];

            if (topProduct) {
                this.insights.push({
                    type: 'info',
                    english: `"${topProduct[0]}" is your best-selling product with ${topProduct[1]} units sold.`,
                    urdu: `"${topProduct[0]}" آپ کا سب سے زیادہ فروخت ہونے والا مصنوعات ہے جس میں ${topProduct[1]} یونٹس فروخت ہوئے ہیں۔`
                });
            }
        }

        // Insight 8: Investment advice
        if (stats.totalInvested > 0 && stats.totalSalesRevenue > 0) {
            const roi = ((stats.netProfitLoss / stats.totalInvested) * 100).toFixed(1);
            if (parseFloat(roi) > 20) {
                this.insights.push({
                    type: 'success',
                    english: `Excellent ROI of ${roi}%! Your investment strategy is working very well.`,
                    urdu: `شاندار ROI ${roi}%! آپ کی سرمایہ کاری کی حکمت عملی بہت اچھی طرح کام کر رہی ہے۔`
                });
            } else if (parseFloat(roi) < 0) {
                this.insights.push({
                    type: 'warning',
                    english: `Negative ROI of ${roi}%. Review your pricing and costs to improve profitability.`,
                    urdu: `منفی ROI ${roi}%۔ منافع بہتر بنانے کے لیے اپنی قیمتوں اور اخراجات کا جائزہ لیں۔`
                });
            }
        }

        // Insight 9: Category performance
        if (products.length > 0) {
            const categoryMargins = {};
            products.forEach(product => {
                if (!categoryMargins[product.category]) {
                    categoryMargins[product.category] = { total: 0, count: 0 };
                }
                const margin = calculateMargin(product.buyPrice, product.sellPrice);
                categoryMargins[product.category].total += margin.marginPercent;
                categoryMargins[product.category].count += 1;
            });

            const categoryAverages = Object.entries(categoryMargins).map(([cat, data]) => ({
                category: cat,
                avg: data.total / data.count
            })).sort((a, b) => b.avg - a.avg);

            if (categoryAverages.length > 0) {
                const bestCategory = categoryAverages[0];
                this.insights.push({
                    type: 'info',
                    english: `"${bestCategory.category}" category has the best average margin at ${bestCategory.avg.toFixed(1)}%.`,
                    urdu: `"${bestCategory.category}" زمرے میں اوسط مارجن سب سے بہتر ہے جو ${bestCategory.avg.toFixed(1)}% ہے۔`
                });
            }
        }

        // Insight 10: General advice for new users
        if (products.length === 0) {
            this.insights.push({
                type: 'info',
                english: `Start by adding products to track your inventory. The AI will provide personalized insights as you grow!`,
                urdu: `اپنی انوینٹری ٹریک کرنے کے لیے مصنوعات شامل کرنا شروع کریں۔ جیسے جیسے آپ بڑھیں گے، AI ذاتی مشورے فراہم کرے گا!`
            });
        }

        return this.insights;
    }

    // Get a random insight for the home screen
    getRandomInsight() {
        const insights = this.generateInsights();
        if (insights.length === 0) {
            return {
                english: 'Add products to get AI insights!',
                urdu: 'AI مشورے حاصل کرنے کے لیے مصنوعات شامل کریں!'
            };
        }
        return insights[Math.floor(Math.random() * insights.length)];
    }

    // Get full analysis for reports page
    getFullAnalysis() {
        const insights = this.generateInsights();
        const stats = calculateBusinessStats();

        let analysisHTML = '<ul>';
        insights.forEach(insight => {
            const icon = this.getIconForType(insight.type);
            analysisHTML += `<li>${icon} <span class="english">${insight.english}</span><span class="urdu">${insight.urdu}</span></li>`;
        });
        analysisHTML += '</ul>';

        // Add summary
        analysisHTML += `<div class="analysis-summary" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">`;
        analysisHTML += `<p><strong><span class="english">Summary:</span><span class="urdu">خلاصہ:</span></strong> `;
        analysisHTML += `<span class="english">You have ${stats.stockCount} products in stock with total investment of Rs ${stats.totalInvested.toFixed(0)}. `;
        
        if (stats.netProfitLoss > 0) {
            analysisHTML += `Your business is profitable with net earnings of Rs ${stats.netProfitLoss.toFixed(0)}.`;
        } else if (stats.netProfitLoss < 0) {
            analysisHTML += `Your business is currently at a net loss of Rs ${Math.abs(stats.netProfitLoss).toFixed(0)}.`;
        } else {
            analysisHTML += `Your business is at break-even point.`;
        }
        analysisHTML += `</span>`;
        
        analysisHTML += `<span class="urdu">آپ کے پاس ${stats.stockCount} مصنوعات اسٹاک میں ہیں جن کی کل سرمایہ کاری Rs ${stats.totalInvested.toFixed(0)} ہے۔ `;
        
        if (stats.netProfitLoss > 0) {
            analysisHTML += `آپ کا کاروبار منافع بخش ہے جس کی خالص آمدنی Rs ${stats.netProfitLoss.toFixed(0)} ہے۔`;
        } else if (stats.netProfitLoss < 0) {
            analysisHTML += `آپ کا کاروبار فی الحال Rs ${Math.abs(stats.netProfitLoss).toFixed(0)} کا خالص نقصان ہے۔`;
        } else {
            analysisHTML += `آپ کا کاروبار بریک ایون پوائنٹ پر ہے۔`;
        }
        analysisHTML += `</span></p></div>`;

        return analysisHTML;
    }

    getIconForType(type) {
        switch (type) {
            case 'success':
                return '✅';
            case 'warning':
                return '⚠️';
            case 'info':
                return 'ℹ️';
            default:
                return '💡';
        }
    }
}

// Initialize AI Advisor
const aiAdvisor = new AIAdvisor();
