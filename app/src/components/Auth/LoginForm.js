import React, { Component } from 'react'
import { Form, Input, Button } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'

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
        const { mode, loading } = this.props
        return (
            <Form onFinish={this.handleFinish} className="login-form">
                <FormItem
                    name="username"
                    rules={[{ required: true, message: 'Please input your username!' }]}
                >
                    <Input prefix={<UserOutlined style={{ fontSize: 13 }} />} placeholder="Username" />
                </FormItem>
                <FormItem
                    name="password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input prefix={<LockOutlined style={{ fontSize: 13 }} />} type="password" placeholder="Password" />
                </FormItem>
                {
                    mode === 'signup' &&
                    <FormItem
                        name="password_again"
                        rules={[{ required: true, message: 'Please input your Password again!' }]}
                    >
                        <Input prefix={<LockOutlined style={{ fontSize: 13 }} />} type="password" placeholder="Password Again" />
                    </FormItem>
                }
                <FormItem>
                    <a className="login-form-forgot" onClick={this.handleModeChange}>
                        {
                            mode === 'login' ? '注册帐号？' : '已有帐号，直接登录？'
                        }
                    </a>
                    <Button type="primary" htmlType="submit" loading={loading} className="login-form-button">
                        {
                            mode === 'login' ? '登录' : '注册'
                        }
                    </Button>
                </FormItem>
            </Form>
        )
    }
}

export default NormalLoginForm
