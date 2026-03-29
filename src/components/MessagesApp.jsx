import React, { useState } from 'react';

const testimonials = [
  { 
    id: 1, 
    name: 'Alex H. (Nike)', 
    avatar: 'bg-blue-500', 
    messages: [
      { text: 'The Q3 campaign data just came in...', sender: 'client' }, 
      { text: 'ROAS is up 4.8x compared to last year. You guys absolutely crushed it! 🔥', sender: 'client' }, 
      { text: 'Glad to hear! Ready to scale up for Q4?', sender: 'agency' },
      { text: 'Let\'s do it. Sending over the revised budget now.', sender: 'client' }
    ] 
  },
  { 
    id: 2, 
    name: 'Sarah (Acme Corp)', 
    avatar: 'bg-purple-500', 
    messages: [
      { text: 'Just reviewed the brand identity package.', sender: 'client' }, 
      { text: 'The entire board loves it. The new typography feels so premium. Can we get the final assets by Tuesday?', sender: 'client' }
    ] 
  },
  { 
    id: 3, 
    name: 'James W. (Stripe)', 
    avatar: 'bg-orange-500', 
    messages: [
      { text: 'Your performance marketing team is insane.', sender: 'client' }, 
      { text: 'We hit our monthly acquisition target in 12 days. Let\'s scale the ad budget.', sender: 'client' },
      { text: 'Great work team! 🚀', sender: 'client' }
    ] 
  }
];

const MessagesApp = ({ isDarkMode }) => {
  const [activeChat, setActiveChat] = useState(testimonials[0]);

  return (
    <div className={`messages-app ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="messages-sidebar">
        <label className="sidebar-header font-bold text-xs opacity-50 px-4 py-2 block uppercase">Messages</label>
        {testimonials.map(t => (
          <div key={t.id} className={`chat-row ${activeChat.id === t.id ? 'active' : ''}`} onClick={() => setActiveChat(t)}>
            <div className={`avatar ${t.avatar}`}>{t.name[0]}</div>
            <div className="chat-preview">
              <span className="chat-name">{t.name}</span>
              <span className="chat-snippet">{t.messages[t.messages.length - 1].text}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="chat-area">
        <div className="chat-header">
          <span className="font-bold text-lg">To: {activeChat.name}</span>
        </div>
        <div className="chat-history">
          {activeChat.messages.map((m, i) => (
            <div key={i} className={`bubble-row ${m.sender}`}>
              <div className={`bubble ${m.sender === 'client' ? 'gray' : 'blue'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>
        <div className="chat-input-area">
          <div className="chat-input">iMessage</div>
        </div>
      </div>

      <style>{`
        .messages-app { display: flex; height: 100%; width: 100%; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
        
        .messages-sidebar { width: 300px; border-right: 1px solid rgba(0,0,0,0.1); display: flex; flex-direction: column; overflow-y: auto; background: rgba(0,0,0,0.02); }
        .dark .messages-sidebar { border-color: rgba(255,255,255,0.1); background: rgba(255,255,255,0.02); }
        
        .chat-row { display: flex; align-items: center; gap: 12px; padding: 12px 16px; cursor: pointer; border-radius: 8px; margin: 4px 8px; }
        .chat-row:hover { background: rgba(0,0,0,0.05); }
        .dark .chat-row:hover { background: rgba(255,255,255,0.1); }
        .chat-row.active { background: #007aff; color: white !important; }
        
        .avatar { width: 44px; height: 44px; min-width: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 18px; }
        .bg-blue-500 { background: #007aff; }
        .bg-purple-500 { background: #af52de; }
        .bg-orange-500 { background: #ff9500; }
        
        .chat-preview { display: flex; flex-direction: column; overflow: hidden; }
        .chat-name { font-weight: 600; font-size: 14px; color: var(--text-primary); }
        .chat-snippet { font-size: 12px; opacity: 0.7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-primary); }
        .chat-row.active .chat-name, .chat-row.active .chat-snippet { color: white; }
        
        .chat-area { flex: 1; display: flex; flex-direction: column; background: var(--bg-primary); }
        
        .chat-header { padding: 16px 24px; border-bottom: 1px solid rgba(0,0,0,0.1); color: var(--text-primary); }
        .dark .chat-header { border-color: rgba(255,255,255,0.1); }
        
        .chat-history { flex: 1; padding: 24px; display: flex; flex-direction: column; gap: 16px; overflow-y: auto; }
        
        .bubble-row { display: flex; width: 100%; }
        .bubble-row.client { justify-content: flex-start; }
        .bubble-row.agency { justify-content: flex-end; }
        
        .bubble { padding: 10px 16px; border-radius: 20px; max-width: 70%; font-size: 14px; line-height: 1.4; }
        .bubble.gray { background: rgba(0,0,0,0.08); color: var(--text-primary); border-bottom-left-radius: 4px; }
        .dark .bubble.gray { background: rgba(255,255,255,0.15); color: #fff; }
        .bubble.blue { background: #007aff; color: white; border-bottom-right-radius: 4px; }
        
        .chat-input-area { padding: 16px 24px; border-top: 1px solid rgba(0,0,0,0.1); }
        .dark .chat-input-area { border-color: rgba(255,255,255,0.1); }
        .chat-input { padding: 12px 16px; border-radius: 24px; border: 1px solid rgba(0,0,0,0.1); font-size: 14px; color: rgba(0,0,0,0.4); }
        .dark .chat-input { border-color: rgba(255,255,255,0.2); color: rgba(255,255,255,0.4); }
      `}</style>
    </div>
  );
};

export default MessagesApp;
