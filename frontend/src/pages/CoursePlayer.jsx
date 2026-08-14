import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAudio } from '../components/BgmControl';

function CoursePlayer() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 暂停背景音乐
        const audio = getAudio();
        if (audio && !audio.paused) audio.pause();

        // 获取课程详情
        fetch(`/api/courses/${id}`)
            .then(res => res.json())
            .then(data => {
                setCourse(data);
                setLoading(false);
                // 上报一次观看
                fetch(`/api/courses/${id}/view`, { method: 'POST' });
            })
            .catch(err => {
                console.error('获取课程失败:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', background: '#1A0505', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ color: '#aaa', fontSize: '18px' }}>加载中...</div>
            </div>
        );
    }

    if (!course) {
        return (
            <div style={{ minHeight: '100vh', background: '#1A0505', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ color: '#aaa', fontSize: '18px' }}>课程不存在</div>
            </div>
        );
    }

    // 判断视频类型：外部链接还是本地视频
    const isExternalUrl = course.video_url && course.video_url.startsWith('http');

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            zIndex: 9999,
            background: '#1A0505',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* 顶部返回栏 */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 20px',
                background: 'rgba(0,0,0,0.8)',
                borderBottom: '1px solid #4a2a2a',
                flexShrink: 0, // 防止被压缩
            }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#aaa',
                        fontSize: '16px',
                        cursor: 'pointer',
                        marginRight: '12px',
                    }}
                >
                    ← 返回
                </button>
                <div style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>{course.title}</div>
                <div style={{ marginLeft: 'auto', color: '#aaa', fontSize: '12px' }}>
                    👁 {course.views} · 🔥 {course.heat}°
                </div>
            </div>

            {/* 视频播放区域 - 关键修改 */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#000',
                overflow: 'auto', // 允许滚动，确保底部控件可见
            }}>
                {course.video_url ? (
                    isExternalUrl ? (
                        // 外部链接：使用 iframe（如B站）
                        <iframe
                            src={course.video_url}
                            style={{
                                width: '100%',
                                height: '100%',
                                border: 'none',
                            }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={course.title}
                        />
                    ) : (
                        // 本地视频：使用 video 标签
                        <video
                            src={course.video_url}
                            controls
                            autoPlay
                            preload="metadata"//进度条修正
                            style={{
                                width: '100%',
                                height: 'auto',       // 高度自适应，不裁剪
                                maxHeight: '100%',    // 不超过容器高度
                                objectFit: 'contain',
                            }}
                        >
                            您的浏览器不支持视频播放。
                        </video>
                    )
                ) : (
                    <div style={{ color: '#aaa', fontSize: '16px' }}>暂无视频链接</div>
                )}
            </div>
        </div>
    );
}

export default CoursePlayer;