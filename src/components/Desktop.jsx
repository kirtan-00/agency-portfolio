import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FolderIcon from './FolderIcon';
import Window from './Window';
import FolderView from './FolderView';
import Widget from './Widget';
import MessagesApp from './MessagesApp';
import PhotosApp from './PhotosApp';
import { Map as MapIcon } from 'lucide-react';

const Desktop = ({ icons, setIcons, windows, toggleWindow, closeWindow, focusWindow, setWindowState, isDarkMode, toggleDarkMode, handleContextMenu, onOpenMedia, onMoveToTrash }) => {
  const [selectedIcons, setSelectedIcons] = useState([]);
  const [selectionBox, setSelectionBox] = useState(null);

  const onMouseDown = (e) => {
    if (e.target.classList.contains('desktop-surface')) {
      const x = e.clientX;
      const y = e.clientY - 28;
      setSelectionBox({ x, y, width: 0, height: 0, startX: x, startY: y });
      setSelectedIcons([]);
    }
  };

  const onMouseMove = (e) => {
    if (selectionBox) {
      const currentX = e.clientX;
      const currentY = e.clientY - 28;
      const newWidth = currentX - selectionBox.startX;
      const newHeight = currentY - selectionBox.startY;
      const newBox = {
        x: newWidth > 0 ? selectionBox.startX : currentX,
        y: newHeight > 0 ? selectionBox.startY : currentY,
        width: Math.abs(newWidth),
        height: Math.abs(newHeight),
        startX: selectionBox.startX,
        startY: selectionBox.startY
      };
      setSelectionBox(newBox);

      const selected = icons.filter(icon => {
        const iconRect = { left: icon.x, top: icon.y, right: icon.x + 80, bottom: icon.y + 80 };
        return !(iconRect.right < newBox.x || iconRect.left > (newBox.x + newBox.width) || iconRect.bottom < newBox.y || iconRect.top > (newBox.y + newBox.height));
      }).map(icon => icon.id);
      setSelectedIcons(selected);
    }
  };

  return (
    <div 
      className="desktop-surface" 
      onMouseDown={onMouseDown} 
      onMouseMove={onMouseMove} 
      onMouseUp={() => setSelectionBox(null)}
    >
      <div className="icons-container">
        {icons.map(icon => (
          <motion.div
            key={icon.id}
            drag
            dragMomentum={false}
            onDragEnd={(e, info) => {
              const trashX = window.innerWidth / 2 + 50;
              const trashY = window.innerHeight - 80;
              if (Math.abs(info.point.x - trashX) < 60 && Math.abs(info.point.y - trashY) < 60) {
                onMoveToTrash(icon.id);
                selectedIcons.forEach(sid => sid !== icon.id && onMoveToTrash(sid));
              } else {
                if (selectedIcons.includes(icon.id)) {
                  setIcons(prev => prev.map(i => selectedIcons.includes(i.id) ? { ...i, x: i.x + info.offset.x, y: i.y + info.offset.y } : i));
                } else {
                  setIcons(prev => prev.map(i => i.id === icon.id ? { ...i, x: i.x + info.offset.x, y: i.y + info.offset.y } : i));
                }
              }
            }}
            initial={{ x: icon.x, y: icon.y }}
            animate={{ x: icon.x, y: icon.y }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ position: 'absolute', top: 0, left: 0 }}
            className="draggable-icon-wrapper"
            onContextMenu={(e) => handleContextMenu(e, icon.id)}
          >
            <FolderIcon 
              icon={icon} 
              isSelected={selectedIcons.includes(icon.id)}
              onSelect={() => setSelectedIcons([icon.id])}
              onOpen={() => toggleWindow(icon.id, icon.name)}
            />
          </motion.div>
        ))}
      </div>

      <div className="widgets-sidebar" style={{ pointerEvents: 'none' }}>
        {[['location', 'Location', 'Ahmedabad'], ['notes', 'Notes', 'SALES SALES SALES '], ['stats', 'Live Metrics'], ['clients', 'Partners']].map(([id, title, content]) => (
          <motion.div 
            key={id} 
            drag 
            dragMomentum={false} 
            whileDrag={{ scale: 1.05, zIndex: 100 }} 
            style={{ pointerEvents: 'auto' }}
          >
            <Widget type={id} content={content} onClick={() => toggleWindow(id, title)} />
          </motion.div>
        ))}
      </div>

      {windows.map(win => (
        <motion.div 
          key={win.id} 
          initial={false}
          animate={{ 
            x: win.isMaximized ? 0 : win.x, 
            y: win.isMaximized ? 0 : win.y 
          }}
          transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
          style={{ 
            position: 'absolute', 
            left: 0, 
            top: 0,
            zIndex: win.zIndex 
        }}>
          <Window 
            title={win.name} 
            isMaximized={win.isMaximized}
            onClose={() => closeWindow(win.id)}
            onFocus={() => focusWindow(win.id)}
            onMaximize={() => setWindowState(win.id, 'isMaximized')}
          >
            {win.id === 'settings' ? (
              <div className="settings-app">
                <div className="setting-row">
                  <span>Dark Mode</span>
                  <div className={`apple-switch ${isDarkMode ? 'active' : ''}`} onClick={toggleDarkMode}>
                    <div className="switch-thumb" />
                  </div>
                </div>
              </div>
            ) : win.id === 'manifesto' ? (
              <div className="manifesto-text p-6">
                <h3>Our Manifesto</h3>
                <p>Relentless execution. High-impact results.</p>
                <p>We provide clients with true reach and full potential.</p>
                <p><strong>SALES SALES SALES</strong></p>
              </div>
            ) : win.id === 'messages' ? (
              <MessagesApp isDarkMode={isDarkMode} />
            ) : win.id === 'photos' ? (
              <PhotosApp isDarkMode={isDarkMode} />
            ) : win.id === 'location' ? (
              <div className="expanded-widget location">
                <div className="map-placeholder">
                  <MapIcon size={48} color="#007aff" />
                  <h3>Agency Headquarters</h3>
                  <p>Ahmedabad, Gujarat, India</p>
                </div>
                <button className="mac-btn">Get Directions</button>
              </div>
            ) : win.id === 'notes' ? (
              <div className="expanded-widget notes">
                <h2>Campaign Notes</h2>
                <ul>
                  <li>✅ Finalize the "SALES SALES SALES" manifesto</li>
                  <li>✅ Approve upcoming billboard designs</li>
                  <li>⏳ Shoot the new agency reel on Friday</li>
                </ul>
              </div>
            ) : win.id === 'stats' ? (
              <div className="expanded-widget stats">
                <h2>Live Metrics Dashboard</h2>
                <div className="stats-grid">
                  <div className="stat-card"><span>Total Sales</span><h3>$14.2M</h3></div>
                  <div className="stat-card"><span>Ad Spend</span><h3>$2.4M</h3></div>
                  <div className="stat-card"><span>Avg ROAS</span><h3 className="text-green" style={{color: '#34c759'}}>4.8x</h3></div>
                  <div className="stat-card"><span>Active Campaigns</span><h3>12</h3></div>
                </div>
              </div>
            ) : win.id === 'clients' ? (
              <div className="expanded-widget clients">
                <h2>Our Partners (150+)</h2>
                <div className="clients-grid">
                  {['Nike', 'Apple', 'Tesla', 'Acme Corp', 'Stripe', 'Figma', 'Red Bull', 'Spotify'].map(client => (
                    <div key={client} className="client-badge">{client}</div>
                  ))}
                </div>
              </div>
            ) : (
              <FolderView 
                content={win.content} 
                onOpenMedia={(item) => {
                  if (item.type === 'folder') toggleWindow(item.id, item.name);
                  else onOpenMedia(item);
                }} 
              />
            )}
          </Window>
        </motion.div>
      ))}

      {selectionBox && (
        <div className="selection-marquee" style={{ left: selectionBox.x, top: selectionBox.y, width: selectionBox.width, height: selectionBox.height }} />
      )}

      <style>{`
        .desktop-surface { flex: 1; position: relative; overflow: hidden; background: transparent; }
        .icons-container { position: absolute; inset: 0; pointer-events: none; }
        .draggable-icon-wrapper { pointer-events: auto; }
        .widgets-sidebar { position: absolute; right: 30px; top: 30px; display: flex; flex-direction: column; gap: 20px; z-index: 50; }
        .selection-marquee { position: absolute; background: var(--selection-bg); border: 1px solid var(--selection-border); pointer-events: none; z-index: 10000; }
        .p-6 { padding: 24px; color: var(--text-primary); }
        .settings-app { padding: 40px; }
        .setting-row { display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(0,0,0,0.05); border-radius: 12px; width: 280px; }
        .apple-switch { width: 44px; height: 26px; background: #ccc; border-radius: 13px; position: relative; cursor: pointer; transition: background 0.3s; }
        .apple-switch.active { background: #34c759; }
        .switch-thumb { width: 22px; height: 22px; background: white; border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: left 0.3s; }
        .apple-switch.active .switch-thumb { left: 20px; }

        .expanded-widget { padding: 40px; color: var(--text-primary); display: flex; flex-direction: column; gap: 20px; align-items: center; box-sizing: border-box; }
        .expanded-widget h2 { font-size: 24px; font-weight: 600; margin-bottom: 20px; }
        .map-placeholder { width: 100%; height: 200px; background: rgba(0,0,0,0.05); border-radius: 12px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
        .dark-mode .map-placeholder { background: rgba(255,255,255,0.05); }
        .mac-btn { padding: 8px 16px; background: #007aff; color: white; border: none; border-radius: 6px; font-weight: 500; cursor: default; margin-top: 10px; }
        .notes { align-items: flex-start; background: #fff9c4; color: #333; height: 100%; border-radius: 0 0 10px 10px; }
        .dark-mode .notes { background: rgba(0,0,0,0.2); color: var(--text-primary); }
        .notes ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; font-size: 16px; }
        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; width: 100%; }
        .stat-card { background: rgba(0,0,0,0.05); padding: 20px; border-radius: 12px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
        .dark-mode .stat-card { background: rgba(255,255,255,0.05); }
        .stat-card span { font-size: 13px; opacity: 0.6; text-transform: uppercase; font-weight: 600; }
        .stat-card h3 { font-size: 28px; margin: 0; }
        .clients-grid { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; max-width: 400px; }
        .client-badge { padding: 12px 24px; background: rgba(0,0,0,0.05); border-radius: 20px; font-weight: 600; border: 1px solid rgba(0,0,0,0.1); }
        .dark-mode .client-badge { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
};

export default Desktop;
