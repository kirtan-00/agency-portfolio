import React from 'react';
import { MapPin, Phone, Mail, FileText, StickyNote, BarChart2, Users } from 'lucide-react';

const Widget = ({ type, content, title, onClick }) => {
  const renderContent = () => {
    switch (type) {
      case 'location':
        return (
          <div className="widget-content">
            <MapPin size={24} color="#ff3b30" />
            <div className="widget-text">
              <span className="widget-title">Location</span>
              <span className="widget-value">{content}</span>
            </div>
          </div>
        );
      case 'phone':
        return (
          <div className="widget-content" onClick={() => window.open('tel:+1234567890')}>
            <Phone size={32} color="#34c759" />
            <div className="widget-text">
              <span className="widget-title">Call Us</span>
              <span className="widget-value">Contact</span>
            </div>
          </div>
        );
      case 'email':
        return (
          <div className="widget-content" onClick={() => window.open('https://mail.google.com', '_blank')}>
            <Mail size={32} color="#007aff" />
            <div className="widget-text">
              <span className="widget-title">Email Us</span>
              <span className="widget-value">Gmail</span>
            </div>
          </div>
        );
      case 'notes':
        return (
          <div className="widget-content notes-widget">
            <StickyNote size={20} color="#ffcc00" />
            <div className="notes-text">
              {Array(10).fill(content).join(' ')}
            </div>
          </div>
        );
      case 'stats':
        return (
          <div className="widget-content stats-widget">
            <div className="widget-text" style={{width: '100%', marginBottom: '4px'}}>
              <span className="widget-title" style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                <BarChart2 size={12} color="#34c759" /> LIVE METRICS
              </span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Total Gen.</span>
              <span className="stat-value text-green">$14.2M</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Ad Spend</span>
              <span className="stat-value">$2.4M</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Avg ROAS</span>
              <span className="stat-value text-blue">4.8x</span>
            </div>
          </div>
        );
      case 'clients':
        return (
          <div className="widget-content">
            <Users size={32} color="#007aff" />
            <div className="widget-text" style={{marginTop: '8px'}}>
              <span className="widget-title">Partners</span>
              <span className="widget-value" style={{fontSize: '24px', fontWeight: 'bold'}}>150+</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="macos-widget glass" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      {renderContent()}
      <style>{`
        .macos-widget {
          width: 160px;
          height: 160px;
          border-radius: 24px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          transition: transform 0.2s;
          cursor: default;
        }
        .macos-widget:hover {
          transform: scale(1.02);
        }
        .widget-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }
        .widget-icon-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          width: 100%;
        }
        .widget-sub-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          padding: 8px;
          border-radius: 12px;
          transition: background 0.2s;
        }
        .widget-sub-item:hover {
          background: rgba(255,255,255,0.1);
        }
        .widget-sub-item span {
          font-size: 10px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .widget-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .widget-title {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }
        .widget-value {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }
        .notes-widget {
          align-items: flex-start;
          text-align: left;
        }
        .notes-text {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.4;
          color: #333;
          background: #fff9c4;
          padding: 8px;
          border-radius: 8px;
          width: 100%;
          height: 80px;
          overflow: hidden;
        }
        .stats-widget {
          align-items: flex-start;
          text-align: left;
          gap: 6px;
          width: 100%;
        }
        .stat-row {
          display: flex;
          justify-content: space-between;
          width: 100%;
          align-items: flex-end;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding-bottom: 4px;
        }
        .stat-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .stat-label {
          font-size: 11px;
          color: var(--text-secondary);
        }
        .stat-value {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .text-green { color: #34c759; }
        .text-blue { color: #35c2ff; }
      `}</style>
    </div>
  );
};

export default Widget;
