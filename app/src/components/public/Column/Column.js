import React, { Component } from 'react'
import './Column.scss'

export default class Column extends Component {
    render() {
        return (
            <div className="pm-column">
                {this.props.children}
            </div>
        )
    }
}

export class ColumnWrap extends Component {
    render() {
        return (
            <div className="pm-column-wrap">
                {this.props.children}
            </div>
        )
    }
}