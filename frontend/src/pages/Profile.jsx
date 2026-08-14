import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage('');
        if (!oldPassword || newPassword.length < 3) {
            setMessage('密码至少3位');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setMessage('两次新密码不一致');
            return;
        }
        setLoading(true);
        try {
            const res = await fetch('http://localhost:3001/api/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user.username, oldPassword, newPassword }),
            });
            const data = await res.json();
            if (data.success) {
                setMessage('✅ 密码修改成功');
                setOldPassword('');
                setNewPassword('');
                setConfirmNewPassword('');
            } else {
                setMessage('❌ ' + data.message);
            }
        } catch (err) {
            setMessage('❌ 网络错误');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f5f5f5',
            padding: '20px'
        }}>
            <div style={{
                background: 'white',
                padding: '40px',
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                width: '420px',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#667eea',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '36px',
                    fontWeight: 'bold',
                    margin: '0 auto 15px'
                }}>
                    {user.username.charAt(0).toUpperCase()}
                </div>
                <h2 style={{ color: '#333', marginBottom: '4px' }}>{user.username}</h2>
                <p style={{ color: '#888', marginBottom: '20px', fontSize: '14px' }}>
                    角色：{user.role === 'admin' ? '管理员' : '普通用户'}
                </p>

                {/* 修改密码表单 */}
                <h3 style={{ textAlign: 'left', color: '#555', marginBottom: '12px', fontSize: '16px' }}>修改密码</h3>
                {message && <p style={{ color: message.includes('✅') ? 'green' : 'red', fontSize: '14px', marginBottom: '10px' }}>{message}</p>}
                <form onSubmit={handleChangePassword}>
                    <div style={{ marginBottom: '12px', textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '4px', color: '#555', fontSize: '14px' }}>旧密码</label>
                        <input
                            type="password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' }}
                            placeholder="输入旧密码"
                        />
                    </div>
                    <div style={{ marginBottom: '12px', textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '4px', color: '#555', fontSize: '14px' }}>新密码</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' }}
                            placeholder="输入新密码（至少3位）"
                        />
                    </div>
                    <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                        <label style={{ display: 'block', marginBottom: '4px', color: '#555', fontSize: '14px' }}>确认新密码</label>
                        <input
                            type="password"
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' }}
                            placeholder="再次输入新密码"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: loading ? '#aaa' : '#667eea',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '15px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            marginBottom: '16px'
                        }}
                    >
                        {loading ? '修改中...' : '修改密码'}
                    </button>
                </form>

                <button
                    onClick={handleLogout}
                    style={{
                        padding: '10px 28px',
                        backgroundColor: '#ff4757',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '16px',
                        cursor: 'pointer'
                    }}
                >
                    退出登录
                </button>
            </div>
        </div>
    );
}

export default Profile;