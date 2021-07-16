import * as React from 'react'
import ProgressWebView from 'react-native-progress-webview'
import {
  View,
} from 'react-native'
import { URL } from '../../../static-screen-urls'
import { styles } from './faqs.styles'

const ITEM_HEIGHT = 75
export interface FaqsProps {
}

export const Faqs: React.FunctionComponent<FaqsProps> = props => {
  return (
    <View style={styles.Container}>
      <ProgressWebView
        source={{ uri: URL.REWARDS_FAQ }}
      />
    </View>
  )
}
