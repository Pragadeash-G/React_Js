import { createStore } from 'redux';
import ReduceRedex, { initialstate } from './reduce';
export const Store = createStore(ReduceRedex,initialstate);
