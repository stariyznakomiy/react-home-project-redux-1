import { moveAction } from '../actions';

export const handleCellClick = (cellIndex, dispatch) => {
    dispatch(moveAction(cellIndex));
};
