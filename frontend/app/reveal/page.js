'use client';
import { useState } from 'react';
import api from '@/lib/axios';
import './reveal.css';

export default function Reveal({ embedded }) {
    const [key, setKey] = useState('');
    const [secret, setSecret] = useState('');
    const [error, setError] = useState('');

    const handleReveal = async () => {
        if (!key.trim()) return;
        setError('');
        try {
        const res = await api.post("reveal/", { key });
        setSecret(res.data.secret);
        } catch {
        setSecret('');
        setError('The key does not exist or has already been revealed');
        }
    };

    return (
        <div className="reveal-container">
        <input
            type="text"
            placeholder="Paste your key here..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
        />
        <button onClick={handleReveal}>Reveal secreat</button>

        {secret && (
            <p className="reveal-success">
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M9.655 8H2.333c-.264 0-.398.068-.471.121a.73.73 0 00-.224.296 1.626 1.626 0 00-.138.59V14c0 .342.076.531.14.635.064.106.151.18.256.237a1.122 1.122 0 00.436.127l.013.001h7.322c.264 0 .398-.068.471-.121a.73.73 0 00.224-.296 1.627 1.627 0 00.138-.59V9c0-.342-.076-.531-.14-.635a.658.658 0 00-.255-.237A1.122 1.122 0 009.655 8zm.012-1H2.333C.5 7 .5 9 .5 9v5c0 2 1.833 2 1.833 2h7.334c1.833 0 1.833-2 1.833-2V9c0-2-1.833-2-1.833-2zM8.5 4a3.5 3.5 0 117 0v3h-1V4a2.5 2.5 0 00-5 0v3h-1V4z" clip-rule="evenodd"></path></svg> Secret: <b>{secret}</b>
            </p>
        )}

        {error && <p className="reveal-error">{error}</p>}
        </div>
    );
}
