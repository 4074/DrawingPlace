import express from 'express'

import {
    HomeController,
    PlaceController
} from './controllers'

const router = express.Router()

router.use('/home', HomeController)
router.use('/place', PlaceController)

export default router