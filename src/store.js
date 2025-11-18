import { legacy_createStore as createStore } from 'redux';
import { gameReducer } from './gameReducer';

export const store = createStore(gameReducer);
