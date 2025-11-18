import { STATUS, PLAYER, ACTION_TYPES } from './constants';
import { checkWin, checkEmptyCell, createEmptyField } from './utils';

const initialState = {
    status: STATUS.TURN,
    currentPlayer: PLAYER.CROSS,
    field: createEmptyField(),
};

export const gameReducer = (state = initialState, action) => {
    const { type, payload } = action;

    switch (type) {
        case ACTION_TYPES.MOVE: {
            const { cellIndex } = payload;
            const { status, field, currentPlayer } = state;

            if (
                status === STATUS.WIN ||
                status === STATUS.DRAW ||
                field[cellIndex] !== PLAYER.NOBODY
            ) {
                return state;
            }

            const newField = [...field];
            newField[cellIndex] = currentPlayer;

            if (checkWin(newField, currentPlayer)) {
                return {
                    ...state,
                    status: STATUS.WIN,
                    field: newField,
                };
            } else if (checkEmptyCell(newField)) {
                return {
                    ...state,
                    currentPlayer: currentPlayer === PLAYER.CROSS ? PLAYER.NOUGHT : PLAYER.CROSS,
                    field: newField,
                };
            } else {
                return {
                    ...state,
                    status: STATUS.DRAW,
                    field: newField,
                };
            }
        }

        case ACTION_TYPES.RESTART: {
            return initialState;
        }

        default:
            return state;
    }
};
