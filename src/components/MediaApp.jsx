import React from 'react';
import { X } from 'lucide-react';

const MediaApp = ({ type, data, onClose }) => {
  return (
    <div className="media-app glass">
      <div className="media-header">
        <div className="traffic-lights">
          <div className="light red" onClick={onClose}><X size={10} /></div>
        </div>
        <div className="media-title">{data.name}</div>
      </div>
      
      <div className="media-body">
        {type === 'image' ? (
          <div className="image-viewer">
            <img src={data.url || 'https://via.placeholder.com/600'} alt={data.name} />
          </div>
        ) : (
          <div className="video-viewer">
            <iframe 
              width="100%" 
              height="100%" 
              src={`https://www.youtube.com/embed/${data.youtubeId}?autoplay=1`} 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        )}
      </div>

      <style>{`
        .media-app {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 500px;
          z-index: 5000;
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 30px 60px rgba(0,0,0,0.5);
        }
        .media-header {
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: rgba(0,0,0,0.2);
        }
        .media-title { font-size: 13px; font-weight: 600; color: white; }
        .media-body { flex: 1; background: #000; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .image-viewer img { max-width: 100%; max-height: 100%; object-fit: contain; }
        .video-viewer { width: 100%; height: 100%; }
        
        @media (max-width: 850px) {
          .media-app { width: 95vw; height: 60vh; }
        }
      `}</style>
    </div>
  );
};

export default MediaApp;
