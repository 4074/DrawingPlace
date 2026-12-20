import { io } from 'socket.io-client'
import Utils from 'utils'

export default class SocketClient {
    constructor() {
        const key = Utils.getCheatKey()
        const options = key ? { auth: { key } } : undefined
        this.chat = io('/socket/chat')
        this.place = io('/socket/place', options)

        console.log('connecting')
        this.chat.on('connect', () => {
            console.log('chat connected')
        })
        this.place.on('connect', () => {
            console.log('place connected')
        })
    }

    emit(channel, event, params) {
        return new Promise((resolve, reject) => {
            channel.emit(event, {
                data: {
                    ...params
                }
            }, result => {
                resolve(result)
            })
        })
    }

    on(channel, event, cb) {
        channel.on(event, cb)
    }
}