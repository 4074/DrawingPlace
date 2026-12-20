import React from 'react'
import { useLocale } from 'i18n'
import './Error.scss'

export default function Forbidden() {
    const { t } = useLocale()
    return (
        <div className="container error">
            <h1>403</h1>
            <p>{t.error.forbidden}</p>
        </div>
    )
}