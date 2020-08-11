import React from 'react'
import { StatusBar, TouchableOpacity, View } from 'react-native'
import { StubTemplateProps } from './stub-template.props'
import { styles } from './stub-template.styles'
import { Button } from 'react-native-elements'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '../../utils'
import { ScreenHeader } from '../screen-header/screen-header'
import { colors } from '../../theme'

// TODO: Known problems:
//
// 1. On Android react-navigation header is not detecting StatusBar SafeArea properly on reload (RR)
// 2. On Android react-navigation header is not rendering title
// 3. Can't apply fontFamily for headerTitleStyle (iOS, cannot find fontFamily 'FiraSans-Regular')

export const StubTemplate: React.FunctionComponent<StubTemplateProps> = observer(props => {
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

  const goToContactUs = () => {
    navigation.navigate('WebView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  const getLeftComponent = () => (
    <IconAvatar
      icon={rootStore.UserInfoStore.avatarImage}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
    />
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRight}>
      {headerLinks &&
        headerLinks.map(link => (
          <IconHeader
            style={styles.HeaderRightIcon}
            key={link.name}
            icon={link.icon}
            onPress={() => navigation.navigate({ name: link.name, key: link.key || null, params: link.params || {} })}
          />
        ))}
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
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader
        containerStyle={styles.Header}
        rightComponent={getRightComponent()}
        showUserAvatar={true}
        avatarImage={rootStore.UserInfoStore.avatarImage}
      />
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.blue04} />

      {/* <StatusBar */}
      {/*  // animated={true} */}
      {/*  // hidden={barStyle === null} */}
      {/*  showHideTransition={'slide'} */}
      {/*  barStyle={barStyle} */}
      {/*  backgroundColor={colors.palette.blue04} */}
      {/*  translucent={true} */}
      {/*  networkActivityIndicatorVisible={true} */}
      {/* /> */}

      {/* <Header */}
      {/*  containerStyle={styles.HeaderView} */}
      {/*  leftComponent={sideLeft()} */}
      {/*  centerComponent={{ text: headerTitle, style: styles.TitleText }} */}
      {/*  rightComponent={sideRight()} */}
      {/* /> */}

      <View style={styles.Contents}>
        {screenLinks &&
          screenLinks.map(link => (
            <Button
              key={link.name}
              type="clear"
              title={link.title}
              TouchableComponent={TouchableOpacity}
              onPress={() => navigation.navigate({ name: link.name, key: link.key || null, params: link.params || {} })}
            />
          ))}
      </View>
    </SafeAreaView>
  )
})
