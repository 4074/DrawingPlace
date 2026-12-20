import fs from 'fs'
import path from 'path'

const envPath = path.resolve(__dirname, '../.env')
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envPath)
}

const explicitUri = process.env.MONGODB_URI || process.env.MONGO_URI
const mongoHost = process.env.MONGO_HOST || 'localhost'
const explicitDbName = process.env.MONGO_DB || process.env.MONGO_NAME
const mongoName = explicitDbName || (explicitUri ? undefined : 'place')
const mongoUri = explicitUri || `mongodb://${mongoHost}/${mongoName}`

export default {
    app: {
        name: 'place',
        port: Number(process.env.PORT) || 5200,
        drawDelay: Number(process.env.DRAW_DELAY) || 2,
        cheatKey: process.env.CHEAT_KEY || ''
    },
    mongo: {
        uri: mongoUri,
        host: mongoHost,
        name: mongoName
    }
}