import React from 'react';

const officePhotos = [
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop&fm=webp', // minimalist office
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&fm=webp', // brainstorming
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop&fm=webp', // macbook coding
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop&fm=webp', // desk setup
  'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop&fm=webp', // team meeting
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&fm=webp', // strategy dashboard
  'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=2070&auto=format&fit=crop&fm=webp', // creative workspace
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop&fm=webp'  // team high five
];

const PhotosApp = ({ isDarkMode }) => {
  return (
    <div className={`photos-app ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="photos-header">
        <h2 className="photos-title">Agency Office & Culture</h2>
        <span className="photos-subtitle">8 Photos</span>
      </div>
      
      <div className="photos-grid">
        {officePhotos.map((url, i) => (
          <div 
            key={i} 
            className="photo-item" 
            style={{ backgroundImage: `url(${url})` }} 
          />
        ))}
      </div>

      <style>{`
        .photos-app { display: flex; flex-direction: column; height: 100%; width: 100%; background: var(--bg-primary); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
        
        .photos-header { padding: 24px; text-align: center; border-bottom: 1px solid rgba(0,0,0,0.1); }
        .dark .photos-header { border-color: rgba(255,255,255,0.1); }
        
        .photos-title { font-size: 20px; font-weight: 600; margin: 0 0 4px 0; color: var(--text-primary); }
        .photos-subtitle { font-size: 13px; color: var(--text-secondary); opacity: 0.8; }
        
        .photos-grid { flex: 1; padding: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; overflow-y: auto; }
        
        .photo-item { padding-bottom: 100%; background-size: cover; background-position: center; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
        .dark .photo-item { box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
        
        .photo-item:hover { transform: scale(1.02); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
      `}</style>
    </div>
  );
};

export default PhotosApp;
