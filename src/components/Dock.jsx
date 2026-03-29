import React from 'react';
import { motion } from 'framer-motion';
import { Folder, Trash2, Mail, Settings, MessageCircle, Image as ImageIcon } from 'lucide-react';

const DockItem = ({ icon: Icon, label, color, onClick, isMinimized }) => {
  return (
    <motion.div
      className={`dock-item ${isMinimized ? 'minimized' : ''}`}
      whileHover={{ scale: 1.4, y: -10 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onClick={onClick}
    >
      <div className="dock-icon" style={{ backgroundColor: color }}>
        <Icon size={32} color="white" />
      </div>
      <div className="dock-tooltip">{label}</div>
      {isMinimized && <div className="minimized-dot" />}
    </motion.div>
  );
};

const Dock = ({ toggleWindow, minimizedWindows = [] }) => {
  const openEmail = () => {
    window.open('https://mail.google.com', '_blank');
  };

  return (
    <div className="dock-container">
      <div className="dock glass">
        <DockItem icon={MessageCircle} label="Messages" color="#34c759" onClick={() => toggleWindow('messages', 'Messages')} isMinimized={minimizedWindows.some(w => w.id === 'messages')} />
        <DockItem icon={ImageIcon} label="Photos" color="#007aff" onClick={() => toggleWindow('photos', 'Photos')} isMinimized={minimizedWindows.some(w => w.id === 'photos')} />
        <DockItem icon={Mail} label="Email" color="#007aff" onClick={openEmail} />
        <DockItem icon={Settings} label="Settings" color="#8e8e93" onClick={() => toggleWindow('settings', 'Settings')} isMinimized={minimizedWindows.some(w => w.id === 'settings')} />
        <div className="dock-divider" />
        <DockItem 
          icon={Folder} 
          label="Work" 
          color="#007aff" 
          onClick={() => toggleWindow('work', 'our work')}
          isMinimized={minimizedWindows.some(w => w.id === 'work')}
        />
        <DockItem 
          icon={Trash2} 
          label="Trash" 
          color="#8e8e93" 
          onClick={() => toggleWindow('trash', 'Trash')} 
          isMinimized={minimizedWindows.some(w => w.id === 'trash')}
        />
      </div>
      <style>{`
        .dock-container {
          position: absolute;
          bottom: 12px;
          width: 100%;
          display: flex;
          justify-content: center;
          z-index: 2000;
        }
        .dock {
          height: 64px;
          padding: 8px 12px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          background: rgba(255,255,255,0.2);
        }
        .dock-item {
          position: relative;
          cursor: pointer;
        }
        .dock-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }
        .dock-divider {
          width: 1px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          margin: 0 4px;
        }
        .dock-tooltip {
          position: absolute;
          top: -45px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0,0,0,0.6);
          color: white;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .dock-item:hover .dock-tooltip {
          opacity: 1;
        }
        .minimized-dot {
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: white;
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
};

export default Dock;
