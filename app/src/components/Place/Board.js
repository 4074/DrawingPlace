import React, { Component } from 'react'
import { withLocale } from 'i18n'

import Canvas from './Canvas'
import Plate from './Plate'

import './styles/Board.scss'

class Board extends Component {

    state = {
        location: {
            x: 0,
            y: 0
        },
        ratio: 1,
        editable: true,
        duration: 0,
        spacePressed: false,
        grabbing: false
    }

    constructor(props) {
        super(props)
        this.handleMove = this.handleMove.bind(this)
        this.handleRatio = this.handleRatio.bind(this)
        this.handleDraw = this.handleDraw.bind(this)
        this.handleNoColorClick = this.handleNoColorClick.bind(this)
        this.handlePanStateChange = this.handlePanStateChange.bind(this)
    }

    handlePanStateChange({ spacePressed, grabbing }) {
        this.setState({
            spacePressed,
            grabbing
        })
    }

    handleMove(point) {
        this.setState({
            location: point
        })
    }

    handleRatio(ratio) {
        this.setState({
            ratio
        })
    }

    handleNoColorClick() {
        const { messageApi, t } = this.props
        if (messageApi) {
            messageApi.warning({
                content: t.board.selectColorTip,
                key: 'select-color-tip',
                duration: 4
            })
        }
    }

    handleDraw(params) {
        let delay = this.props.delay

        if (!delay || delay <= 0) {
            this.props.onDraw(params)
            return
        }

        this.setState({
            editable: false,
            duration: delay
        })
        
        const timer = setInterval(() => {
            delay --
            this.setState({
                duration: delay
            })
            if (delay === 0) {
                clearInterval(timer)
                this.setState({
                    editable: true
                })
            }
        }, 1000)
        this.props.onDraw(params)
    }

    render() {
        const { dataSource, color, colors, delay, onlineCount = 0, t } = this.props
        return (
            <div className="place-board-warp">
                <div className="board-info">
                    <div className="info-ratio">
                        {t.board.zoom}X{this.state.ratio}
                    </div>
                    <div className="info-color">
                        <span>{t.board.selectedColor}</span>
                        {color ? (
                            <span className="selected-color">
                                <span className="selected-color-swatch" style={{ backgroundColor: color }} />
                                <span className="selected-color-value">{color.toUpperCase()}</span>
                            </span>
                        ) : (
                            <span className="selected-color-empty">{t.board.noColor}</span>
                        )}
                    </div>
                    <div className="info-location">
                        {t.board.coordinates}{`(${this.state.location.x}, ${this.state.location.y})`}
                    </div>
                    <div className="info-delay">
                        {t.board.countdown}
                        {delay === 0 ? (
                            <span className="cooldown-bypass">{t.board.noCooldown}</span>
                        ) : (
                            <><span>{this.state.duration}</span> {t.board.seconds}</>
                        )}
                    </div>
                    <div className="info-online">
                        <span className="online-dot" />
                        <span>{t.board.online}</span>
                        <span className="online-count">{onlineCount}</span>
                    </div>
                </div>
                <div
                    style={{
                        cursor: this.state.grabbing
                            ? 'grabbing'
                            : this.state.spacePressed
                                ? 'grab'
                                : (this.state.editable ? 'default' : 'wait')
                    }}
                >
                    <Canvas
                        dataSource={dataSource}
                        color={color}
                        onMove={this.handleMove}
                        onResetColor={() => {this.props.onSelectColor(null)}}
                        onDraw={this.handleDraw}
                        onNoColorClick={this.handleNoColorClick}
                        onRatio={this.handleRatio}
                        onPanStateChange={this.handlePanStateChange}
                        editable={this.state.editable}
                    />
                </div>
                
                <Plate onSelectColor={this.props.onSelectColor} dataSource={colors} color={color} />

                <div className="place-board-description">
                    <span>{t.board.tip1}</span>
                    <span>{t.board.tip2}</span>
                    <span>{t.board.tip3}</span>
                    <span>{t.board.tip4(typeof delay === 'number' ? delay : 5)}</span>
                </div>
            </div>
        )
    }
}

export default withLocale(Board)