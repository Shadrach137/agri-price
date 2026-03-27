export default function Landing({ onSelect }) {
  const roles = [
    {
      key: 'farmer',
      title: 'Farmer',
      description: 'Check today\'s prices and find buyers for your harvest via WhatsApp-style chat.',
      color: 'border-agri-moss',
      badge: 'Free via USSD / WhatsApp',
    },
    {
      key: 'trader',
      title: 'Trader',
      description: 'Access supply forecasts, price trends, and verified farmer contacts.',
      color: 'border-blue-400',
      badge: '₦3,500/mo subscription',
    },
    {
      key: 'reader',
      title: 'Market Reader',
      description: 'Submit daily price observations from your market and earn a stipend.',
      color: 'border-amber-400',
      badge: 'Paid per submission',
    },
  ];

  return (
    <div className="min-h-screen bg-agri-dark flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <div className="mb-2 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-agri-moss flex items-center justify-center">
          <span className="text-agri-dark font-black text-xl">A</span>
        </div>
        <div>
          <h1 className="text-white text-3xl font-black tracking-tight">AgriPrice</h1>
          <div className="h-1 w-full bg-agri-moss rounded-full mt-0.5" />
        </div>
      </div>

      {/* Tagline */}
      <p className="text-agri-moss text-center text-base mt-4 mb-10 max-w-sm leading-relaxed font-medium">
        The information layer Nigerian smallholder farmers have never had.
      </p>

      {/* Role cards */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-3xl">
        {roles.map(role => (
          <div
            key={role.key}
            className={`flex-1 bg-agri-mid rounded-2xl p-6 border-2 ${role.color} flex flex-col gap-4 hover:bg-[#3a5c3a] transition-colors`}
          >
            <div className="text-4xl">{role.icon}</div>
            <div>
              <h2 className="text-white text-xl font-bold mb-1">{role.title}</h2>
              <p className="text-gray-300 text-sm leading-relaxed">{role.description}</p>
            </div>
            <span className="text-xs text-agri-moss font-semibold border border-agri-moss/40 rounded-full px-3 py-1 self-start">
              {role.badge}
            </span>
            <button
              onClick={() => onSelect(role.key)}
              className={`mt-auto w-full py-2.5 rounded-xl font-bold text-sm transition-all ${
                role.key === 'farmer'
                  ? 'bg-agri-moss text-agri-dark hover:bg-agri-light'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Enter as {role.title} →
            </button>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="text-gray-500 text-xs mt-10 text-center max-w-sm">
        This is a simulation prototype. All data is illustrative.
        <br />Built for AgriPrice product validation — March 2026.
      </p>
    </div>
  );
}
