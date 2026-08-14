import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function AdminUsers() {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            setError('无权限访问');
            return;
        }
        const encodedPassword = encodeURIComponent(user.password || '');
        fetch(`http://localhost:3001/api/admin/users?username=${user.username}&password=${encodedPassword}`)
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setUsers(data.users);
                } else {
                    setError(data.message);
                }
            })
            .catch(err => setError('网络错误'));
    }, [user]);

    if (!user) return <p>请先登录</p>;
    if (error) return <p style={{ color: 'red', padding: '20px' }}>{error}</p>;

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '20px' }}>用户管理（管理员）</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                <tr style={{ backgroundColor: '#667eea', color: 'white' }}>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>用户名</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>密码</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>角色</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>注册时间</th>
                </tr>
                </thead>
                <tbody>
                {users.map(u => (
                    <tr key={u.id}>
                        <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'center' }}>{u.id}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{u.username}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd', fontFamily: 'monospace' }}>{u.password}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd', textAlign: 'center' }}>{u.role}</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>{u.created_at}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminUsers;