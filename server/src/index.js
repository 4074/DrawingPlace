import express from 'express'
import bodyParser from 'body-parser'
import http from 'http'
import path from 'path'

import config from './config'
import './connection'
import session from './session'
import api from './api'
import Socket from './sockets'

const app = express()

app.set('trust proxy', 1)

app.get('/healthz', (req, res) => {
    res.status(200).send('ok')
})

app.use(express.static(path.resolve(__dirname, '../../app/build')))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use(session())

app.use((req, res, next) => {
    if (req.path.indexOf('/api') === 0) {
        return next()
    }
    
    res.sendFile(path.resolve(__dirname, '../../app/build/index.html'))
})

app.use('/api', api)

const server = http.Server(app)
Socket(server)

server.listen(config.app.port, '0.0.0.0', (err) => {
    if (err) {
        console.error(err)
    } else {
        console.info(`app is running on ${config.app.port}`)
    }
})