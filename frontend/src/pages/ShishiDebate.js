import React, { useRef, useEffect } from 'react';
import { getAudio } from '../components/BgmControl';

export default function ShishiDebate() {
    const iframeRef = useRef(null);

    useEffect(() => {
        const iframe = iframeRef.current;
        if (!iframe) return;

        const handleLoad = () => {
            const win = iframe.contentWindow;
            if (!win) return;
            // 保存原始的 loadVideo
            const originalLoadVideo = win.loadVideo;
            // 覆盖
            win.loadVideo = function() {
                // 暂停背景音乐
                const audio = getAudio();
                if (audio && !audio.paused) {
                    audio.pause();
                }
                // 调用原始函数
                originalLoadVideo.apply(this, arguments);
            };
        };

        iframe.addEventListener('load', handleLoad);
        return () => iframe.removeEventListener('load', handleLoad);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            zIndex: 9999,
            background: '#1A0505',
        }}>
            <iframe
                ref={iframeRef}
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