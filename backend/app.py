from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    # Example condition: must be a student email
    if email and email.endswith("@student.edu"):
        return jsonify({"status": "success"})
    return jsonify({"status": "error"})

@app.route('/upload', methods=['POST'])
def upload():
    data = request.get_json()
    image_data = data.get('image')
    # In production: decode base64, save, and run facial recognition
    return jsonify({"status": "received", "length": len(image_data)})

if __name__ == '__main__':
    app.run(debug=True)
