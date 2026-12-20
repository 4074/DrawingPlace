import { Server } from 'socket.io'

import chat from './chat'
import place from './place'

export default function(server) {
    const io = new Server(server, {
        allowEIO3: true
    })
    io.of('/socket/chat').on('connection', (socket) => {
        chat(socket)
    })

    const placeNs = io.of('/socket/place')
    placeNs.on('connection', (socket) => {
        place(socket, placeNs)
    })
}
