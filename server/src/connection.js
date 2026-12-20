import mongoose from 'mongoose'
import config from './config'

const connection = mongoose.connect(config.mongo.uri)

connection
    .then(() => {
        console.log('mongo connected')
    })
    .catch((err) => {
        console.error(err)
    })

export default connection