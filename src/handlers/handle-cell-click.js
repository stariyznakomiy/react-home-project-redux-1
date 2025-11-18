import { ACTION_TYPES } from '../constants';
import { store } from '../store';

export const handleCellClick = (cellIndex) => {
    store.dispatch({
        type: ACTION_TYPES.MOVE,
        payload: { cellIndex },
    });
};
