import React from 'react';

export default function ShishiDebate() {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 9999,
      background: '#1A0505',
    }}>
      <iframe
        src="/shishi_full.html"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
        }}
        title="时政思辨互动"
      />
    </div>
  );
}
