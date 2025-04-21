import { I18n } from 'i18n-js'
import { TranslateOptions } from 'i18n-js/typings/typing'
import { deepMergeObjects } from '@utils'

const en = require('./en')

const translations = { en }

const i18n = new I18n(translations)

// Currently making locale to 'en'. Add packages like 'expo-local-authentication' to translate to other locales.
i18n.locale = 'en'
i18n.defaultLocale = 'en'

/**
 * Translates text.
 *
 * @param key The i18n key.
 * @param options
 */
export const translate = (key: string, options?: TranslateOptions): string => (key ? i18n.t(key, options) : '')

export const mergeRemoteEnMessages = (remoteMessages: Record<string, any>): void => {
  i18n.translations.en = deepMergeObjects(en, remoteMessages)
}