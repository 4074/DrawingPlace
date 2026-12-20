import React from 'react'
import './Error.scss'

export default function Forbidden() {
    return (
        <div className="container error">
            <h1>403</h1>
            <p>您没有该页面权限~~</p>
        </div>
    )
}