# AgriPrice — Farm-to-Market Price Intelligence Platform

A simulation prototype demonstrating the AgriPrice concept for Nigerian smallholder farmers. All data is hardcoded/mocked. No backend.

## Tech Stack
- **React + Vite** — component framework and build tool
- **Tailwind CSS v3** — utility-first styling (custom colors: agri-dark, agri-moss, agri-bg)
- **Recharts** — price trend line chart in the Trader dashboard

## Project Structure

```
src/
├── App.jsx                    # Root: screen state machine (landing / farmer / trader / reader)
├── index.css                  # Tailwind directives + keyframe animations
├── data/
│   └── mockData.js            # All hardcoded data (prices, forecasts, history)
├── components/
│   └── Toast.jsx              # Toast notification system (Context + provider)
└── pages/
    ├── Landing.jsx            # Role selector screen
    ├── FarmerDashboard.jsx    # WhatsApp-style chat UI with animated bubbles
    ├── TraderDashboard.jsx    # Supply forecast table + Recharts price trend
    └── MarketReaderDashboard.jsx # Submission form + history table + stipend tracker
```

## Key Design Decisions
- Single-page app with React state (`screen`) — no React Router needed for this prototype
- Toast notifications use React Context so any component can trigger them
- Farmer dashboard uses delayed `setTimeout` reveals to simulate a real chat flow
- Colors defined in `tailwind.config.js` as custom tokens (`agri-dark`, `agri-moss`, `agri-bg`, `agri-mid`, `agri-light`)

## Running Locally
```bash
npm install
npm run dev
```
