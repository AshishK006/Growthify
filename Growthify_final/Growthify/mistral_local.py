from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

def analyze_revenue_trends(revenue_data):
    if not revenue_data:
        return []
    
    trends = []
    total = revenue_data.get('total', 0)
    monthly = revenue_data.get('monthly', {})
    
    if total > 0:
        trends.append(f"Total revenue is ₹{total:,.2f}")
        if monthly.get('average'):
            trends.append(f"Average monthly revenue: ₹{monthly['average']:,.2f}")
    
    return trends

def analyze_product_performance(products):
    if not products:
        return []
    
    insights = []
    for product in products[:3]:  # Top 3 products
        insights.append(f"Product '{product.get('name', '')}' shows {product.get('growth', 0)}% growth")
    
    return insights

def generate_recommendations(data):
    recommendations = [
        "Optimize inventory levels based on seasonal demand patterns",
        "Implement dynamic pricing strategy for top-performing products",
        "Develop targeted marketing campaigns for growth products",
        "Focus on customer retention through loyalty programs",
        "Expand product lines in high-growth categories"
    ]
    return recommendations

@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        data = request.json
        
        insights = {
            'revenue_insights': analyze_revenue_trends(data.get('revenue', {})),
            'product_insights': analyze_product_performance(data.get('products', [])),
            'recommendations': generate_recommendations(data)
        }
        
        response = {
            'status': 'success',
            'insights': insights,
            'timestamp': datetime.now().isoformat()
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

if __name__ == '__main__':
    app.run(port=5000, debug=True)
