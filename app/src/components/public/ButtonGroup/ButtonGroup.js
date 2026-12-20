import React, { Component } from 'react'
import { Button, Space } from 'antd'
import './ButtonGroup.scss'

export default class ButtonGroup extends Component {
    handleClick(index) {
        if (typeof this.props.onChange === 'function') {
            this.props.onChange(index)
        }
    }
    
    render() {
        const { dataSource, active }  = this.props

        return (
            <Space.Compact className="button-group">
                {dataSource && dataSource.map((item, index) =>
                    <Button key={index} data-index={index} type={active === index ? 'primary' : 'default'} onClick={this.handleClick.bind(this, index)}>{item}</Button>
                )}
            </Space.Compact>
        )
    }
}