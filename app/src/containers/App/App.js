import React, { Component } from 'react'
import { Outlet } from 'react-router'

import Header from '../Header/Header'
import './App.scss'

export default class App extends Component {
    render() {
        return (
            <div>
                <Header />
                <div className="content">
                    <Outlet />
                </div>
            </div>
        )
    }
}