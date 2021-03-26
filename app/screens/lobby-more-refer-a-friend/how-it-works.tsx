import * as React from 'react'
import ProgressWebView from 'react-native-progress-webview'

import {

  View,
} from 'react-native'

import { styles } from './lobby-more-refer-a-friend.styles'

const ITEM_HEIGHT = 75

export interface HowItWorksProps {
}

export const HowItWorks: React.FunctionComponent<HowItWorksProps> = props => {
  return (
    <View style={styles.Container}>
      <ProgressWebView
        source={{ uri: 'https://www.pokerbaazi.com/promotions' }}
      />
    </View>
  )
}
