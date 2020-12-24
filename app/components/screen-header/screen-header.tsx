import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Header } from 'react-native-elements'
import { DrawerActions, useNavigation } from '@react-navigation/native'

import { colors, commonStyles } from '@theme'
import { ScreenHeaderProps } from './screen-header.props'
import { styles } from './screen-header.styles'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { Device } from '@utils'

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
  } = props
  const navigation = useNavigation()

  const getBackButtonComponent = () => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon="header-back"
      size={34}
      color={colors.palette.white}
      style={styles.IconBack}
    />
  )

  const getUserAvatarComponent = () => (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onUserAvatarPress || (() => navigation.dispatch(DrawerActions.toggleDrawer()))}
    >
      <IconAvatar icon={avatarImage} style={styles.IconAvatar}/>
    </TouchableOpacity>
  )

  const getTitleComponent = () => ({
    text: title,
    style: commonStyles.HeaderTitle,
  })

  const getRightComponent = () => (
    <View style={styles.ContainerRight}>
      {rightComponent}
    </View>
  )

  const getCenterComponent = () => (
    <TouchableOpacity style={styles.CenterContainer} onPress={() => navigation.navigate('HomeNavigationModal', { activeRoute: title })}>
      <Text style={commonStyles.HeaderTitle}>{title}</Text>
      <View style={styles.Triangle}/>
    </TouchableOpacity>
  )

  return (
    <Header
      barStyle={'light-content'}
      containerStyle={[styles.Container, Device.isAndroid && { paddingTop: 24 + Device.insetTop, height: 80 + Device.insetTop }, containerStyle]}
      leftComponent={ leftComponent || (showUserAvatar && getUserAvatarComponent()) || (showBackButton && getBackButtonComponent()) }
      rightComponent={getRightComponent()}
      centerComponent={centerComponent || (showTitleDropDown && getCenterComponent()) || getTitleComponent()}
    />
  )
}

export const ScreenHeader = memo(HeaderView)
