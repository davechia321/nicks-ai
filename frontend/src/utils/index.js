import { useEffect, useState } from "react";

export function formatText(text) {
    // Apply formatting rules, e.g., bold, italic, headings, links
    return text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/__(.+?)__/g, '<i>$1</i>')
    // ... other formatting rules
}
export function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    if (Array.isArray(obj)) {
        return obj.map(deepClone);
    }
    const copy = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            copy[key] = deepClone(obj[key]);
        }
    }
    return copy;
}

export const useTimer = (beatTime) => {
    const [counter, setCounter] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setCounter(!counter);
        }, [beatTime])
    }, [counter])

    return counter
}