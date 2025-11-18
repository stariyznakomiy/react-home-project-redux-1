import { ACTION_TYPES } from '../constants';
import { store } from '../store';

export const handleRestart = () => {
    store.dispatch({ type: ACTION_TYPES.RESTART });
};
