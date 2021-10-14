import * as React from 'react'
import { View } from 'react-native'
import ProgressWebView from 'react-native-progress-webview'

import { config } from '@config'

import { styles } from './all-tiers.styles'

export interface AllTiersProps {}

export const AllTiers: React.FunctionComponent<AllTiersProps> = () => {
  return (
    <View style={styles.Container}>
      <ProgressWebView source={{ uri: config.STATIC_SCREENS.FAQ, showHeader: false }} style={styles.ProgressWebView} />
    </View>
  )
}
