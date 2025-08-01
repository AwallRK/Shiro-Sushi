import { legacy_createStore as createStore, applyMiddleware, combineReducers} from "redux";
import {categoryReducer} from './reducers/categoryReducer'
import {foodReducer} from './reducers/foodReducer'
import {ingredientReducer} from './reducers/ingredientReducer'
import thunk from 'redux-thunk'

const rootReducer = combineReducers({foods: foodReducer, categories:categoryReducer, ingredients:ingredientReducer })


let store = createStore(rootReducer, applyMiddleware(thunk));

export default store;