import config from '../config'
import { jsonit, isValidCheatKey } from '../utils'
import { PlaceService } from '../services'

const COOLDOWN_GRACE_MS = 200

export default function draw(socket, namespace) {
    const socketKey = (socket.handshake.auth && socket.handshake.auth.key) || (socket.handshake.query && socket.handshake.query.key)
    const isCheat = isValidCheatKey(socketKey)
    const cooldownMs = Math.max(0, config.app.drawDelay * 1000 - COOLDOWN_GRACE_MS)
    let lastDrawAt = 0

    const broadcastOnlineCount = () => {
        if (namespace) {
            namespace.emit('onlineCount', namespace.sockets.size)
        }
    }

    broadcastOnlineCount()

    socket.on('getOnlineCount', (cb) => {
        if (typeof cb === 'function' && namespace) {
            cb(namespace.sockets.size)
        }
    })

    socket.on('disconnect', () => {
        broadcastOnlineCount()
    })

    socket.on('draw', (params, cb) => {
        if (!isCheat && cooldownMs > 0) {
            const now = Date.now()
            if (now - lastDrawAt < cooldownMs) {
                if (typeof cb === 'function') {
                    cb(jsonit(false, 'cooldown'))
                }
                return
            }
            lastDrawAt = now
        }

        console.log(params)
        const { data } = params
        socket.emit('draw', data)
        socket.broadcast.emit('draw', data)
        if (typeof cb === 'function') {
            cb(jsonit(true))
        }

        // save to database
        PlaceService.createAction({
            point: data
        })

        PlaceService.savePoint({
            ...data
        })
    })
}