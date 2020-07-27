import * as React from 'react'
import WebView from 'react-native-webview'
import {useNavigation} from '@react-navigation/native'
import {WebviewScreenProps} from './webview-screen.props'

// {/*<StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} />*/}
// {/* <LoginHeader */}
// {/*  navigation={navigation} */}
// {/*  title={headerTitle} */}
// {/*  style={{ */}
// {/*    // height: headerHeight, */}
// {/*    // paddingTop: headerHeight - 40, */}
// {/*    paddingHorizontal: 10, */}
// {/*    zIndex: 1000, */}
// {/*  }} */}
// {/* /> */}

export const WebviewScreen: React.FunctionComponent<WebviewScreenProps> = props => {

  const navigation = useNavigation()
  const {uri} = props.route.params

  return () => (
    <WebView
      source={{uri: uri}}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
    />
  )
}
//
// export const screenOptions = navData => {
//   return {
//     headerShown: true,
//     headerTitle: navData.route.params.headerTitle,
//   }
// }
