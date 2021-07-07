import * as React from 'react'
import ProgressWebView from 'react-native-progress-webview'
import {
  View,
} from 'react-native'
import { URL } from '../../../static-screen-urls'
import { styles } from './terms-conditions.styles'

const ITEM_HEIGHT = 700
export interface TermsConditionsProps {
}

export const TermsConditions: React.FunctionComponent<TermsConditionsProps> = props => {
  return (
    <View style={styles.Container}>
      <ProgressWebView
        source={{ uri: URL.NEED_HELP }}
        style={{
          height: ITEM_HEIGHT
        }}
      />
    </View>
  )
}
