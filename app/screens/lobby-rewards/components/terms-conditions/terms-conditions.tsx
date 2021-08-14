import * as React from 'react'
import { View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'

import { config } from '@config'

import { styles } from './terms-conditions.styles'

export interface TermsConditionsProps {}

export const TermsConditions: React.FunctionComponent<TermsConditionsProps> = () => {
  return (
    <View style={styles.Container}>
      <ProgressWebView source={{ uri: config.STATIC_SCREENS.REWARDS_TERMS_CONDITIONS }} style={styles.ProgressWebView} />
    </View>
  )
}
