import React, { memo } from 'react'
import { ScreenHeaderProps } from './screen-header.props'
import { styles } from './screen-header.styles'
import { Header } from 'react-native-elements'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { DrawerActions, useNavigation } from '@react-navigation/native'

const HeaderView: React.FunctionComponent<ScreenHeaderProps> = props => {
  const {
    containerStyle,
    title,
    leftComponent,
    centerComponent,
    rightComponent,
    showBackButton = true,
    onBackButtonPress,
    showUserAvatar,
    avatarImage,
    onUserAvatarPress,
  } = props
  const navigation = useNavigation()

  const getBackButtonComponent = () => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon="back"
      style={styles.IconBack}
    />
  )

  const getUserAvatarComponent = () => (
    <IconAvatar
      icon={avatarImage}
      style={styles.IconAvatar}
      onPress={onUserAvatarPress || (() => navigation.dispatch(DrawerActions.toggleDrawer()))}
    />
  )

  const getTitleComponent = () => ({
    text: title,
    style: styles.TitleText,
  })

  return (
    <Header
      containerStyle={[styles.Container, containerStyle]}
      leftComponent={
        leftComponent || (showUserAvatar && getUserAvatarComponent()) || (showBackButton && getBackButtonComponent())
      }
      rightComponent={rightComponent}
      centerComponent={centerComponent || getTitleComponent()}
    />
  )
}

export const ScreenHeader = memo(HeaderView)
