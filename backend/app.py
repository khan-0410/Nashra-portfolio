from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

# MongoDB Connection
client = MongoClient("mongodb://localhost:27017/")
db = client["portfolioDB"]
contacts = db["contacts"]

@app.route("/")
def home():
    return "Backend Running Successfully"

@app.route("/contact", methods=["POST"])
def contact():

    data = request.json

    contacts.insert_one({
        "name": data["name"],
        "email": data["email"],
        "message": data["message"]
    })

    return jsonify({
        "message": "Contact Saved Successfully"
    })

if __name__ == "__main__":
    app.run(debug=True)