import React from 'react';
import { motion } from 'framer-motion';
import { Folder, FileText, Mail } from 'lucide-react';

const FolderIcon = ({ icon, isSelected, onSelect, onOpen }) => {
  const IconComponent = icon.type === 'folder' ? Folder : (icon.id === 'email' ? Mail : FileText);
  const iconColor = icon.type === 'folder' ? '#35c2ff' : (icon.id === 'email' ? '#ff3b30' : '#8e8e93');

  return (
    <div 
      className={`icon-container ${isSelected ? 'selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={onOpen}
    >
      <div className="icon-wrapper">
        <IconComponent size={48} color={iconColor} fill={icon.type === 'folder' ? iconColor : 'none'} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
      </div>
      <span className="icon-label">{icon.name}</span>

      <style>{`
        .icon-container {
          width: 80px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          border-radius: 6px;
          transition: background 0.2s;
        }
        .icon-container:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .icon-container.selected {
          background: rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.3);
        }
        .icon-wrapper {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-label {
          color: white;
          text-shadow: 0 1px 2px rgba(0,0,0,0.8);
          font-size: 11px;
          margin-top: 4px;
          text-align: center;
          word-break: break-word;
          max-width: 70px;
          line-height: 1.2;
        }
        .selected .icon-label {
          background: #007aff;
          border-radius: 3px;
          padding: 0 4px;
        }
      `}</style>
    </div>
  );
};

export default React.memo(FolderIcon);
