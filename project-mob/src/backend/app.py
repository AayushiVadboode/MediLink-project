from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # CORS allow for frontend

# ✅ Stores data (tumhare diye huye naam + dummy stock status)
stores = [
    {
        "name": "Choubitker Pharmacy",
        "location": "Near Krishi Anusandhan Kendra, Chandangaon, Chhindwara",
        "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "8:00 AM – 11:00 PM",
        "notes": "Reliable, likely home delivery",
        "stock": {"Paracetamol": True, "Dolo650": True, "Cough Syrup": False}
    },
    {
        "name": "Gurunanak Pharmacy",
        "location": "Adarsh Nagar, near Gogia Hospital, Chhindwara",
         "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "Open 24 hours",
        "notes": "Best for emergencies, always open",
        "stock": {"Paracetamol": True, "Dolo650": True, "Cough Syrup": True}
    },
    {
        "name": "Lalit Medical",
        "location": "Old Parasia Naka, Parasia Road, Chhindwara",
        "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "8:00 AM – 9:00 PM",
        "notes": "Daytime operations",
        "stock": {"Paracetamol": False, "Dolo650": True, "Cough Syrup": True}
    },
    {
        "name": "Radha Swami Medical Store",
        "location": "Chandangaon, NH-19",
         "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "Not specified",
        "notes": "Highly rated (4.7)",
        "stock": {"Paracetamol": True, "Dolo650": False}
    },
    {
        "name": "Dodke Medical Store",
        "location": "Bhartadev Road, Chandangaon",
        "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "Not specified",
        "notes": "Local option",
        "stock": {"Paracetamol": False, "Dolo650": True}
    },
    {
        "name": "Jan Aushadhi Kendra",
        "location": "Chapakhana Chowk, Chhindwara",
        "lat": 22.058521,   # 👈 Google Maps se liya hua
        "lng": 78.940187,
        "timings": "Not specified",
        "notes": "Affordable generic medicines",
        "stock": {"Paracetamol": True, "Dolo650": True, "Cough Syrup": True}
    }
]

@app.route("/find-medicine")
def find_medicine():
    med_name = request.args.get("name", "").strip()
    user_lat = float(request.args.get("lat", 0))
    user_lng = float(request.args.get("lng", 0))

    results = []
    for store in stores:
        available = store["stock"].get(med_name, False)
        # simple distance calculation (demo purpose only)
        distance = ((store["lat"] - user_lat)**2 + (store["lng"] - user_lng)**2) ** 0.5 * 111

        results.append({
             "name": store["name"],
             "location": store["location"],
             "timings": store["timings"],
             "notes": store["notes"],
             "available": available,
             "distance": round(distance, 2),
             "lat": store["lat"],
             "lng": store["lng"]
        })

    return jsonify({"stores": results})


if __name__ == "__main__":
    app.run(debug=True)
