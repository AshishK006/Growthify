from transformers import AutoModelForCausalLM, AutoTokenizer
import json
import http.server
import socketserver

# Load Mistral AI model
model_name = "mistralai/Mistral-7B-Instruct"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(model_name, torch_dtype="auto", device_map="cpu")

class FinanceHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/generate':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data.decode('utf-8'))
            
            # Enhanced prompt with data context
            prompt = f"""
            Analyze this business data and provide specific, actionable insights:

            Revenue Trends: {data['data']['revenue']}
            Product Performance: {data['data']['products']}
            Market Trends: {data['data']['trends']}
            Initial Insights: {data['initialInsights']}

            Provide:
            1. Key Business Insights
            2. Strategic Recommendations
            3. Growth Opportunities
            4. Risk Mitigation Strategies

            Format the response with clear sections and bullet points.
            """

            # Generate AI response with Mistral
            inputs = tokenizer(prompt, return_tensors="pt").to("cpu")
            output = model.generate(**inputs, max_length=500)
            explanation = tokenizer.decode(output[0], skip_special_tokens=True)

            # Send response
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = json.dumps({'explanation': explanation})
            self.wfile.write(response.encode())
            return

if __name__ == '__main__':
    PORT = 8000
    with socketserver.TCPServer(("", PORT), FinanceHandler) as httpd:
        print(f"Serving at port {PORT}")
        httpd.serve_forever()
