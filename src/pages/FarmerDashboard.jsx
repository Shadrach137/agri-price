import { useState, useRef, useEffect } from 'react';
import { priceData } from '../data/mockData';
import { useToast } from '../components/Toast';

const crops = ['Cassava', 'Rice', 'Maize', 'Other'];
const markets = ['Makurdi Central', 'Gboko Market', 'Keffi Market'];

function ChatBubble({ from, children, delay = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  const isBot = from === 'bot';
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-2 chat-bubble-enter`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-agri-moss flex items-center justify-center mr-2 flex-shrink-0 mt-auto">
          <span className="text-agri-dark text-xs font-black">AP</span>
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
          isBot
            ? 'bg-white text-gray-800 rounded-bl-sm'
            : 'bg-agri-moss text-agri-dark font-semibold rounded-br-sm'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function OptionButtons({ options, onSelect, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;
  return (
    <div className="flex flex-wrap gap-2 mb-4 chat-bubble-enter justify-end pr-2">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onSelect(opt)}
          className="px-4 py-2 bg-agri-dark text-agri-moss border border-agri-moss rounded-full text-sm font-semibold hover:bg-agri-mid transition-colors"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function PriceCard({ crop, market, onViewOffer, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  const data = priceData[crop]?.[market];
  if (!data) return null;

  const { today, yesterday, trend, recommendation, traderOffer } = data;
  const unit = crop === 'Rice' || crop === 'Maize' ? '₦' : '₦';
  const diff = today - yesterday;
  const pct = ((Math.abs(diff) / yesterday) * 100).toFixed(1);

  return (
    <div className="chat-bubble-enter mx-2 mb-4">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-agri-dark px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-agri-moss text-xs font-semibold uppercase tracking-wide">{market}</p>
            <p className="text-white font-bold">{crop} Price</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            recommendation === 'SELL NOW'
              ? 'bg-green-500 text-white'
              : 'bg-amber-400 text-gray-900'
          }`}>
            {recommendation}
          </span>
        </div>

        {/* Prices */}
        <div className="px-4 py-4">
          <div className="flex items-end gap-3 mb-3">
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Today's price</p>
              <p className="text-3xl font-black text-agri-dark">
                ₦{today.toLocaleString()}<span className="text-base font-normal text-gray-500">/kg</span>
              </p>
            </div>
            <div className={`flex items-center gap-1 mb-1 px-2 py-0.5 rounded-full text-sm font-bold ${
              trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
            }`}>
              {trend === 'up' ? '↑' : '↓'} {pct}%
            </div>
          </div>
          <p className="text-gray-500 text-xs">Yesterday: ₦{yesterday.toLocaleString()}/kg</p>
        </div>

        {/* Trader offer */}
        {traderOffer && (
          <div className="border-t border-gray-100 px-4 py-3 bg-agri-bg">
            <p className="text-xs text-agri-dark font-semibold mb-1">
              1 buyer posted this week
            </p>
            <button
              onClick={() => onViewOffer(traderOffer)}
              className="text-xs text-agri-dark underline font-medium hover:no-underline"
            >
              Tap to view offer →
            </button>
          </div>
        )}

        {/* Free note */}
        <div className="border-t border-gray-100 px-4 py-2 bg-green-50">
          <p className="text-green-700 text-xs text-center font-medium">
            ✓ You paid ₦0 for this information.
          </p>
        </div>
      </div>
    </div>
  );
}

function TraderOfferCard({ offer, onClose, delay = 0 }) {
  const toast = useToast();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;
  return (
    <div className="chat-bubble-enter mx-2 mb-4">
      <div className="bg-white rounded-2xl shadow-md border border-agri-moss/30 overflow-hidden">
        <div className="bg-agri-moss/20 px-4 py-3 border-b border-agri-moss/30">
          <p className="text-agri-dark font-bold text-sm">Buyer Offer</p>
        </div>
        <div className="px-4 py-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Buyer</span>
            <span className="font-semibold text-agri-dark">{offer.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Offer price</span>
            <span className="font-bold text-green-600">₦{offer.price}/kg</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Minimum</span>
            <span className="font-semibold text-agri-dark">{offer.volume}</span>
          </div>
        </div>
        <div className="px-4 pb-4">
          <button
            onClick={() => {
              toast('Contact request sent! The buyer will reach you within 24 hrs.', 'success');
            }}
            className="w-full py-2.5 bg-agri-dark text-agri-moss font-bold rounded-xl text-sm hover:bg-agri-mid transition-colors"
          >
            Send contact request
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FarmerDashboard({ onBack }) {
  const [step, setStep] = useState('welcome');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [viewingOffer, setViewingOffer] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [step, viewingOffer]);

  const handleCropSelect = (crop) => {
    if (crop === 'Other') {
      setSelectedCrop('Other');
      setStep('other');
      return;
    }
    setSelectedCrop(crop);
    setStep('market');
  };

  const handleMarketSelect = (market) => {
    setSelectedMarket(market);
    setStep('result');
  };

  return (
    <div className="min-h-screen bg-[#ECE5DD] flex flex-col">
      {/* WhatsApp-style header */}
      <div className="bg-agri-dark text-white px-4 py-3 flex items-center gap-3 shadow-md sticky top-0 z-10">
        <button onClick={onBack} className="text-agri-moss hover:text-white transition-colors">
          ← Back
        </button>
        <div className="w-9 h-9 rounded-full bg-agri-moss flex items-center justify-center">
          <span className="text-agri-dark font-black text-sm">AP</span>
        </div>
        <div>
          <p className="font-bold text-sm">AgriPrice</p>
          <p className="text-xs text-agri-moss">Online • Price Intelligence</p>
        </div>
      </div>

      {/* Chat messages */}
      <div className="flex-1 px-2 py-4 overflow-y-auto max-w-lg mx-auto w-full">
        {/* Date stamp */}
        <div className="flex justify-center mb-4">
          <span className="bg-white/60 text-gray-500 text-xs px-3 py-1 rounded-full">Today, March 27</span>
        </div>

        {/* Welcome message */}
        <ChatBubble from="bot" delay={200}>
          <p>Welcome to <strong>AgriPrice</strong>!</p>
          <p className="mt-1 text-gray-600">Get real-time market prices for your crops — completely free.</p>
        </ChatBubble>

        <ChatBubble from="bot" delay={700}>
          What crop are you selling today?
        </ChatBubble>

        {/* Crop selection */}
        {step === 'welcome' && (
          <OptionButtons options={crops} onSelect={handleCropSelect} delay={1000} />
        )}

        {/* After crop selected */}
        {selectedCrop && step !== 'welcome' && (
          <ChatBubble from="user" delay={0}>
            {selectedCrop}
          </ChatBubble>
        )}

        {step === 'other' && (
          <ChatBubble from="bot" delay={400}>
            We currently support Cassava, Rice, and Maize. We're expanding soon! 🌱
          </ChatBubble>
        )}

        {step === 'market' && (
          <>
            <ChatBubble from="bot" delay={400}>
              Great! Select your nearest market:
            </ChatBubble>
            <OptionButtons options={markets} onSelect={handleMarketSelect} delay={900} />
          </>
        )}

        {/* After market selected */}
        {selectedMarket && step === 'result' && (
          <>
            <ChatBubble from="user" delay={0}>
              {selectedMarket}
            </ChatBubble>
            <ChatBubble from="bot" delay={400}>
              Here are today's prices at <strong>{selectedMarket}</strong>:
            </ChatBubble>
            <PriceCard
              crop={selectedCrop}
              market={selectedMarket}
              onViewOffer={setViewingOffer}
              delay={900}
            />
            {viewingOffer && (
              <TraderOfferCard offer={viewingOffer} delay={300} />
            )}
            <ChatBubble from="bot" delay={1500}>
              Want to check another crop? Tap below 👇
            </ChatBubble>
            <div className="flex justify-end pr-2 mb-4">
              <button
                onClick={() => {
                  setStep('welcome');
                  setSelectedCrop(null);
                  setSelectedMarket(null);
                  setViewingOffer(null);
                }}
                className="px-4 py-2 bg-agri-dark text-agri-moss border border-agri-moss rounded-full text-sm font-semibold hover:bg-agri-mid transition-colors"
              >
                Check another crop
              </button>
            </div>
          </>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar (decorative) */}
      <div className="bg-[#F0F0F0] px-3 py-2 flex items-center gap-2 border-t border-gray-200">
        <div className="flex-1 bg-white rounded-full px-4 py-2 text-gray-400 text-sm border border-gray-200">
          Select an option above...
        </div>
        <div className="w-10 h-10 rounded-full bg-agri-moss flex items-center justify-center">
          <span className="text-agri-dark text-lg">↑</span>
        </div>
      </div>
    </div>
  );
}
