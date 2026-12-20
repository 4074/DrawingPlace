import React, { createContext, useContext, useState, useMemo, useCallback } from 'react'
import { ConfigProvider, App as AntdApp } from 'antd'
import enUS from 'antd/locale/en_US'
import zhCN from 'antd/locale/zh_CN'

const STORAGE_KEY = 'place-locale'

const translations = {
    zh: {
        header: {
            logout: '退出登录',
            login: '登录',
            switchLang: 'EN',
            switchLangTitle: 'Switch to English'
        },
        board: {
            zoom: '绘板缩放：',
            coordinates: '坐标：',
            selectedColor: '当前颜色：',
            noColor: '未选择',
            countdown: '倒计时：',
            seconds: '秒',
            tip1: '1. 选择颜色后，点击绘板可以画一个点',
            tip2: '2. 鼠标滚轮向上为放大绘板(macOS相反)',
            tip3: '3. 放大后，按住鼠标左键可拖动绘板',
            tip4: (delay) => `4. ${delay}秒可画一个点，开始玩耍吧～`,
            selectColorTip: '请先在下方调色板中选择一个颜色'
        },
        auth: {
            loginTitle: '登录',
            signupTitle: '注册',
            usernamePlaceholder: '用户名',
            passwordPlaceholder: '密码',
            passwordAgainPlaceholder: '确认密码',
            usernameRequired: '请输入用户名！',
            passwordRequired: '请输入密码！',
            passwordAgainRequired: '请再次输入密码！',
            switchToSignup: '注册帐号？',
            switchToLogin: '已有帐号，直接登录？',
            loginButton: '登录',
            signupButton: '注册',
            duplicateUsername: '用户名已存在'
        },
        error: {
            notFound: '页面不存在了啦~~',
            forbidden: '您没有该页面权限~~'
        },
        common: {
            saveFailed: '保存失败',
            retry: '重试',
            add: '添加'
        }
    },
    en: {
        header: {
            logout: 'Log out',
            login: 'Log in',
            switchLang: '中文',
            switchLangTitle: '切换到中文'
        },
        board: {
            zoom: 'Zoom: ',
            coordinates: 'Position: ',
            selectedColor: 'Color: ',
            noColor: 'None',
            countdown: 'Cooldown: ',
            seconds: 's',
            tip1: '1. Select a color below, then click the board to draw a pixel',
            tip2: '2. Scroll up to zoom in (reversed on macOS)',
            tip3: '3. Drag with the left mouse button to pan when zoomed in',
            tip4: (delay) => `4. Draw one pixel every ${delay}s — have fun!`,
            selectColorTip: 'Please select a color from the palette below first'
        },
        auth: {
            loginTitle: 'Log In',
            signupTitle: 'Sign Up',
            usernamePlaceholder: 'Username',
            passwordPlaceholder: 'Password',
            passwordAgainPlaceholder: 'Confirm Password',
            usernameRequired: 'Please input your username!',
            passwordRequired: 'Please input your password!',
            passwordAgainRequired: 'Please input your password again!',
            switchToSignup: 'Create an account?',
            switchToLogin: 'Already have an account? Log in',
            loginButton: 'Log In',
            signupButton: 'Sign Up',
            duplicateUsername: 'Username already exists'
        },
        error: {
            notFound: 'Page not found~~',
            forbidden: 'You do not have permission to view this page~~'
        },
        common: {
            saveFailed: 'Failed to save',
            retry: 'Retry',
            add: 'Add'
        }
    }
}

function getInitialLocale() {
    try {
        const params = new URLSearchParams(window.location.search)
        const queryLang = params.get('lang')
        if (queryLang === 'en' || queryLang === 'zh') {
            return queryLang
        }
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'en' || saved === 'zh') {
            return saved
        }
    } catch (e) {
        // ignore storage errors
    }
    return 'zh'
}

const LocaleContext = createContext({
    locale: 'zh',
    t: translations.zh,
    setLocale: () => {},
    toggleLocale: () => {}
})

export function LocaleProvider({ theme, children }) {
    const [locale, setLocaleState] = useState(getInitialLocale)

    const setLocale = useCallback((nextLocale) => {
        if (nextLocale !== 'zh' && nextLocale !== 'en') return
        setLocaleState(nextLocale)
        try {
            window.localStorage.setItem(STORAGE_KEY, nextLocale)
        } catch (e) {
            // ignore storage errors
        }
    }, [])

    const toggleLocale = useCallback(() => {
        setLocale(locale === 'zh' ? 'en' : 'zh')
    }, [locale, setLocale])

    const value = useMemo(() => ({
        locale,
        t: translations[locale] || translations.zh,
        setLocale,
        toggleLocale
    }), [locale, setLocale, toggleLocale])

    const antdLocale = locale === 'en' ? enUS : zhCN

    return (
        <LocaleContext.Provider value={value}>
            <ConfigProvider theme={theme} locale={antdLocale}>
                <AntdApp>
                    {children}
                </AntdApp>
            </ConfigProvider>
        </LocaleContext.Provider>
    )
}

export function useLocale() {
    return useContext(LocaleContext)
}

export function withLocale(WrappedComponent) {
    return function WithLocaleComponent(props) {
        const localeCtx = useLocale()
        const { message } = AntdApp.useApp()
        return <WrappedComponent {...props} {...localeCtx} messageApi={message} />
    }
}
