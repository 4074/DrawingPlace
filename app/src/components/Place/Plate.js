import React, { Component } from 'react'
import { ColorPicker } from 'antd'
import { withLocale } from 'i18n'

import './styles/Plate.scss'

class Plate extends Component {

    state = {
        customColor: '#057197'
    }

    handleClick(color) {
        this.props.onSelectColor(color)
    }

    handleCustomColorChange = (value) => {
        const hex = value.toHexString().toLowerCase()
        this.setState({ customColor: hex })
        this.props.onSelectColor(hex)
    }

    render() {
        const { dataSource, color, t } = this.props
        const normalizedColor = color ? color.toLowerCase() : null
        const presetSet = new Set(dataSource.map(item => ('#' + item).toLowerCase()))
        const isCustomActive = Boolean(normalizedColor && !presetSet.has(normalizedColor))

        return (
            <div className="board-plate">
                {
                    dataSource.map(item => {
                        const hex = '#' + item
                        const isSelected = normalizedColor === hex.toLowerCase()
                        return (
                            <div className={`plate-item${isSelected ? ' active' : ''}`} key={item}>
                                <div
                                    className="plate-swatch"
                                    style={{ background: hex }}
                                    title={hex.toUpperCase()}
                                    onClick={this.handleClick.bind(this, hex)}
                                />
                            </div>
                        )
                    })
                }
                <div className={`plate-item plate-picker${isCustomActive ? ' active' : ''}`}>
                    <ColorPicker
                        value={isCustomActive ? normalizedColor : this.state.customColor}
                        format="hex"
                        disabledAlpha
                        placement="topRight"
                        onChange={this.handleCustomColorChange}
                    >
                        <div
                            className={`plate-swatch plate-picker-trigger${isCustomActive ? ' is-custom' : ''}`}
                            style={isCustomActive ? { background: normalizedColor } : undefined}
                            title={isCustomActive ? `${t.board.customColor}: ${normalizedColor.toUpperCase()}` : t.board.customColor}
                        >
                            {!isCustomActive && <span className="picker-plus">+</span>}
                        </div>
                    </ColorPicker>
                </div>
            </div>
        )
    }
}

export default withLocale(Plate)