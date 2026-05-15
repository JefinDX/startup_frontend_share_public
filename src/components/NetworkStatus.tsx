import { useState, useEffect } from 'react';
import { Network } from '@capacitor/network';

export const NetworkStatus = () => {
    const [isConnected, setIsConnected] = useState(true);
    const [connectionType, setConnectionType] = useState('unknown');

    useEffect(() => {
        let listener: any; // or PluginListenerHandle

        const setup = async () => {
            const status = await Network.getStatus();
            setIsConnected(status.connected);
            setConnectionType(status.connectionType);

            listener = await Network.addListener('networkStatusChange', (status) => {
                setIsConnected(status.connected);
                setConnectionType(status.connectionType);
            });
        };

        setup();

        return () => {
            if (listener) {
                listener.remove();
            }
        };
    }, []);


    // useEffect(() => {
    //     const checkStatus = async () => {
    //         const status = await Network.getStatus();
    //         setIsConnected(status.connected);
    //         setConnectionType(status.connectionType);
    //     };

    //     checkStatus();

    //     const listener = Network.addListener('networkStatusChange', (status) => {
    //         setIsConnected(status.connected);
    //         setConnectionType(status.connectionType);
    //     });

    //     return () => {
    //         listener.remove(); // no await
    //     };
    // }, []);


    // useEffect(() => {
    //     // Check initial status
    //     const checkStatus = async () => {
    //         const status = await Network.getStatus();
    //         setIsConnected(status.connected);
    //         setConnectionType(status.connectionType);
    //     };

    //     checkStatus();

    //     // Listen for changes
    //     const listener = Network.addListener('networkStatusChange', (status) => {
    //         setIsConnected(status.connected);
    //         setConnectionType(status.connectionType);
    //     });

    //     // Cleanup
    //     return async () => {
    //         await listener.remove();
    //     };
    // }, []);

    return (
        <div>
            <h2>Network Status</h2>
            <p>
                Connected: <strong>{isConnected ? '✓ Yes' : '✗ No'}</strong>
            </p>
            <p>Connection Type: <strong>{connectionType}</strong></p>
            {!isConnected && (
                <div style={{ color: 'red', padding: '10px', backgroundColor: '#ffe0e0' }}>
                    ⚠️ No internet connection
                </div>
            )}
        </div>
    );
};