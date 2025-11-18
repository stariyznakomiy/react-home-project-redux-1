import { ACTION_TYPES } from '../constants';

export const moveAction = (index) => ({
    type: ACTION_TYPES.MOVE,
    payload: index,
});
