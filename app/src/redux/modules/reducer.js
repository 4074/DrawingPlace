import { combineReducers } from 'redux'

import auth from './auth'
import chat from './chat'
import place from './place'

export default combineReducers({
    auth,
    chat,
    place
})