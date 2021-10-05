import * as React from 'react'
import { View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'

import { config } from '@config'

import { styles } from './faqs.styles'

export interface FaqsProps {}

export const Faqs: React.FunctionComponent<FaqsProps> = () => {
  return (
    <View style={styles.Container}>
      <ProgressWebView source={{ uri: config.STATIC_SCREENS.REWARDS_FAQ, showHeader: false }} />
    </View>
  )
}
