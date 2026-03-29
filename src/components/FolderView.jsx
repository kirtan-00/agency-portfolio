import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Briefcase, Image as ImageIcon, Play, Folder } from 'lucide-react';

const FolderView = ({ content, onOpenMedia }) => {
  const [selectedIds, setSelectedIds] = useState([]);

  const handleSelect = (e, id) => {
    e.stopPropagation();
    if (e.metaKey || e.ctrlKey) {
      setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    } else {
      setSelectedIds([id]);
    }
  };

  const IconWrapper = ({ type }) => {
    switch(type) {
      case 'folder': return (
        <div className="folder-icon-body">
          <Folder size={48} color="#35c2ff" fill="#35c2ff" />
        </div>
      );
      case 'image': return <ImageIcon size={40} color="#ff3b30" />;
      case 'video': return <Play size={40} color="#34c759" fill="#34c759" />;
      default: return <FileText size={40} color="#8e8e93" />;
    }
  };

  return (
    <div className="folder-view" onClick={() => setSelectedIds([])}>
      <div className="window-grid">
        {content.map((item) => (
          <motion.div
            key={item.id}
            className={`window-item ${selectedIds.includes(item.id) ? 'selected' : ''}`}
            onClick={(e) => handleSelect(e, item.id)}
            onDoubleClick={() => onOpenMedia(item)}
            drag
            dragMomentum={false}
          >
            <IconWrapper type={item.type} />
            <span>{item.name}</span>
          </motion.div>
        ))}
        {content.length === 0 && <p className="empty-msg">This folder is empty.</p>}
      </div>

      <style>{`
        .folder-view { height: 100%; padding: 24px; overflow-y: auto; background: var(--window-bg); }
        .window-grid { display: grid; grid-template-columns: repeat(auto-fill, 100px); gap: 24px; }
        .window-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border-radius: 10px;
          cursor: default;
          transition: all 0.2s;
        }
        .window-item.selected { background: rgba(0, 122, 255, 0.25); }
        .window-item:hover:not(.selected) { background: rgba(0,0,0,0.05); }
        .window-item span {
          font-size: 11px;
          text-align: center;
          word-break: break-all;
          max-width: 80px;
          color: var(--text-primary);
          font-weight: 500;
        }
        .empty-msg { grid-column: 1 / -1; text-align: center; color: #8e8e93; padding-top: 60px; font-size: 13px; }
      `}</style>
    </div>
  );
};

export default FolderView;
