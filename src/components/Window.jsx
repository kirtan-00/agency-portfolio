import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Maximize2 } from 'lucide-react';

const Window = ({ title, children, onClose, onFocus, zIndex, isMaximized, onMaximize }) => {
  return (
    <AnimatePresence>
      <motion.div
        drag={!isMaximized}
        dragMomentum={false}
        onMouseDown={onFocus}
        className={`macos-window glass ${isMaximized ? 'maximized' : ''}`}
        style={{ zIndex }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          width: isMaximized ? '100vw' : '600px',
          height: isMaximized ? 'calc(100vh - 28px)' : '400px',
          top: isMaximized ? '0' : 'auto',
          left: isMaximized ? '0' : 'auto',
          transform: isMaximized ? 'none' : ''
        }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="window-header" onDoubleClick={onMaximize}>
          <div className="traffic-lights">
            <div className="light red" onClick={onClose}><X size={10} /></div>
            <div className="light yellow" onClick={onClose}><Minus size={10} /></div>
            <div className="light green" onClick={onMaximize}><Maximize2 size={10} /></div>
          </div>
          <div className="window-title">{title}</div>
        </div>
        <div className="window-body">
          {children}
        </div>

        <style>{`
          .macos-window {
            position: absolute;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            display: flex;
            flex-direction: column;
            background: var(--window-bg);
          }
          .macos-window.maximized { border-radius: 0; }
          .window-header {
            height: 38px;
            display: flex;
            align-items: center;
            padding: 0 16px;
            position: relative;
            cursor: default;
            border-bottom: 1px solid rgba(0,0,0,0.05);
          }
          .traffic-lights { display: flex; gap: 8px; position: absolute; left: 16px; z-index: 10; }
          .light { width: 12px; height: 12px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; }
          .light.red { background: #ff5f56; color: rgba(0,0,0,0); }
          .light.yellow { background: #ffbd2e; color: rgba(0,0,0,0); }
          .light.green { background: #27c93f; color: rgba(0,0,0,0); }
          .light:hover { color: rgba(0,0,0,0.5); }
          .window-title { flex: 1; text-align: center; font-size: 13px; font-weight: 600; color: var(--text-primary); }
          .window-body { flex: 1; background: transparent; overflow-y: auto; color: var(--text-primary); }
        `}</style>
      </motion.div>
    </AnimatePresence>
  );
};

export default Window;
