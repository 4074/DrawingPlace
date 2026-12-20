import React from 'react'
import { useLocale } from 'i18n'
import './Error.scss'

export default function NotFound() {
    const { t } = useLocale()
    return (
        <div className="container error">
            <h1>404</h1>
            <p>{t.error.notFound}</p>
        </div>
    )
}