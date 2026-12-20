import mongoose from 'mongoose'
import config from './config'

const connection = mongoose.connect(`mongodb://${config.mongo.host}/${config.mongo.name}`)

connection
    .then(() => {
        console.log('mongo connected')
    })
    .catch((err) => {
        console.error(err)
    })

export default connection