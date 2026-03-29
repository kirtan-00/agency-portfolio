import React from 'react';
import { Phone, Mail, Image, Trash2 } from 'lucide-react';

const ContextMenu = ({ x, y, targetId, onMoveToTrash }) => {
  return (
    <div className="context-menu glass" style={{ left: x, top: y }}>
      {targetId ? (
        <>
          <div className="menu-row" onClick={() => onMoveToTrash(targetId)}>
            <Trash2 size={14} />
            <span>Move to Trash</span>
          </div>
        </>
      ) : (
        <>
          <div className="menu-row" onClick={() => window.open('tel:+1234567890')}>
            <Phone size={14} />
            <span>Call</span>
          </div>
          <div className="menu-row" onClick={() => window.open('https://mail.google.com', '_blank')}>
            <Mail size={14} />
            <span>Email</span>
          </div>
          <div className="menu-divider" />
          <div className="menu-row">
            <Image size={14} />
            <span>Change Background</span>
          </div>
        </>
      )}

      <style>{`
        .context-menu {
          position: fixed;
          width: 180px;
          border-radius: 8px;
          padding: 6px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          z-index: 10000;
          color: white;
          font-size: 13px;
        }
        .menu-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: 4px;
          cursor: default;
          transition: background 0.2s;
        }
        .menu-row:hover {
          background: #007aff;
        }
        .menu-divider {
          height: 1px;
          background: rgba(255,255,255,0.1);
          margin: 4px 6px;
        }
      `}</style>
    </div>
  );
};

export default ContextMenu;
