import { useDispatch } from 'react-redux';
import { GameLayout } from './GameLayout';
import { handleRestart } from './handlers';

export const Game = () => {
    const dispatch = useDispatch();

    const onRestartClick = () => {
        handleRestart(dispatch);
    };

    return <GameLayout onRestartClick={onRestartClick} />;
};
