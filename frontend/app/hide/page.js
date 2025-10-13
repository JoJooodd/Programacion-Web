'use client';
import { useState } from 'react';
import api from '@/lib/axios';
import './hide.css';

export default function Hide({ embedded }) {
    const [secret, setSecret] = useState('');
    const [key, setKey] = useState('');
    const [loading, setLoading] = useState(false);

    const handleHide = async () => {
        if (!secret.trim()) return;
        setLoading(true);
        try {
            const res = await api.post("hide/", { secret });
            setKey(res.data.key);
            setSecret('');
        } catch {
            alert('Error to save the secret');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hide-container">
        <textarea
            placeholder="Write your secret..."
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
        />
        <button onClick={handleHide} disabled={loading}>
            {loading ? 'Saving...' : 'Hide secret'}
        </button>
        {key && (
            <p className="hide-result">
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg"><path d="M433.1 657.7a31.8 31.8 0 0 0 51.7 0l210.6-292c3.8-5.3 0-12.7-6.5-12.7H642c-10.2 0-19.9 4.9-25.9 13.3L459 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H315c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8z"></path><path d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z"></path></svg> Your key: <b>{key}</b>
            </p>
        )}
        </div>
    );
}
