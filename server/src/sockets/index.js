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

    io.of('/socket/place').on('connection', (socket) => {
        place(socket)
    })
}
