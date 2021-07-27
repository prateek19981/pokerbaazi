import React, { memo } from 'react'
import { StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { Header } from '../rn-elements/rn-elements'
import { DrawerActions, useNavigation } from '@react-navigation/native'

import { colors, commonStyles } from '@theme'
import { Device, TRACK_EVENTS, trackCustomEvent, trackCustomEventHansel } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'

import { ScreenHeaderProps } from './screen-header.props'
import { styles } from './screen-header.styles'

const HeaderView: React.FunctionComponent<ScreenHeaderProps> = (props) => {
  const {
    containerStyle,
    title,
    leftComponent,
    centerComponent,
    rightComponent,
    showBackButton = true,
    onBackButtonPress,
    showUserAvatar,
    showTitleDropDown,
    avatarImage,
    onUserAvatarPress,
    backButtonColor = colors.palette.white,
    titleColor = colors.palette.white,
  } = props
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const openDrawer = DrawerActions.toggleDrawer()

  const getBackButtonComponent = (backButtonColor) => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon="header-back"
      size={34}
      color={backButtonColor}
      style={styles.IconBack}
    />
  )

  const onAvatarPress = async () => {
    trackCustomEventHansel(TRACK_EVENTS.PROFILE_MENU_PRESS, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
    await trackCustomEvent(authDetails, translate(`trackingEventNames.buttonClick`), 'CLICKED_DRAWER_AVATAR_ICON')
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      navigation.dispatch(openDrawer)
    }
  }

  const getUserAvatarComponent = () => (
    <TouchableOpacity activeOpacity={0.6} onPress={onAvatarPress}>
      <IconAvatar icon={avatarImage} style={styles.IconAvatar}/>
    </TouchableOpacity>
  )

  const getTitleComponent = (titleColor) => ({
    text: title,
    style: [commonStyles.HeaderTitle, styles.HeaderTitleWidth, { color: titleColor }],
  })

  const getRightComponent = () => (
    <View style={styles.ContainerRight}>
      {rightComponent}
    </View>
  )

  const getCenterComponent = () => (
    <TouchableOpacity disabled={Device.isFree} style={styles.CenterContainer} onPress={() => navigation.navigate('HomeNavigationModal', { activeRoute: title })}>
      <Text style={commonStyles.HeaderTitle}>{title}</Text>
      {!Device.isFree && <View style={styles.Triangle} />}
    </TouchableOpacity>
  )

  return (
    <Header
      barStyle={'light-content'}
      containerStyle={[styles.Container, Device.isAndroid && { paddingTop: StatusBar.currentHeight, height: 50 + StatusBar.currentHeight }, containerStyle]}
      leftComponent={ leftComponent || (showUserAvatar && getUserAvatarComponent()) || (showBackButton && getBackButtonComponent(backButtonColor)) }
      rightComponent={getRightComponent()}
      centerComponent={centerComponent || (showTitleDropDown && getCenterComponent()) || getTitleComponent(titleColor)}
    />
  )
}

export const ScreenHeader = memo(HeaderView)
