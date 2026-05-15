import { useState, useEffect } from 'react';
import { Network } from '@capacitor/network';

export const useNetworkStatus = () => {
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


    //   useEffect(() => {
    //     const checkStatus = async () => {
    //       const status = await Network.getStatus();
    //       setIsConnected(status.connected);
    //       setConnectionType(status.connectionType);
    //     };

    //     checkStatus();

    //     const listener = Network.addListener('networkStatusChange', (status) => {
    //       setIsConnected(status.connected);
    //       setConnectionType(status.connectionType);
    //     });

    //     return async () => {
    //       await listener.remove();
    //     };
    //   }, []);

    return { isConnected, connectionType };
};