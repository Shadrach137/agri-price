import { useState } from 'react';
import { submissionHistory } from '../data/mockData';
import { useToast } from '../components/Toast';

const CROPS = ['Cassava', 'Rice', 'Maize', 'Yam', 'Tomatoes'];

export default function MarketReaderDashboard({ onBack }) {
  const toast = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [photoSelected, setPhotoSelected] = useState(false);
  const [submittedPrices, setSubmittedPrices] = useState([]);
  const [history, setHistory] = useState(submissionHistory);
  const [form, setForm] = useState({
    crop: 'Cassava',
    price: '',
    condition: 'Normal',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.price) {
      toast('Please enter a price per kg.', 'error');
      return;
    }

    const newEntry = {
      crop: form.crop,
      price: form.price,
      condition: form.condition,
      time: new Date().toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }),
    };

    setSubmittedPrices(prev => [...prev, newEntry]);
    setSubmitted(true);

    // Update history: replace "Pending" with complete
    setHistory(prev => prev.map(row =>
      row.status === 'Pending'
        ? { ...row, crops: form.crop, status: 'Complete', stipend: '₦150' }
        : row
    ));

    toast('Submission received! Your data is live on the network.', 'success');
    setForm({ crop: 'Cassava', price: '', condition: 'Normal' });
    setPhotoSelected(false);
  };

  return (
    <div className="min-h-screen bg-agri-bg">
      {/* Header */}
      <div className="bg-agri-dark text-white px-6 py-4 shadow-md">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-agri-moss hover:text-white transition-colors text-sm">
              ← Back
            </button>
            <div>
              <p className="font-bold text-sm">Makurdi Central — Market Reader Portal</p>
              <p className="text-gray-400 text-xs">Friday, March 27, 2026</p>
            </div>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
            submitted
              ? 'bg-green-500 text-white'
              : 'bg-amber-400 text-gray-900'
          }`}>
            {submitted ? "Today's submission: Complete ✓" : "Today's submission: Pending"}
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Submission form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-agri-dark font-bold text-lg">Submit Today's Prices</h2>
              <p className="text-gray-500 text-sm">Report what you observed in the market today</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-5">
            {/* Crop */}
            <div>
              <label className="block text-sm font-semibold text-agri-dark mb-1.5">Crop</label>
              <select
                value={form.crop}
                onChange={e => setForm(f => ({ ...f, crop: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-agri-moss bg-white text-agri-dark"
              >
                {CROPS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-semibold text-agri-dark mb-1.5">Price per kg</label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">₦</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 38"
                    value={form.price}
                    onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-agri-moss text-agri-dark"
                  />
                </div>
                <div className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-500 bg-gray-50 font-medium">
                  ₦/kg
                </div>
              </div>
            </div>

            {/* Market condition */}
            <div>
              <label className="block text-sm font-semibold text-agri-dark mb-1.5">Market condition</label>
              <div className="flex flex-wrap gap-3">
                {['Normal', 'Flooded with supply', 'Low supply'].map(cond => (
                  <label key={cond} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      value={cond}
                      checked={form.condition === cond}
                      onChange={e => setForm(f => ({ ...f, condition: e.target.value }))}
                      className="accent-agri-moss"
                    />
                    <span className="text-sm text-gray-700">{cond}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Photo upload */}
            <div>
              <label className="block text-sm font-semibold text-agri-dark mb-1.5">Price board photo</label>
              {!photoSelected ? (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoSelected(true);
                    toast('Photo selected: price_board_mar27.jpg', 'success');
                  }}
                  className="w-full border-2 border-dashed border-gray-200 rounded-xl py-6 text-gray-400 text-sm hover:border-agri-moss hover:text-agri-moss transition-colors flex flex-col items-center gap-2"
                >
                  <span className="text-2xl">📸</span>
                  Upload price board photo
                </button>
              ) : (
                <div className="flex items-center gap-3 border border-agri-moss/30 bg-agri-moss/10 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-agri-dark">price_board_mar27.jpg</p>
                    <p className="text-xs text-gray-500">Uploading... 100%</p>
                  </div>
                  <span className="ml-auto text-agri-moss font-bold">✓</span>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-agri-dark text-agri-moss font-bold rounded-xl text-sm hover:bg-agri-mid transition-colors"
            >
              Submit today's price data
            </button>
          </form>
        </div>

        {/* Submitted prices table */}
        {submittedPrices.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-green-100 bg-green-50 flex items-center gap-2">
              <span className="text-green-600 font-bold text-lg">✓</span>
              <div>
                <h2 className="text-agri-dark font-bold">Today's submitted prices</h2>
                <p className="text-gray-500 text-sm">Data is now live on the AgriPrice network</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-5 py-3 text-left font-semibold">Crop</th>
                    <th className="px-5 py-3 text-right font-semibold">Price</th>
                    <th className="px-5 py-3 text-left font-semibold">Condition</th>
                    <th className="px-5 py-3 text-right font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {submittedPrices.map((entry, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5 font-semibold text-agri-dark">{entry.crop}</td>
                      <td className="px-5 py-3.5 text-right font-bold text-green-600">₦{entry.price}/kg</td>
                      <td className="px-5 py-3.5 text-gray-600">{entry.condition}</td>
                      <td className="px-5 py-3.5 text-right text-gray-400">{entry.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Submission history */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-agri-dark font-bold text-lg">Submission History — Last 7 Days</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-agri-bg text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3 text-left font-semibold">Date</th>
                  <th className="px-5 py-3 text-left font-semibold">Crops submitted</th>
                  <th className="px-5 py-3 text-left font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Stipend credit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {history.map((row, i) => (
                  <tr key={i} className="hover:bg-agri-bg/50">
                    <td className="px-5 py-3.5 font-medium text-agri-dark">{row.date}</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.crops}</td>
                    <td className="px-5 py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        row.status === 'Complete'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-agri-dark">{row.stipend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stipend tracker */}
        <div className="bg-agri-dark rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-agri-moss font-bold text-lg">₦2,400 earned so far</p>
            <p className="text-gray-400 text-sm mt-0.5">This month: 18 / 20 submissions complete</p>
          </div>
          <div className="text-right">
            <div className="w-32 h-2 bg-agri-mid rounded-full overflow-hidden">
              <div className="h-full bg-agri-moss rounded-full" style={{ width: '90%' }} />
            </div>
            <p className="text-gray-400 text-xs mt-1">2 submissions to full stipend</p>
          </div>
        </div>
      </div>
    </div>
  );
}
