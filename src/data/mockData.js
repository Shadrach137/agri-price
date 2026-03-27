// Mock price data for 3 crops × 3 markets
export const priceData = {
  Cassava: {
    'Makurdi Central': {
      today: 38,
      yesterday: 34,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: {
        name: 'Emeka Okafor Traders Ltd',
        price: 36,
        volume: '500kg minimum',
      },
    },
    'Gboko Market': {
      today: 35,
      yesterday: 37,
      trend: 'down',
      recommendation: 'CONSIDER WAITING',
      traderOffer: null,
    },
    'Keffi Market': {
      today: 42,
      yesterday: 40,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: {
        name: 'Aliyu Farms Supply Co.',
        price: 40,
        volume: '200kg minimum',
      },
    },
  },
  Rice: {
    'Makurdi Central': {
      today: 540,
      yesterday: 520,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: {
        name: 'Fatima Grains Ltd',
        price: 530,
        volume: '100kg minimum',
      },
    },
    'Gboko Market': {
      today: 485,
      yesterday: 490,
      trend: 'down',
      recommendation: 'CONSIDER WAITING',
      traderOffer: null,
    },
    'Keffi Market': {
      today: 560,
      yesterday: 555,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: null,
    },
  },
  Maize: {
    'Makurdi Central': {
      today: 245,
      yesterday: 230,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: {
        name: 'Chukwu Agro Ventures',
        price: 240,
        volume: '300kg minimum',
      },
    },
    'Gboko Market': {
      today: 215,
      yesterday: 220,
      trend: 'down',
      recommendation: 'CONSIDER WAITING',
      traderOffer: null,
    },
    'Keffi Market': {
      today: 255,
      yesterday: 250,
      trend: 'up',
      recommendation: 'SELL NOW',
      traderOffer: {
        name: 'Northern Grains Exchange',
        price: 252,
        volume: '150kg minimum',
      },
    },
  },
};

// 14-day cassava price data for Makurdi Central (trader chart)
export const cassavaPriceTrend = [
  { day: 'Mar 14', price: 38 },
  { day: 'Mar 15', price: 39 },
  { day: 'Mar 16', price: 37 },
  { day: 'Mar 17', price: 36 },
  { day: 'Mar 18', price: 34 },
  { day: 'Mar 19', price: 31 },
  { day: 'Mar 20', price: 29, harvestPeak: true },
  { day: 'Mar 21', price: 28 },
  { day: 'Mar 22', price: 30 },
  { day: 'Mar 23', price: 32 },
  { day: 'Mar 24', price: 34 },
  { day: 'Mar 25', price: 35 },
  { day: 'Mar 26', price: 37 },
  { day: 'Mar 27', price: 38 },
];

// Supply forecast data for trader dashboard
export const supplyForecast = [
  { market: 'Makurdi Central', crop: 'Cassava', volume: '2,400 kg', farmers: 8, arrivalDay: 'Thursday' },
  { market: 'Makurdi Central', crop: 'Maize', volume: '1,100 kg', farmers: 5, arrivalDay: 'Friday' },
  { market: 'Gboko Market', crop: 'Cassava', volume: '1,800 kg', farmers: 6, arrivalDay: 'Wednesday' },
  { market: 'Gboko Market', crop: 'Rice', volume: '950 kg', farmers: 3, arrivalDay: 'Thursday' },
  { market: 'Keffi Market', crop: 'Maize', volume: '1,350 kg', farmers: 7, arrivalDay: 'Friday' },
  { market: 'Keffi Market', crop: 'Cassava', volume: '2,100 kg', farmers: 9, arrivalDay: 'Saturday' },
];

// Farmer contacts for buyer matching
export const farmerContacts = [
  { id: 1, name: 'Adaeze Nwosu', crop: 'Cassava', volume: '800 kg', location: 'Makurdi Central', phone: '080****3421' },
  { id: 2, name: 'Ibrahim Sule', crop: 'Maize', volume: '450 kg', location: 'Gboko Market', phone: '081****7890' },
  { id: 3, name: 'Chioma Eze', crop: 'Rice', volume: '300 kg', location: 'Keffi Market', phone: '070****2234' },
];

// Submission history for market reader
export const submissionHistory = [
  { date: 'Mar 21', crops: 'Cassava, Rice, Maize', status: 'Complete', stipend: '₦150' },
  { date: 'Mar 22', crops: 'Cassava, Yam, Tomatoes', status: 'Complete', stipend: '₦150' },
  { date: 'Mar 23', crops: 'Rice, Maize', status: 'Complete', stipend: '₦120' },
  { date: 'Mar 24', crops: 'Cassava, Rice, Maize, Yam', status: 'Complete', stipend: '₦180' },
  { date: 'Mar 25', crops: 'Cassava, Maize', status: 'Complete', stipend: '₦120' },
  { date: 'Mar 26', crops: 'Cassava, Rice, Tomatoes', status: 'Complete', stipend: '₦150' },
  { date: 'Mar 27', crops: '—', status: 'Pending', stipend: '—' },
];
