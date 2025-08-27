

import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
    const [state, setState] = useState(() => {
        try {
        const raw = localStorage.getItem(key);
        return raw !== null ? JSON.parse(raw) : initialValue;
        } catch {
        return initialValue;
        }
    });

    useEffect(() => {
        try {
        localStorage.setItem(key, JSON.stringify(state));
        } catch (e) {
        console.error(`Error guardando "${key}" en localStorage:`, e);
        }
    }, [key, state]);

    return [state, setState];
}
