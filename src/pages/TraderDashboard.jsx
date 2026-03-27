import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Label
} from 'recharts';
import { supplyForecast, farmerContacts, cassavaPriceTrend } from '../data/mockData';
import { useToast } from '../components/Toast';

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-white rounded-xl px-5 py-4 border border-gray-100 shadow-sm flex-1 min-w-[120px]">
      <p className="text-2xl font-black text-agri-dark">{value}</p>
      <p className="text-sm font-semibold text-gray-700 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-agri-moss mt-1">{sub}</p>}
    </div>
  );
}

const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  if (payload.harvestPeak) {
    return (
      <g>
        <circle cx={cx} cy={cy} r={5} fill="#EF4444" stroke="#fff" strokeWidth={2} />
      </g>
    );
  }
  return null;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-agri-dark text-white text-xs rounded-lg px-3 py-2 shadow-lg">
        <p className="font-semibold">{label}</p>
        <p className="text-agri-moss">₦{payload[0].value}/kg</p>
      </div>
    );
  }
  return null;
};

export default function TraderDashboard({ onBack }) {
  const toast = useToast();

  return (
    <div className="min-h-screen bg-agri-bg">
      {/* Header */}
      <div className="bg-agri-dark text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-agri-moss hover:text-white transition-colors text-sm">
            ← Back
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-white">AgriPrice</span>
              <span className="text-agri-moss font-black">Trader</span>
            </div>
            <p className="text-gray-400 text-xs">Emeka Okafor — Verified Subscriber</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="bg-agri-moss text-agri-dark text-xs font-bold px-3 py-1 rounded-full">
            Active Subscriber
          </span>
          <span className="text-gray-400 text-xs">₦3,500/mo pilot</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Metric strip */}
        <div className="flex flex-wrap gap-3">
          <StatCard label="Markets covered" value="3" sub="Makurdi, Gboko, Keffi" />
          <StatCard label="Farmers in network" value="47" sub="+5 this week" />
          <StatCard label="Avg. data freshness" value="6.2 hrs" sub="Last update: 9:14 AM" />
        </div>

        {/* Price trend chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="mb-4">
            <h2 className="text-agri-dark font-bold text-lg">Cassava Price Trend — Makurdi Central</h2>
            <p className="text-gray-500 text-sm">Last 14 days (₦/kg)</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={cassavaPriceTrend} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: '#6B7280' }}
                tickLine={false}
              />
              <YAxis
                domain={[25, 42]}
                tick={{ fontSize: 11, fill: '#6B7280' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₦${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine
                x="Mar 20"
                stroke="#EF4444"
                strokeDasharray="4 4"
                label={{
                  value: 'harvest peak',
                  position: 'top',
                  fontSize: 10,
                  fill: '#EF4444',
                  fontWeight: 600,
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#97BC62"
                strokeWidth={2.5}
                dot={<CustomDot />}
                activeDot={{ r: 5, fill: '#1A2E1A' }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-400 mt-2 text-center">
            Price dip (Mar 18–21) coincides with peak cassava harvest arrivals
          </p>
        </div>

        {/* Supply forecast table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-agri-dark font-bold text-lg">Supply Forecast — This Week</h2>
            <p className="text-gray-500 text-sm">Expected harvest volumes signalled by farmers</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-agri-bg text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3 text-left font-semibold">Market</th>
                  <th className="px-5 py-3 text-left font-semibold">Crop</th>
                  <th className="px-5 py-3 text-right font-semibold">Est. Volume</th>
                  <th className="px-5 py-3 text-right font-semibold">Farmers</th>
                  <th className="px-5 py-3 text-left font-semibold">Est. Arrival</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {supplyForecast.map((row, i) => (
                  <tr key={i} className="hover:bg-agri-bg/50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-agri-dark">{row.market}</td>
                    <td className="px-5 py-3.5">
                      <span className="bg-agri-moss/20 text-agri-dark px-2 py-0.5 rounded-full text-xs font-semibold">
                        {row.crop}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-agri-dark">{row.volume}</td>
                    <td className="px-5 py-3.5 text-right text-gray-600">{row.farmers} farmers</td>
                    <td className="px-5 py-3.5 text-gray-600">{row.arrivalDay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active farmer contacts */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-agri-dark font-bold text-lg">Farmer Contacts — Buyer Matching</h2>
            <p className="text-gray-500 text-sm">Farmers who have opted into direct buyer contact</p>
          </div>
          <div className="p-4 grid gap-3 sm:grid-cols-3">
            {farmerContacts.map((farmer) => (
              <div key={farmer.id} className="border border-gray-100 rounded-xl p-4 hover:border-agri-moss/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-agri-dark flex items-center justify-center text-agri-moss font-bold text-sm">
                    {farmer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-agri-dark text-sm">{farmer.name}</p>
                    <p className="text-xs text-gray-500">{farmer.location}</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs mb-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Crop</span>
                    <span className="font-semibold text-agri-dark">{farmer.crop}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Available</span>
                    <span className="font-semibold text-agri-dark">{farmer.volume}</span>
                  </div>
                </div>
                <button
                  onClick={() => toast(`Contact request sent to ${farmer.name}. They'll be notified shortly.`, 'success')}
                  className="w-full py-2 bg-agri-dark text-agri-moss font-bold rounded-lg text-xs hover:bg-agri-mid transition-colors"
                >
                  Request contact
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
