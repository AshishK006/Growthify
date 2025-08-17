async function generateAIExplanation() {
    const aiExplanation = document.getElementById('ai-explanation');
    aiExplanation.innerHTML = "🔄 Analyzing... Please wait.";

    try {
        const response = await fetch('http://127.0.0.1:5000/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: "Analyze the financial graphs and explain only the key insights without using any numbers." }) 
        });

        const result = await response.json();
        
        // Display AI explanation
        aiExplanation.innerHTML = `
            <h3>📊 Revenue vs Expenses:</h3>
            <p>${result.explanation.split('\n')[0]}</p>

            <h3>📈 Profit Distribution:</h3>
            <p>${result.explanation.split('\n')[1]}</p>
        `;
    } catch (error) {
        aiExplanation.innerHTML = "⚠️ Error: Unable to generate explanation.";
        console.error(error);
    }
}

function generateAIAnalysis() {
    const loading = document.getElementById('loading');
    const aiResult = document.getElementById('ai-result');
    const analyzeBtn = document.querySelector('.analyze-btn');
    
    loading.style.display = 'block';
    analyzeBtn.disabled = true;
    aiResult.innerHTML = '';

    try {
        const data = window.salesData;
        if (!data) throw new Error('Please upload sales data first');

        const insights = generateBusinessInsights(data);
        aiResult.innerHTML = insights;
    } catch (error) {
        aiResult.innerHTML = `<div class="error-message">${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
        analyzeBtn.disabled = false;
    }
}

function generateBusinessInsights(data) {
    const totalSales = data.reduce((sum, row) => sum + row.Sales, 0);
    const monthlyData = analyzeMonthlyData(data);
    const productData = analyzeProductData(data);
    
    return `
        <div class="insights-container">
            <div class="insight-section">
                <h3>🎯 Key Business Insights</h3>
                <ul>
                    <li>Total Revenue: ₹${totalSales.toLocaleString('en-IN')}</li>
                    <li>Best Performing Month: ${monthlyData.bestMonth}</li>
                    <li>Top Product: ${productData.topProduct}</li>
                    <li>Growth Rate: ${monthlyData.growthRate}%</li>
                </ul>
            </div>

            <div class="insight-section">
                <h3>💡 Strategic Recommendations</h3>
                <ul>
                    <li>Inventory Management: ${generateInventoryTips(productData)}</li>
                    <li>Pricing Strategy: ${generatePricingTips(monthlyData)}</li>
                    <li>Marketing Focus: ${generateMarketingTips(monthlyData, productData)}</li>
                    <li>Growth Opportunities: ${generateGrowthTips(data)}</li>
                </ul>
            </div>

            <div class="insight-section">
                <h3>⚠️ Risk Analysis</h3>
                <ul>
                    <li>Market Volatility: ${analyzeMarketRisks(monthlyData)}</li>
                    <li>Product Performance: ${analyzeProductRisks(productData)}</li>
                    <li>Seasonal Patterns: ${analyzeSeasonalRisks(monthlyData)}</li>
                </ul>
            </div>

            <div class="insight-section">
                <h3>📈 Action Items</h3>
                <ul>
                    <li>Short-term: ${generateShortTermActions(data)}</li>
                    <li>Medium-term: ${generateMediumTermActions(data)}</li>
                    <li>Long-term: ${generateLongTermActions(data)}</li>
                </ul>
            </div>
        </div>
    `;
}

// Analysis Helper Functions
function analyzeMonthlyData(data) {
    const monthlyTotals = {};
    data.forEach(row => {
        monthlyTotals[row.Month] = (monthlyTotals[row.Month] || 0) + row.Sales;
    });
    
    const sortedMonths = Object.entries(monthlyTotals).sort((a, b) => b[1] - a[1]);
    const bestMonth = sortedMonths[0][0];
    const growthRate = calculateGrowthRate(Object.values(monthlyTotals));
    
    return { bestMonth, growthRate, monthlyTotals };
}

function analyzeProductData(data) {
    const productTotals = {};
    data.forEach(row => {
        productTotals[row.Product] = (productTotals[row.Product] || 0) + row.Sales;
    });
    
    const sortedProducts = Object.entries(productTotals).sort((a, b) => b[1] - a[1]);
    const topProduct = sortedProducts[0][0];
    
    return { topProduct, productTotals };
}

// Recommendation Generators
function generateInventoryTips(productData) {
    return `Focus on maintaining optimal stock levels for ${productData.topProduct} while reducing inventory for lower-performing products`;
}

function generatePricingTips(monthlyData) {
    return `Implement dynamic pricing strategy based on seasonal demand patterns, with premium pricing during ${monthlyData.bestMonth}`;
}

function generateMarketingTips(monthlyData, productData) {
    return `Increase marketing spend for ${productData.topProduct} and plan promotional campaigns before ${monthlyData.bestMonth}`;
}

function generateGrowthTips(data) {
    return `Explore market expansion opportunities and consider new product lines based on current performance trends`;
}

// Risk Analysis Functions
function analyzeMarketRisks(monthlyData) {
    return `Monitor market fluctuations, especially during seasonal transitions`;
}

function analyzeProductRisks(productData) {
    return `Diversify product portfolio to reduce dependency on ${productData.topProduct}`;
}

function analyzeSeasonalRisks(monthlyData) {
    return `Prepare contingency plans for off-peak seasons`;
}

// Action Item Generators
function generateShortTermActions(data) {
    return `Optimize inventory levels and implement immediate pricing adjustments`;
}

function generateMediumTermActions(data) {
    return `Develop new marketing campaigns and expand product lines`;
}

function generateLongTermActions(data) {
    return `Invest in market expansion and strengthen customer loyalty programs`;
}

// Utility Functions
function calculateGrowthRate(values) {
    const first = values[0];
    const last = values[values.length - 1];
    return ((last - first) / first * 100).toFixed(2);
}

// Helper function to format AI response
function formatAIResponse(response) {
    return response
        .split('\n')
        .map(line => {
            if (line.trim().startsWith('-')) {
                return `<li>${line.trim().substring(1)}</li>`;
            } else if (line.trim().length > 0) {
                return `<h4>${line}</h4>`;
            }
            return '';
        })
        .join('');
}

// Add this CSS to your style.css or in a style tag
const styles = `
    .ai-insights-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
    }

    .ai-section {
        background: #2a2a2a;
        border-radius: 12px;
        padding: 25px;
        margin-bottom: 30px;
    }

    .ai-content {
        color: #fff;
    }

    .ai-content h4 {
        color: #4DD0E1;
        margin: 20px 0 10px;
    }

    .ai-content li {
        margin: 10px 0;
        line-height: 1.6;
    }

    .metrics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-top: 30px;
    }

    .metric-card {
        background: #2a2a2a;
        border-radius: 12px;
        padding: 20px;
    }

    .metric-card h3 {
        color: #4DD0E1;
        margin-bottom: 15px;
    }
`;

// Add styles to document
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

// Add supporting analysis functions here...
