import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Clock, 
  Edit2, 
  Trash2, 
  Calendar,
  Bell,
  CheckCircle,
  AlertCircle,
  Pill
} from 'lucide-react';

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  times: string[];
  duration: string;
  startDate: string;
  color: string;
  taken: boolean;
  nextDose: string;
}

const TrackerPage = () => {
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: '1',
      name: 'Paracetamol',
      dosage: '500mg',
      frequency: 'twice-daily',
      times: ['08:00', '20:00'],
      duration: '5 days',
      startDate: '2025-01-01',
      color: 'blue',
      taken: true,
      nextDose: '20:00'
    },
    {
      id: '2',
      name: 'Vitamin D3',
      dosage: '1000 IU',
      frequency: 'once-daily',
      times: ['09:00'],
      duration: '30 days',
      startDate: '2025-01-01',
      color: 'green',
      taken: false,
      nextDose: '09:00'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: 'once-daily',
    times: [''],
    duration: '',
    startDate: new Date().toISOString().split('T')[0]
  });

    const [searchMed, setSearchMed] = useState("");
    const [nearbyStores, setNearbyStores] = useState<any[]>([]);
    
    const handleFindNearby = async () => {
  if (!searchMed) {
    alert("Please enter a medicine name");
    return;
  }

  try {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const res = await fetch(
        `http://127.0.0.1:5000/find-medicine?name=${searchMed}&lat=${latitude}&lng=${longitude}`
      );
      const data = await res.json();

      console.log("API Response:", data);   // ✅ Debugging line
      setNearbyStores(data.stores);         // ✅ Save stores in state
     });
     } catch (err) {
    console.error("Error fetching nearby stores:", err);
     }
  };



   
  const frequencyOptions = [
    { value: 'once-daily', label: 'Once Daily', times: 1 },
    { value: 'twice-daily', label: 'Twice Daily', times: 2 },
    { value: 'three-times', label: 'Three Times Daily', times: 3 },
    { value: 'four-times', label: 'Four Times Daily', times: 4 }
  ];

  const colorOptions = ['blue', 'green', 'purple', 'orange', 'pink', 'red'];

  const handleFrequencyChange = (frequency: string) => {
    const option = frequencyOptions.find(opt => opt.value === frequency);
    const times = Array(option?.times || 1).fill('');
    setNewMedication({ ...newMedication, frequency, times });
  };

  const handleTimeChange = (index: number, time: string) => {
    const updatedTimes = [...newMedication.times];
    updatedTimes[index] = time;
    setNewMedication({ ...newMedication, times: updatedTimes });
  };

  const handleAddMedication = () => {
    if (!newMedication.name || !newMedication.dosage) return;

    const medication: Medication = {
      id: Date.now().toString(),
      ...newMedication,
      color: colorOptions[Math.floor(Math.random() * colorOptions.length)],
      taken: false,
      nextDose: newMedication.times[0] || '09:00'
    };

    setMedications([...medications, medication]);
    setNewMedication({
      name: '',
      dosage: '',
      frequency: 'once-daily',
      times: [''],
      duration: '',
      startDate: new Date().toISOString().split('T')[0]
    });
    setShowAddForm(false);
  };

  const handleToggleTaken = (id: string) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ));
  };

  const handleDeleteMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const getColorClasses = (color: string, type: 'bg' | 'border' | 'text') => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-700' },
      green: { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-700' },
      purple: { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-700' },
      orange: { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-700' },
      pink: { bg: 'bg-pink-100', border: 'border-pink-300', text: 'text-pink-700' },
      red: { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-700' }
    };
    return colorMap[color as keyof typeof colorMap]?.[type] || colorMap.blue[type];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Medicine Tracker
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Keep track of your medications with intelligent reminders and comprehensive management
          </p>
        </motion.div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Medications</p>
                <p className="text-2xl font-bold text-gray-900">{medications.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Pill className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Taken Today</p>
                <p className="text-2xl font-bold text-green-600">
                  {medications.filter(med => med.taken).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending</p>
                <p className="text-2xl font-bold text-orange-600">
                  {medications.filter(med => !med.taken).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Next Reminder</p>
                <p className="text-lg font-bold text-purple-600">
                  {medications.find(med => !med.taken)?.nextDose || '--:--'}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Bell className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Add Medication Button */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Your Medications</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Medication</span>
          </motion.button>
        </div>

        {/* Medications List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {medications.map((medication, index) => (
            <motion.div
              key={medication.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 ${
                getColorClasses(medication.color, 'border').replace('border-', 'border-l-')
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${getColorClasses(medication.color, 'bg')} rounded-xl flex items-center justify-center`}>
                    <Pill className={`w-6 h-6 ${getColorClasses(medication.color, 'text')}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{medication.name}</h3>
                    <p className="text-gray-600">{medication.dosage}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteMedication(medication.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Frequency</p>
                  <p className="font-medium">
                    {frequencyOptions.find(opt => opt.value === medication.frequency)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Duration</p>
                  <p className="font-medium">{medication.duration}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Daily Schedule</p>
                <div className="flex flex-wrap gap-2">
                  {medication.times.map((time, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-2 ${
                  medication.taken ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {medication.taken ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                  <span className="text-sm font-medium">
                    {medication.taken ? 'Taken today' : `Next dose: ${medication.nextDose}`}
                  </span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleToggleTaken(medication.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    medication.taken
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {medication.taken ? 'Mark Pending' : 'Mark Taken'}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

        {/* ✅ Live Tracker Section */}
     <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
     <h3 className="text-2xl font-bold mb-4">Find Nearby Medicine</h3>
     <div className="flex items-center space-x-4">
     <input
      type="text"
      placeholder="Enter medicine name"
      value={searchMed}
      onChange={(e) => setSearchMed(e.target.value)}
      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
     />
     <button 
      onClick={handleFindNearby} 
      className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
     >
      Find Nearby Stores
     </button>
     </div>
       {/* 👇 Yaha search result ka render code likhna hai */}
       
        <div className="container mx-auto p-4 flex items-center justify-between"></div>
       {nearbyStores.length > 0 && (
  <div className="mt-4">
    <h3 className="text-lg font-bold">Nearby Stores</h3>

    {/* ✅ Grid system for responsive layout */}
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
      {nearbyStores.map((store, index) => (
        <li
          key={index}
          className="p-4 rounded-lg shadow bg-white flex flex-col justify-between"
         >
          <div>
            <h2 className="text-lg font-bold">{store.name}</h2>
            <p>{store.location}</p>
            <p>
              <b>Timings:</b> {store.timings}
            </p>
            <p>
              <b>Available:</b> {store.available ? "✅ Yes" : "❌ No"}
            </p>
            <p>
              <b>Distance:</b> {store.distance} km
            </p>
            <p>
              <i>{store.notes}</i>
            </p>
          </div>

         {/* Open in Maps button */}
         <a
          href={`https://www.google.com/maps?q=${store.lat},${store.lng}`}
         target="_blank"
         rel="noopener noreferrer"
          className= "inline-block mt-4 bg-gradient-to-r from-blue-600 to-green-600  text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all"
        >
        📍 Open in Maps
            </a>
       </li>
      ))}
      </ul>
      </div>
     )}
      {/* ✅ Show stores result */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         {nearbyStores.length > 0 && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold mb-2">Available Stores:</h4>
           <ul className="space-y-2">
              {nearbyStores.map((s, idx) => (
             <li 
                key={idx} 
               className="p-3 bg-gray-50 rounded-lg flex justify-between items-center border"
               >
               <span>{s.name} – {s.distance} km away</span>
               <span className={s.available ? "text-green-600" : "text-red-600"}>
               {s.available ? "✅ Available" : "❌ Not Available"}
               </span>
              </li>
              ))}
           </ul>
          </div>
           )}
      </div>


        {/* Empty State */}
        {medications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Pill className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No medications added</h3>
            <p className="text-gray-600 mb-4">Start tracking your medications by adding your first one</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
            >
              Add Your First Medication
            </button>
          </motion.div>
        )}
      </div>

      {/* Add Medication Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Add New Medication</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medication Name *
                  </label>
                  <input
                    type="text"
                    value={newMedication.name}
                    onChange={(e) => setNewMedication({ ...newMedication, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Paracetamol"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dosage *
                  </label>
                  <input
                    type="text"
                    value={newMedication.dosage}
                    onChange={(e) => setNewMedication({ ...newMedication, dosage: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 500mg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Frequency
                  </label>
                  <select
                    value={newMedication.frequency}
                    onChange={(e) => handleFrequencyChange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    {frequencyOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={newMedication.duration}
                    onChange={(e) => setNewMedication({ ...newMedication, duration: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., 7 days"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Daily Times
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {newMedication.times.map((time, index) => (
                    <input
                      key={index}
                      type="time"
                      value={time}
                      onChange={(e) => handleTimeChange(index, e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={newMedication.startDate}
                  onChange={(e) => setNewMedication({ ...newMedication, startDate: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="flex space-x-4 mt-8">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMedication}
                className="flex-1 bg-gradient-to-r from-blue-600 to-green-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all"
              >
                Add Medication
              </button>
            
            </div>
           
          </motion.div>
        </div>
      )}
    </div>
  );
};



export default TrackerPage;