import * as React from 'react'
import { Platform, StatusBar, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import { useStores } from '../../models/root-store'
import { webviewScreenStyles as styles } from './webview-component.styles'
import WebView from 'react-native-webview'
import { LoginHeader } from '..'
import { useNavigation } from '@react-navigation/native'
import { WebviewScreenProps } from './webview-component.props'
import { Color } from '../../utils/colors'
import { SafeAreaView } from 'react-native-safe-area-context'

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const WebviewScreen: React.FunctionComponent<WebviewScreenProps> = props => {
  // const { someStore } = useStores()

  // let headerHeight = 44 + insets.top
  // const footerHeight = 50 + (insets.bottom === 0 ? 12 : 0)
  const navigation = useNavigation()
  const { uri } = props.route.params
  // This is an experimentally defined fix for Android without notches.
  // if (headerHeight <= 68) headerHeight += 10
  const isIOS = Platform.OS === 'ios'
  return useObserver(() => (
    <SafeAreaView
      edges={Platform.OS === 'ios' ? ['bottom'] : []}
      style={{
        flex: 1,
        backgroundColor: Color.GREY_FAB,
      }}
    >
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} />
      {/* <LoginHeader */}
      {/*  navigation={navigation} */}
      {/*  title={headerTitle} */}
      {/*  style={{ */}
      {/*    // height: headerHeight, */}
      {/*    // paddingTop: headerHeight - 40, */}
      {/*    paddingHorizontal: 10, */}
      {/*    zIndex: 1000, */}
      {/*  }} */}
      {/* /> */}
      <WebView
        source={{ uri: uri }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
    </SafeAreaView>
  ))
}

export const screenOptions = navData => {
  return {
    headerShown: true,
    headerTitle: navData.route.params.headerTitle,
  }
}
