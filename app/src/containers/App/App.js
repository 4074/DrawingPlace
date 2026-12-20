import React, { Component } from 'react'
import { connect } from 'react-redux'
import { Outlet } from 'react-router'

import { load as loadUser, toggleLogin } from 'redux/modules/auth'

import Header from '../Header/Header'
import './App.scss'

import { Login } from 'containers'

class App extends Component {

    constructor(props) {
        super(props)

        this.handleLoginVisible = this.handleLoginVisible.bind(this)
    }

    componentDidMount() {
        if (!this.props.auth.user) {
            this.props.loadUser()
        }
    }

    handleLoginVisible(visible) {
        this.props.toggleLogin(visible)
    }

    render() {
        return (
            <div>
                <Header onLogin={this.handleLoginVisible} />
                <div className="content">
                    <Outlet />
                </div>
                <Login/>
            </div>
        )
    }
}

export default connect(
    (state) => ({ auth: state.auth }),
    { loadUser, toggleLogin }
)(App)