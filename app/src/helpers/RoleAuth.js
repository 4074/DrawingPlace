import React, { Component } from 'react'
import { Forbidden } from 'containers'

export default class RoleAuth extends Component {
    hasPermission() {
        const { location, user } = this.props
        if (!location || !user) return true

        const pipelines = [common, summary]

        for (const pip of pipelines) {
            const isPass = pip(location.pathname, user)
            if (typeof isPass === 'boolean') {
                return isPass
            }
        }

        return true
    }

    render() {
        return this.hasPermission() ? this.props.children : <Forbidden />
    }
}

function common(pathname, user) {
    if (/^\/excel$/.test(pathname)) {
        return user.role >= 1
    }
}

function summary(pathname, user) {
    if (/^\/summary/.test(pathname)) {
        return user.role >= 1
    }
}