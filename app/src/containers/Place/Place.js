import React, { Component } from 'react'
import { connect } from 'react-redux'

import { isLoaded, load, selectColor, draw, listenDraw } from 'redux/modules/place'

import { Spin } from 'antd'
import { PlaceBoard } from 'components'
import './Place.scss'

class Place extends Component {
    
    componentDidMount() {
        const { place, load, listenDraw } = this.props
        if (!isLoaded(place)) {
            load()
        }
        listenDraw()
    }

    handleKeyPress(event) {
        console.log(event)
    }

    handleSelectColor(color) {
        this.props.selectColor(color)
    }

    handleDraw(params) {
        this.props.draw(params)
    }

    render() {
        const { place } = this.props

        return (
            <Spin spinning={Boolean(place.loading)}>
                <div className="place">
                    {
                        isLoaded(place) &&
                        <PlaceBoard
                            dataSource={place.data.points}
                            colors={place.data.colors}
                            delay={place.data.delay}
                            color={place.color}
                            onSelectColor={this.handleSelectColor.bind(this)}
                            onDraw={this.handleDraw.bind(this)}
                        />
                    }
                </div>
            </Spin>
        )
    }
}

export default connect(
    (state) => ({ place: state.place }),
    { load, selectColor, draw, listenDraw }
)(Place)