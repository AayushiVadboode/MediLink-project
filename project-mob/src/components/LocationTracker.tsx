import { useState } from "react";

function TrackerPage() {
  const [medicine, setMedicine] = useState("");
  const [stores, setStores] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const checkAvailability = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        try {
          const res = await fetch(
            `http://127.0.0.1:5000/stores?lat=${lat}&lng=${lng}&medicine=${medicine}`
          );
          const data = await res.json();
          setStores(data);
        } catch (err) {
          console.error("Error fetching stores", err);
        } finally {
          setLoading(false);
        }
      });
    } else {
      alert("Geolocation not supported by your browser.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Medicine Availability Tracker</h1>

      <input
        type="text"
        value={medicine}
        onChange={(e) => setMedicine(e.target.value)}
        placeholder="Enter medicine name"
        className="border px-3 py-2 mr-2 rounded"
      />
      <button
        onClick={checkAvailability}
        className="bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        Check Nearby Stores
      </button>

      {loading && <p className="mt-4">Checking nearby stores...</p>}

      <ul className="mt-4">
        {stores.length > 0 ? (
          stores.map((s, i) => (
            <li key={i} className="border p-2 my-2 rounded shadow">
              <strong>{s.name}</strong> - {s.available ? "✅ Available" : "❌ Not Available"} <br />
              Distance: {s.distance_km} km
            </li>
          ))
        ) : (
          !loading && <p>No stores found nearby.</p>
        )}
      </ul>
    </div>
  );
}

export default TrackerPage;
