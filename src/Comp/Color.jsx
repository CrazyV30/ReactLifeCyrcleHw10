import { useEffect } from 'react';
export default function Color({ color }) {
    useEffect(() => {
        console.log(`Color component mounted with color: ${color}`);
    }, [color]);

    return (
        <div style={{ backgroundColor: color, width: '300px', height: '300px' }}>
        </div>
    );
}