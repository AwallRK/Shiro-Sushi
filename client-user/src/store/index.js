import { legacy_createStore as createStore, applyMiddleware} from "redux";

import {foodReducer} from '../store/reducers/foodReducer'

import thunk from 'redux-thunk'

const rootReducer = foodReducer


let store = createStore(rootReducer, applyMiddleware(thunk));

export default store;