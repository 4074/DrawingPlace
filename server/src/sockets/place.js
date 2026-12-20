import { jsonit } from '../utils'
import { PlaceService } from '../services'

export default function draw(socket) {
    socket.on('draw', (params, cb) => {
        console.log(params)
        const { data } = params
        socket.emit('draw', data)
        socket.broadcast.emit('draw', data)
        cb(jsonit(true))

        // save to database
        PlaceService.createAction({
            point: data
        })

        PlaceService.savePoint({
            ...data
        })
    })
}