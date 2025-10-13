'use client';
import { useState } from 'react';
import Hide from './hide/page';
import Reveal from './reveal/page';
import './page.css';

export default function Home() {
    const [tab, setTab] = useState('hide');

    return (
        <div className="container">
            <div className="tabs">
                <button className={tab === 'hide' ? 'active' : ''} onClick={() => setTab('hide')} >
                    Hide
                </button>
                <button className={tab === 'reveal' ? 'active' : ''} onClick={() => setTab('reveal')} >
                    Reveal
                </button>
            </div>
            <div className="tab-content">
                {tab === 'hide' ? <Hide embedded /> : <Reveal embedded />}
            </div>
        </div>
    );
}
