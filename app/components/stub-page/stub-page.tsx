import React from 'react'
import { StatusBar, StatusBarStyle, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './stub-page.styles'
import { Header, Button } from 'react-native-elements'
import { useFocusEffect, useNavigation, DrawerActions } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { AvatarIcon } from '../avatar-icon/avatar-icon'
import { HeaderIcon } from '../header-icon/header-icon'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '../../utils'
import { colors } from '../../theme'

interface StubPageProps {
  barStyle?: StatusBarStyle
  modal?: boolean
  headerShown?: boolean
  headerTitle?: string
  headerLinks?: { [key: string]: string }
  screenTitle?: string
  screenLinks?: { [key: string]: string }
}

// TODO: Known problems:
//
// 1. On Android react-navigation header is not detecting StatusBar SafeArea properly on reload (RR)
// 2. On Android react-navigation header is not rendering title
// 3. Can't apply fontFamily for headerTitleStyle (iOS, cannot find fontFamily 'FiraSans-Regular')

export const StubPage: React.FunctionComponent<StubPageProps> = observer((props) => {
  const {
    barStyle = null,
    modal = false,
    headerShown = true,
    headerTitle = '',
    headerLinks = null,
    screenTitle = 'Stub Page',
    screenLinks = null,
    children = [],
  } = props

  const rootStore = useStores()

  const navigation = useNavigation()

  const sideLeft = () => (
    <AvatarIcon icon={rootStore.UserInfoStore.avatarImage}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
    />
  )

  const sideRight = () => (
    <View style={styles.HeaderActions}>
      {headerLinks && Object.keys(headerLinks).map(key =>
        (<HeaderIcon
          style={styles.HeaderActionIcon}
          key={key}
          icon={headerLinks[key]}
          onPress = { key == 'Webview' ? () =>  navigation.navigate('Webview', {
            uri: 'https://www.pokerbaazi.com/tds-policy',
            title: 'TDS Policy'
          }) : () =>  navigation.navigate(key)  }
        />),
      )}
    </View>
  )

  // useFocusEffect(() => {
  //   let rootNavigator = navigation
  //
  //   if (!modal) {
  //     while (rootNavigator) {
  //       const parentNavigator = rootNavigator.dangerouslyGetParent()
  //       if (parentNavigator !== undefined) { rootNavigator = parentNavigator } else break
  //     }
  //   }
  //
  //   rootNavigator.setOptions({
  //     headerStyle: styles.HeaderView,
  //     headerTintColor: styles.TitleText.color,
  //     headerTitleStyle: styles.TitleText,
  //     mode: modal ? 'modal' : null,
  //     headerShown,
  //     headerTitle: headerTitle,
  //     title: headerTitle,
  //     headerLeft: sideLeft,
  //     headerRight: sideRight,
  //   })
  // })

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['bottom'] : []}
    >

      <StatusBar
        // animated={true}
        // hidden={barStyle === null}
        showHideTransition={'slide'}
        barStyle={barStyle}
        backgroundColor= {colors.palette.blue04}
        translucent={true}
        networkActivityIndicatorVisible={true}
      />

      <Header
        containerStyle={styles.HeaderView}
        leftComponent={sideLeft()}
        centerComponent={{ text: headerTitle, style: styles.TitleText }}
        rightComponent={sideRight()}
      />

      <View style={styles.ScreenContent}>
        {screenLinks && Object.keys(screenLinks).map(key =>
          <Button
            key={key}
            type="clear"
            title={screenLinks[key]}
            onPress={() => navigation.navigate(key)}
            TouchableComponent={TouchableOpacity}
          />,
        )}
      </View>

    </SafeAreaView>
  )
})
