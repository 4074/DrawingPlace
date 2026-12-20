import React, { Component } from 'react'
import { Form, Input, Button } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { withLocale } from 'i18n'

import './styles/LoginForm.scss'

const FormItem = Form.Item

class NormalLoginForm extends Component {

    constructor(props) {
        super(props)

        this.handleModeChange = this.handleModeChange.bind(this)
        this.handleFinish = this.handleFinish.bind(this)
    }

    handleFinish(values) {
        if (typeof this.props.onSubmit === 'function') {
            this.props.onSubmit(values)
        }
    }

    handleModeChange() {
        const { mode, onModeChange } = this.props
        onModeChange(mode === 'login' ? 'signup' : 'login')
    }

    render() {
        const { mode, loading, t } = this.props
        return (
            <Form onFinish={this.handleFinish} className="login-form">
                <FormItem
                    name="username"
                    rules={[{ required: true, message: t.auth.usernameRequired }]}
                >
                    <Input prefix={<UserOutlined style={{ fontSize: 13 }} />} placeholder={t.auth.usernamePlaceholder} />
                </FormItem>
                <FormItem
                    name="password"
                    rules={[{ required: true, message: t.auth.passwordRequired }]}
                >
                    <Input prefix={<LockOutlined style={{ fontSize: 13 }} />} type="password" placeholder={t.auth.passwordPlaceholder} />
                </FormItem>
                {
                    mode === 'signup' &&
                    <FormItem
                        name="password_again"
                        rules={[{ required: true, message: t.auth.passwordAgainRequired }]}
                    >
                        <Input prefix={<LockOutlined style={{ fontSize: 13 }} />} type="password" placeholder={t.auth.passwordAgainPlaceholder} />
                    </FormItem>
                }
                <FormItem>
                    <a className="login-form-forgot" onClick={this.handleModeChange}>
                        {
                            mode === 'login' ? t.auth.switchToSignup : t.auth.switchToLogin
                        }
                    </a>
                    <Button type="primary" htmlType="submit" loading={loading} className="login-form-button">
                        {
                            mode === 'login' ? t.auth.loginButton : t.auth.signupButton
                        }
                    </Button>
                </FormItem>
            </Form>
        )
    }
}

export default withLocale(NormalLoginForm)
