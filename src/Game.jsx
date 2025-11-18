import { useState, useEffect } from 'react';
import { GameLayout } from './GameLayout';
import { store } from './store';

export const Game = () => {
    const [, updateState] = useState();
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            updateState({});
        });
        return unsubscribe;
    }, []);

    return <GameLayout />;
};
