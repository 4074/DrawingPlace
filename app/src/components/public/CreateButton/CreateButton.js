import React, { Component } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import './CreateButton.scss'

export default class CreateButton extends Component {
    render() {
        const { title = '添加', icon, ...props } = this.props
        return (
            <div className="pm-create-button" {...props} >
                {icon || <PlusOutlined />}
                <span className="title">{title}</span>
            </div>
        )
    }
}