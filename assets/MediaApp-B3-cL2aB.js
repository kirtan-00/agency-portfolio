import{j as e,X as d}from"./index-DensknnL.js";const s=({type:a,data:i,onClose:t})=>e.jsxs("div",{className:"media-app glass",children:[e.jsxs("div",{className:"media-header",children:[e.jsx("div",{className:"traffic-lights",children:e.jsx("div",{className:"light red",onClick:t,children:e.jsx(d,{size:10})})}),e.jsx("div",{className:"media-title",children:i.name})]}),e.jsx("div",{className:"media-body",children:a==="image"?e.jsx("div",{className:"image-viewer",children:e.jsx("img",{src:i.url||"https://via.placeholder.com/600",alt:i.name})}):e.jsx("div",{className:"video-viewer",children:e.jsx("iframe",{width:"100%",height:"100%",src:`https://www.youtube.com/embed/${i.youtubeId}?autoplay=1`,title:"YouTube video player",frameBorder:"0",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})})}),e.jsx("style",{children:`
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
      `})]});export{s as default};
