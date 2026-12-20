import { legacy_createStore as _createStore, applyMiddleware } from 'redux'
import createMiddleware from './middleware/clientMiddleware'
import reducer from './modules/reducer'

export default function createStore(client, socket, data) {
    const middleware = [createMiddleware(client, socket)]

    const finalCreateStore = applyMiddleware(...middleware)(_createStore)

    const store = finalCreateStore(reducer, data)

    return store
}