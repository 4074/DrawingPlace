import mongoose from 'mongoose'
import session from 'express-session'
import MongoStore from 'connect-mongo'

import config from './config'

export default function initSession() {
    const storeOptions = {
        clientPromise: mongoose.connection.asPromise().then((conn) => conn.getClient())
    }
    if (config.mongo.name) {
        storeOptions.dbName = config.mongo.name
    }

    const store = MongoStore.create(storeOptions)
    store.collectionP.catch(() => {})

    const sess = {
        name: config.app.name + '-session',
        secret: config.app.sessionSecret,
        store,
        resave: true,
        saveUninitialized: true,
        cookie: {
            httpOnly: false,
            maxAge: 30 * 24 * 3600 * 1000
        }
    }

    return session(sess)
}