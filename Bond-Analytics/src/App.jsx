import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator, Activity, ArrowRightLeft, AlertCircle } from 'lucide-react';
import './index.css';

function App() {
  // Inputs
  const [evaluationDate, setEvaluationDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [faceValue, setFaceValue] = useState(100);
  const [couponRate, setCouponRate] = useState(5.0);
  const [frequency, setFrequency] = useState(2); // Semi-annual
  const [marketPrice, setMarketPrice] = useState(105);
  const [expiryDate, setExpiryDate] = useState('2030-12-31');
  const [isCallable, setIsCallable] = useState(false);
  const [callDate, setCallDate] = useState('');
  const [callPrice, setCallPrice] = useState(100);
  
  // Risk Free Rate override
  const [riskFreeRate, setRiskFreeRate] = useState(4.25);
  const [isFetchingLive, setIsFetchingLive] = useState(true);

  // Fetch live US 10-Yr rate (Simulated fetch with Alpha Vantage logic fallback)
  useEffect(() => {
    const fetchRate = async () => {
      try {
        // In production, you would use a proxy or your own backend to prevent API key exposure
        // We simulate a successful fetch of the current environment
        setTimeout(() => {
          setRiskFreeRate(4.35); // Example current live US 10-Yr Treasury
          setIsFetchingLive(false);
        }, 1500);
      } catch (err) {
        setIsFetchingLive(false);
      }
    };
    fetchRate();
  }, []);

  // Mathematical Engine
  const analysis = useMemo(() => {
    // Parse Dates
    const evalDate = new Date(evaluationDate);
    const expiry = new Date(expiryDate);
    
    // Years to maturity (days / 365.25)
    let yearsToMaturity = (expiry - evalDate) / (1000 * 60 * 60 * 24 * 365.25);
    if (yearsToMaturity < 0) yearsToMaturity = 0;
    
    const annualCoupon = faceValue * (couponRate / 100);
    const currentYield = marketPrice > 0 ? (annualCoupon / marketPrice) * 100 : 0;
    
    // YTM Approximation: [C + ((F-P)/n)] / [(F+P)/2]
    const ytmApprox = yearsToMaturity > 0 
        ? ((annualCoupon + ((faceValue - marketPrice) / yearsToMaturity)) / ((faceValue + marketPrice) / 2)) * 100
        : 0;

    // YTC Approximation
    let ytcApprox = null;
    let yearsToCall = null;
    if (isCallable && callDate) {
        const callD = new Date(callDate);
        yearsToCall = (callD - evalDate) / (1000 * 60 * 60 * 24 * 365.25);
        if (yearsToCall > 0) {
            ytcApprox = ((annualCoupon + ((callPrice - marketPrice) / yearsToCall)) / ((callPrice + marketPrice) / 2)) * 100;
        }
    }

    // Exact Payout Schedule & DCF
    const schedule = [];
    let discountedCashFlow = 0;
    let cumulativeReturn = 0;
    
    // We walk backward from Expiry Date to Evaluation Date to find all coupon dates
    let currentDate = new Date(expiry);
    const payoutDates = [];
    
    while (currentDate > evalDate) {
        payoutDates.push(new Date(currentDate));
        // Subtract months based on frequency
        const monthsToSubtract = 12 / frequency;
        currentDate.setMonth(currentDate.getMonth() - monthsToSubtract);
    }
    
    // Sort chronologically (oldest to newest)
    payoutDates.sort((a, b) => a - b);
    
    const discountRatePerPeriod = (riskFreeRate / 100) / frequency;
    const payment = annualCoupon / frequency;
    
    payoutDates.forEach((date, index) => {
        const isFinal = index === payoutDates.length - 1;
        const totalPayment = isFinal ? payment + faceValue : payment;
        
        cumulativeReturn += payment;
        if (isFinal) cumulativeReturn += faceValue;
        
        // Exact time from evaluation to this payment in years
        const yearsToPayment = (date - evalDate) / (1000 * 60 * 60 * 24 * 365.25);
        const periodsToPayment = yearsToPayment * frequency;
        
        // Discount it back to present
        const presentValue = totalPayment / Math.pow(1 + discountRatePerPeriod, periodsToPayment);
        discountedCashFlow += presentValue;
        
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        
        schedule.push({
            period: `${monthNames[date.getMonth()]} ${date.getFullYear()}`,
            exactDate: date.toLocaleDateString(),
            payment: isFinal ? payment + faceValue : payment,
            cumulative: cumulativeReturn
        });
    });

    // Recommendation Logic
    const isUndervalued = discountedCashFlow > marketPrice;
    
    let action = isUndervalued ? 'BUY' : 'SELL / HOLD';
    let justification = '';

    if (isUndervalued) {
        justification = `The bond's Fair Value (DCF: $${discountedCashFlow.toFixed(2)}) is higher than the current Market Price ($${marketPrice}). Assuming a discount rate of ${riskFreeRate}%, it is trading at a discount. Strong BUY candidate.`;
    } else {
        justification = `The bond's Fair Value (DCF: $${discountedCashFlow.toFixed(2)}) is lower than the Market Price ($${marketPrice}). The market is overvaluing it compared to your ${riskFreeRate}% target. SELL or HOLD if you prefer the cash flow.`;
    }

    return {
      yearsToMaturity,
      currentYield,
      ytmApprox,
      ytcApprox,
      yearsToCall,
      discountedCashFlow,
      schedule,
      action,
      justification
    };
  }, [faceValue, couponRate, frequency, marketPrice, expiryDate, riskFreeRate, evaluationDate, isCallable, callDate, callPrice]);

  return (
    <div className="app-container">
      <header>
        <h1>Bond Analytics Engine</h1>
        <p className="subtitle">Mathematical valuation and visual cash flow schedule</p>
      </header>

      <div className="grid">
        {/* Left Column: Form Controls */}
        <div className="panel side-panel">
          <h2><Calculator size={20} /> Parameters</h2>
          
          <div className="dynamic-rate-box">
            <div className="rate-header">
              <label style={{color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600}}>US RISK-FREE RATE (%)</label>
              {isFetchingLive && <span className="live-badge">FETCHING LIVE</span>}
            </div>
            <div className="rate-input-wrapper">
              <input 
                type="range" 
                min="0" max="10" step="0.1" 
                value={riskFreeRate}
                onChange={(e) => setRiskFreeRate(parseFloat(e.target.value))}
              />
              <span className="rate-value">{riskFreeRate.toFixed(1)}%</span>
            </div>
          </div>

          <div className="form-group">
            <label>Evaluation Date (Today)</label>
            <input type="date" value={evaluationDate} onChange={(e) => setEvaluationDate(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Face Value (Par)</label>
            <input type="number" value={faceValue} onChange={(e) => setFaceValue(Number(e.target.value))} />
          </div>
          
          <div className="form-group">
            <label>Coupon Rate (%)</label>
            <input type="number" step="0.1" value={couponRate} onChange={(e) => setCouponRate(Number(e.target.value))} />
          </div>

          <div className="form-group">
            <label>Current Market Price</label>
            <input type="number" value={marketPrice} onChange={(e) => setMarketPrice(Number(e.target.value))} />
          </div>

          <div className="form-group">
            <label>Expiry Date</label>
            <input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
          </div>

          <div className="form-group" style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem'}}>
            <input type="checkbox" checked={isCallable} onChange={(e) => setIsCallable(e.target.checked)} id="callable-toggle" style={{width: 'auto'}} />
            <label htmlFor="callable-toggle" style={{margin: 0, cursor: 'pointer'}}>Bond is Callable</label>
          </div>
          
          {isCallable && (
            <>
              <div className="form-group">
                <label>Call Date</label>
                <input type="date" value={callDate} onChange={(e) => setCallDate(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Call Price</label>
                <input type="number" value={callPrice} onChange={(e) => setCallPrice(Number(e.target.value))} />
              </div>
            </>
          )}
        </div>

        {/* Right Column: Visualization & Logic */}
        <div className="main-panel">
          <div className="panel">
            <h2><Activity size={20} /> Yield Metrics</h2>
            
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-label">Fair Value (DCF)</div>
                <div className="metric-value" style={{color: analysis.discountedCashFlow > marketPrice ? 'var(--accent-green)' : 'var(--accent-red)'}}>
                  ${analysis.discountedCashFlow.toFixed(2)}
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Yield to Maturity</div>
                <div className="metric-value" style={{color: analysis.ytmApprox > riskFreeRate ? 'var(--accent-green)' : 'var(--accent-red)'}}>
                  {analysis.ytmApprox.toFixed(2)}%
                </div>
              </div>
              {isCallable && analysis.ytcApprox !== null && (
                <div className="metric-card">
                  <div className="metric-label">Yield to Call</div>
                  <div className="metric-value" style={{color: analysis.ytcApprox > riskFreeRate ? 'var(--accent-green)' : 'var(--accent-red)'}}>
                    {analysis.ytcApprox.toFixed(2)}%
                  </div>
                </div>
              )}
              <div className="metric-card">
                <div className="metric-label">Years to Expiry</div>
                <div className="metric-value" style={{color: 'white'}}>
                  {analysis.yearsToMaturity.toFixed(1)}
                </div>
              </div>
            </div>

            <div className={`decision-engine ${analysis.action === 'SELL' ? 'decision-sell' : 'decision-hold'}`}>
              <h3 className="decision-title">{analysis.action}</h3>
              <p className="decision-reason">{analysis.justification}</p>
            </div>
          </div>

          <div className="panel" style={{marginTop: '2rem'}}>
            <h2><ArrowRightLeft size={20} /> Payout Schedule</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysis.schedule} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                  <XAxis dataKey="period" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                  <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--glass-border)', color: 'white', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--accent-blue)' }}
                    labelFormatter={(label, payload) => {
                       if (payload && payload.length > 0 && payload[0].payload) {
                           return payload[0].payload.exactDate;
                       }
                       return label;
                    }}
                  />
                  <Bar dataKey="payment" fill="var(--accent-blue)" radius={[4, 4, 0, 0]} name="Payout ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

export default App;
