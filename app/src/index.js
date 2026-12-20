import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { ConfigProvider } from 'antd'

import createStore from './redux/create'
import ApiClient from './helpers/ApiClient'
import SocketClient from './helpers/SocketClient'

import App from './App'

const client = new ApiClient()
const socket = new SocketClient()
const dest = document.getElementById('root')
const store = createStore(client, socket, window.__data)

window.__store = {}

const antdTheme = {
    token: {
        colorPrimary: '#057197',
        colorBorder: '#ebebeb',
        colorText: '#666'
    },
    components: {
        Input: {
            colorBorder: '#e0e0e0'
        }
    }
}

const root = createRoot(dest)

const render = (Component) => {
    root.render(
        <ConfigProvider theme={antdTheme}>
            <Provider store={store} key="provider">
                <Component client={client} />
            </Provider>
        </ConfigProvider>
    )
}

render(App)

if (module.hot) {
    module.hot.accept('./App', () => {
        render(App)
    })
}