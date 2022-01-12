import React, { memo } from 'react'
import { StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'

import { palette, commonStyles, useTheme } from '@theme'
import { Device, trackCustomEvent } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { config } from '@config'

import { Header } from '../rn-elements/rn-elements'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'

import { ScreenHeaderProps } from './screen-header.props'
import { makeStyles } from './screen-header.styles'

const HeaderView: React.FunctionComponent<ScreenHeaderProps> = (props) => {
  const {
    containerStyle,
    leftContainerStyle,
    title,
    leftComponent,
    centerComponent,
    rightComponent,
    showBackButton = true,
    onBackButtonPress,
    showTitleDropDown,
    avatarImage,
    showUsername = false,
    onUserAvatarPress,
    backButtonColor = palette.white,
    titleColor = palette.white,
    barStyle = 'light-content'
  } = props
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const { userNickname } = store.AuthStore
  const openDrawer = DrawerActions.toggleDrawer()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getBackButtonComponent = (backButtonColor) => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon='header-back'
      size={34}
      color={backButtonColor}
      style={styles.IconBack}
    />
  )

  const onAvatarPress = async () => {
    trackCustomEvent(
      authDetails,
      translate(`trackingEventNames.drawerAvatarIconClicked`),
      { },
    )
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      navigation.dispatch(openDrawer)
    }
  }

  const getUserAvatarComponent = () => (
    <TouchableOpacity style={[styles.UserAvatarComponentContainer, leftContainerStyle]} activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onAvatarPress}>
      <IconAvatar icon={avatarImage} style={styles.IconAvatar} />
      {showUsername && <Text style={styles.UserNicknameText} numberOfLines={1}>{userNickname}</Text>}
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
    <TouchableOpacity disabled={Device.isFree}
      style={styles.CenterContainer}
      onPress={() => navigation.navigate('HomeNavigationModal', { activeRoute: title })}>
      <Text style={commonStyles.HeaderTitle}>{title}</Text>
      {Device.isFull && <View style={styles.Triangle} />}
    </TouchableOpacity>
  )

  return (
    <Header
      barStyle={barStyle}
      containerStyle={[styles.Container, Device.isAndroid && {
        paddingTop: StatusBar.currentHeight,
        height: 50 + StatusBar.currentHeight,
      }, containerStyle]}
      leftComponent={leftComponent || (avatarImage && getUserAvatarComponent()) || (showBackButton && getBackButtonComponent(backButtonColor))}
      rightComponent={getRightComponent()}
      centerComponent={centerComponent || (showTitleDropDown && getCenterComponent()) || getTitleComponent(titleColor)}
    />
  )
}

export const ScreenHeader = memo(HeaderView)
