import React, { Component } from 'react'
import { PlusOutlined } from '@ant-design/icons'
import { withLocale } from 'i18n'
import './CreateButton.scss'

class CreateButton extends Component {
    render() {
        const { title, icon, t, locale, setLocale, toggleLocale, messageApi, ...props } = this.props
        return (
            <div className="pm-create-button" {...props} >
                {icon || <PlusOutlined />}
                <span className="title">{title || t.common.add}</span>
            </div>
        )
    }
}

export default withLocale(CreateButton)