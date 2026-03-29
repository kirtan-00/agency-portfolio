import React, { useState, useEffect, Suspense, lazy } from 'react';
import Desktop from './components/Desktop';
import MenuBar from './components/MenuBar';
import Dock from './components/Dock';
import ContextMenu from './components/ContextMenu';
import { Search } from 'lucide-react';

const MediaApp = lazy(() => import('./components/MediaApp'));

function App() {
  const [windows, setWindows] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, targetId: null });
  const [activeMedia, setActiveMedia] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [wifiNetwork, setWifiNetwork] = useState('Sales');

  const [trashItems, setTrashItems] = useState([
    { id: 'slop', name: 'ai slop', type: 'folder' },
    { id: 'scripts', name: 'chat gpt scripts', type: 'file' },
  ]);

  const [icons, setIcons] = useState([
    { id: 'work', name: 'our work', type: 'folder', x: 100, y: 50 },
    { id: 'clients', name: 'our clients', type: 'folder', x: 200, y: 50 },
    { id: 'team', name: 'our team', type: 'folder', x: 300, y: 50 },
    { id: 'manifesto', name: 'manifesto', type: 'file', x: 100, y: 150 },
  ]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const folderContents = {
    work: [
      { id: 'design', name: 'Design', type: 'folder' },
      { id: 'billboards', name: 'Billboards', type: 'folder' },
      { id: 'dvcs', name: 'DVCS', type: 'folder' },
      { id: 'reels', name: 'Trending Reels', type: 'folder' },
      { id: 'insta', name: 'Instagram Posts', type: 'folder' },
      { id: 'animation', name: 'Animation', type: 'folder' },
    ],
    clients: [
      { id: 'c1', name: 'Client_Logo_1.png', type: 'image', url: 'https://images.unsplash.com/photo-1599305090748-3663b8273641?q=80&w=2070&fm=webp' },
      { id: 'c2', name: 'Client_Logo_2.png', type: 'image', url: 'https://images.unsplash.com/photo-1599305090123-3b95b3ab3987?q=80&w=2070&fm=webp' },
    ],
    animation: [
      { id: 'v1', name: 'Agency Reel.mp4', type: 'video', youtubeId: 'dQw4w9WgXcQ' },
    ]
  };

  const toggleWindow = (id, name, overrideContent) => {
    const existing = windows.find(w => w.id === id);
    if (existing) {
      focusWindow(id);
      return;
    }
    const content = overrideContent || (id === 'trash' ? trashItems : (folderContents[id] || []));
    const maxZ = Math.max(10, ...windows.map(win => win.zIndex));
    const baseOffset = 40;
    const count = windows.length;
    const randomX = Math.max(50, Math.min(window.innerWidth - 650, 100 + (count * baseOffset) % 400 + Math.random() * 20));
    const randomY = Math.max(50, Math.min(window.innerHeight - 450, 50 + (count * baseOffset) % 300 + Math.random() * 20));

    setWindows([...windows, { 
      id, name, content, zIndex: maxZ + 1, isMaximized: false, x: randomX, y: randomY
    }]);
  };

  const closeWindow = (id) => setWindows(windows.filter(w => w.id !== id));
  const focusWindow = (id) => {
    const maxZ = Math.max(0, ...windows.map(win => win.zIndex));
    setWindows(windows.map(w => ({ ...w, zIndex: w.id === id ? maxZ + 1 : w.zIndex })));
  };

  const moveToTrash = (id) => {
    const icon = icons.find(i => i.id === id);
    if (icon) {
      const newTrash = [...trashItems, icon];
      setTrashItems(newTrash);
      setIcons(prev => prev.filter(i => i.id !== id));
      setWindows(prev => prev.map(w => w.id === 'trash' ? { ...w, content: newTrash } : w));
    }
  };

  return (
    <div 
      className={`macos-container ${isDarkMode ? 'dark-mode' : ''} ${isMobile ? 'mobile-os' : ''}`}
      onContextMenu={(e) => { 
        if (e.target.classList.contains('desktop-surface')) {
          e.preventDefault();
          setContextMenu({ visible: true, x: e.clientX, y: e.clientY, targetId: null });
        }
      }}
      onClick={() => setContextMenu({ ...contextMenu, visible: false })}
    >
      {!isMobile && (
        <MenuBar 
          isDarkMode={isDarkMode} 
          wifiNetwork={wifiNetwork} 
          setWifiNetwork={setWifiNetwork} 
        />
      )}
      
      <Desktop 
        icons={icons}
        setIcons={setIcons}
        windows={windows} 
        toggleWindow={toggleWindow} 
        closeWindow={closeWindow} 
        focusWindow={focusWindow}
        setWindowState={(id, k, v) => setWindows(windows.map(w => w.id === id ? { ...w, [k]: v !== null ? v : !w[k] } : w))}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        handleContextMenu={(e, id) => {
          e.preventDefault();
          e.stopPropagation();
          setContextMenu({ visible: true, x: e.clientX, y: e.clientY, targetId: id });
        }}
        onOpenMedia={setActiveMedia}
        onMoveToTrash={moveToTrash}
      />

      {contextMenu.visible && (
        <ContextMenu 
          x={contextMenu.x} 
          y={contextMenu.y} 
          targetId={contextMenu.targetId} 
          onMoveToTrash={moveToTrash}
        />
      )}

      {activeMedia && (
        <Suspense fallback={null}>
          <MediaApp 
            type={activeMedia.type} 
            data={activeMedia} 
            onClose={() => setActiveMedia(null)} 
          />
        </Suspense>
      )}

      <Dock toggleWindow={toggleWindow} minimizedWindows={[]} />
      
      {isMobile && <div className="ios-indicator" />}

      <style>{`
        .ios-indicator { position: fixed; bottom: 8px; left: 50%; transform: translateX(-50%); width: 140px; height: 5px; background: rgba(255,255,255,0.5); border-radius: 3px; z-index: 10000; }
      `}</style>
    </div>
  );
}

export default App;
