import { combineReducers } from 'redux'

import chat from './chat'
import place from './place'

export default combineReducers({
    chat,
    place
})