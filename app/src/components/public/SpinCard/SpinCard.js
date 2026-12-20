import React, { Component } from 'react'
import classNames from 'classnames'
import { Spin, Button } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { withLocale } from 'i18n'
import './SpinCard.scss'

class SpinCard extends Component {

    handleRetry() {
        const { onRetry } = this.props
        if (typeof onRetry === 'function') {
            onRetry()
        }
    }
    render() {
        const { className, children, loading, error, errorMessage, t } = this.props
        // TODO error 渐进过渡效果
        return (
            <div className={classNames('pm-spin-card', className)}>
                <Spin spinning={loading}>
                    {children}
                </Spin>
                {
                    error &&
                    <div className="pm-spin-card-error">
                        <div className="error-message"><CloseCircleOutlined /> {errorMessage || t.common.saveFailed}</div>
                        <Button type="primary" className="btn-retry" onClick={this.handleRetry.bind(this)}>{t.common.retry}</Button>
                    </div>
                }
            </div>
        )
    }
}

export default withLocale(SpinCard)