import React, { useState, useEffect } from 'react';
import { Layers, Wifi, Battery, Search, Check, Calendar as CalendarIcon, ExternalLink } from 'lucide-react';

const Dropdown = ({ type, onClose, anchorRect, wifiNetwork, setWifiNetwork }) => {
  const style = {
    position: 'fixed',
    top: '32px',
    left: anchorRect ? `${anchorRect.left - 180}px` : 'auto',
    right: anchorRect ? 'auto' : '12px',
    width: '240px',
    zIndex: 10000,
  };

  if (type === 'battery') {
    return (
      <div className="menu-dropdown solid-glass" style={style}>
        <div className="dropdown-section">
          <div className="battery-header">
            <span className="font-bold">Battery</span>
            <span className="opacity-60">100%</span>
          </div>
          <div className="dropdown-text opacity-60 text-xs text-left">Power Source: Battery</div>
        </div>
        <div className="dropdown-divider" />
        <div className="dropdown-section">
          <div className="dropdown-title">Energy Mode</div>
          <div className="dropdown-item">
            <div className="icon-circle gray"><Battery size={12} /></div>
            <span>Low Power</span>
          </div>
        </div>
        <div className="dropdown-divider" />
        <div className="dropdown-section">
          <div className="dropdown-text opacity-80 text-left">We're all charged up!</div>
        </div>
        <div className="dropdown-divider" />
        <div className="dropdown-item font-medium">Battery Settings...</div>
      </div>
    );
  }

  if (type === 'wifi') {
    const networks = ['Sales', 'Leads', 'Attention', 'Views', 'Likes', 'Shares'];
    return (
      <div className="menu-dropdown solid-glass" style={style}>
        <div className="dropdown-title">Wi-Fi</div>
        <div className="dropdown-section">
          <div className="dropdown-item between">
            <div className="flex-row">
              <div className="icon-circle blue"><Wifi size={12} /></div>
              <span>Wi-Fi</span>
            </div>
            <div className="toggle-pill active" />
          </div>
        </div>
        <div className="dropdown-divider" />
        <div className="dropdown-title">Known Networks</div>
        {networks.map(net => (
          <div 
            key={net} 
            className="dropdown-item between" 
            onClick={(e) => { e.stopPropagation(); setWifiNetwork(net); }}
          >
            <div className="flex-row">
              <Wifi size={14} className="mr-2" color="#fff" />
              <span>{net}</span>
            </div>
            {wifiNetwork === net && <Check size={14} />}
          </div>
        ))}
        <div className="dropdown-divider" />
        <div className="dropdown-item">Wi-Fi Settings...</div>
      </div>
    );
  }

  if (type === 'calendar') {
    const daysOffset = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay();
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    return (
      <div className="menu-dropdown solid-glass" style={{...style, width: '280px', left: anchorRect ? `${anchorRect.left - 200}px` : 'auto'}}>
        <div className="dropdown-section p-2">
          <div className="font-bold flex justify-between items-center" style={{padding: '4px 8px 8px'}}>
            <span>{new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="calendar-grid">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} className="cal-day header">{d}</div>)}
            {[...Array(daysOffset)].map((_, i) => <div key={`empty-${i}`} className="cal-day" />)}
            {[...Array(daysInMonth)].map((_, i) => (
               <div key={`day-${i}`} className={`cal-day ${i+1 === new Date().getDate() ? 'active' : ''}`}>{i+1}</div>
            ))}
          </div>
        </div>
        <div className="dropdown-divider" />
        <div 
          className="dropdown-item" 
          onClick={() => window.open('https://calendar.google.com/calendar/u/0/r/eventedit?text=Agency+Discovery+Call', '_blank')}
        >
          <div className="icon-circle blue"><CalendarIcon size={12} strokeWidth={3} /></div>
          <div className="flex-col">
            <span className="font-bold">Schedule a Meeting</span>
            <span style={{fontSize: '10px', opacity: 0.6}}>Google Meet</span>
          </div>
          <ExternalLink size={14} style={{marginLeft: 'auto', opacity: 0.5}} />
        </div>
      </div>
    );
  }

  return null;
};

const MenuBar = ({ isDarkMode, wifiNetwork, setWifiNetwork }) => {
  const [time, setTime] = useState(new Date());
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [anchors, setAnchors] = useState({});

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDropdown = (e, type) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setAnchors(prev => ({ ...prev, [type]: rect }));
    setActiveDropdown(prev => prev === type ? null : type);
  };

  useEffect(() => {
    const close = () => setActiveDropdown(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  return (
    <div className={`menu-bar glass ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="menu-left">
        <div className="menu-item agency-logo">
          <Layers size={18} fill={isDarkMode ? "#fff" : "#000"} stroke="none" />
          <span className="logo-text">AGENCY</span>
        </div>
        <div className="menu-item font-bold">Finder</div>
        <div className="menu-item">File</div>
        <div className="menu-item">Edit</div>
        <div className="menu-item">View</div>
        <div className="menu-item">Go</div>
        <div className="menu-item">Window</div>
        <div className="menu-item">Help</div>
      </div>
      <div className="menu-right">
        <div className="menu-item" onClick={(e) => toggleDropdown(e, 'battery')}>
          <Battery size={18} />
        </div>
        <div className="menu-item" onClick={(e) => toggleDropdown(e, 'wifi')}>
          <Wifi size={18} />
        </div>
        <div className="menu-item"><Search size={16} /></div>
        <div className="menu-item" onClick={(e) => toggleDropdown(e, 'calendar')}>
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', weekday: 'short', month: 'short', day: 'numeric' })}
        </div>
      </div>

      {activeDropdown && (
        <Dropdown 
          type={activeDropdown} 
          onClose={() => setActiveDropdown(null)} 
          anchorRect={anchors[activeDropdown]} 
          wifiNetwork={wifiNetwork}
          setWifiNetwork={setWifiNetwork}
          isDarkMode={isDarkMode}
        />
      )}

      <style>{`
        .menu-bar {
          height: var(--menu-height);
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 12px;
          color: var(--text-primary);
          font-size: 13px;
          font-weight: 500;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          z-index: 10000;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(20px);
        }
        .menu-bar.dark { color: white; background: rgba(0,0,0,0.15); }
        .menu-left, .menu-right { display: flex; align-items: center; gap: 16px; }
        .menu-item { cursor: default; padding: 2px 8px; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
        .menu-item:hover { background: rgba(0,0,0,0.05); border-radius: 4px; }
        .dark .menu-item:hover { background: rgba(255,255,255,0.2); }
        
        .solid-glass {
          background: rgba(255, 255, 255, 0.99) !important;
          backdrop-filter: blur(40px);
          border: 1px solid rgba(0,0,0,0.15);
          color: #1a1a1a;
        }
        .dark .solid-glass {
          background: rgba(20, 20, 20, 0.99) !important;
          border: 1px solid rgba(255,255,255,0.15) !important;
          color: #efefef;
        }

        .menu-dropdown { border-radius: 12px; padding: 10px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
        .dark .menu-dropdown { box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
        .dropdown-title { font-weight: 600; padding: 4px 10px; font-size: 11px; color: rgba(0,0,0,0.4); text-transform: uppercase; }
        .dark .dropdown-title { color: rgba(255,255,255,0.4); }
        .dropdown-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 6px; cursor: default; font-size: 13px; }
        .dropdown-item:hover { background: #007aff; color: white; }
        .dropdown-item.between { justify-content: space-between; }
        .dropdown-divider { height: 1px; background: rgba(0,0,0,0.05); margin: 6px 4px; }
        .dark .dropdown-divider { background: rgba(255,255,255,0.1); }
        .battery-header { display: flex; justify-content: space-between; padding: 0 10px; font-size: 14px; }
        .icon-circle { width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .icon-circle.gray { background: rgba(0,0,0,0.05); }
        .dark .icon-circle.gray { background: rgba(255,255,255,0.1); }
        .icon-circle.blue { background: #007aff; color: white; }
        .flex-row { display: flex; align-items: center; gap: 8px; }
        .toggle-pill { width: 34px; height: 18px; border-radius: 10px; position: relative; background: #007aff; }
        .toggle-pill::after { content: ''; position: absolute; top: 2px; left: 18px; width: 14px; height: 14px; background: white; border-radius: 50%; }
        .text-left { text-align: left; }
        .flex-col { display: flex; flex-direction: column; text-align: left; }
        .calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; font-size: 13px; }
        .cal-day { padding: 4px 0; border-radius: 4px; }
        .cal-day.header { font-weight: 600; opacity: 0.5; font-size: 11px; }
        .cal-day.active { background: #ff3b30; color: white; font-weight: bold; }
        .p-2 { padding: 8px; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
      `}</style>
    </div>
  );
};

export default MenuBar;
