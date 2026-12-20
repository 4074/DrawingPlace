/**
 * Created by dwfn3398 on 2017/3/6.
 */

import React, { Component } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import {
    App,
    Login,
    Place,
    NotFound
} from 'containers'

export default class AppWithRoutes extends Component {
    render() {
        return (
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<App />}>
                        <Route index element={<Place />} />
                        <Route path="login" element={<Login />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        )
    }
}