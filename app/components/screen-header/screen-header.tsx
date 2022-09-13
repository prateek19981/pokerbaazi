import React, { memo, ReactNode } from 'react'
import { View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { palette, commonStyles, useTheme } from '@theme'
import { AudioPlayer, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { Header } from '../rn-elements/rn-elements'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { CustomTouchableOpacity, CustomText, CustomImage } from '../custom-native-components'

import { ScreenHeaderProps } from './screen-header.props'
import { makeStyles } from './screen-header.styles'

const HeaderView: React.FunctionComponent<ScreenHeaderProps> = observer((props) => {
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
    barStyle = 'light-content',
    isModal = false
  } = props

  const navigation = useNavigation()
  const store = useStores()
  const { userNickname, totalPlayers } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore

  const { zoomOnlinePlayers } = store.HomeCashGamesGroupsStore

  const totalOnlinePlayers = totalPlayers + zoomOnlinePlayers

  const openDrawer = DrawerActions.toggleDrawer()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getBackButtonComponent = (backButtonColor) => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon={isModal && Device.isIOS ? 'header-cross' : 'header-back'}
      size={34}
      color={backButtonColor}
      style={styles.IconBack}
      hitSlop={styles.IconBackHitSlop}
    />
  )

  const onAvatarPress = async () => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(TRACK_EVENTS.DRAWER_AVATAR_ICON_CLICKED, store.AuthStore)
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      navigation.dispatch(openDrawer)
    }
  }

  const getUserAvatarComponent = () => (
    <CustomTouchableOpacity style={[styles.UserAvatarComponentContainer, leftContainerStyle]} onPress={onAvatarPress}>
      <IconAvatar icon={avatarImage} style={styles.IconAvatar} />
      {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      {showUsername &&
        <View style={styles.UserNameContainer}>
          <CustomText style={styles.UserNicknameText} numberOfLines={1}>{userNickname}</CustomText>
          {!Device.isSchool && totalOnlinePlayers && totalOnlinePlayers > 100
            ? <View style={styles.OnlinePlayerCountContainer}>
            <View style={styles.OnlineIcon}/>
            <CustomText style={styles.OnlinePlayerCount} numberOfLines={1}>{totalOnlinePlayers} Online</CustomText>
          </View> : <></>
          }
        </View>
      }
    </CustomTouchableOpacity>
  )

  const onPressJoinVip = async () => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` })
    store.AppBannersStore.showBanner(true)
  }

  const getFreeUserAvatarComponent = () => (
    <View style={styles.FreeAvatar}>
      <CustomTouchableOpacity style={styles.UserAvatarComponentContainer} onPress={onAvatarPress} >
        <IconAvatar icon={avatarImage} style={styles.IconAvatar}/>
        {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      </CustomTouchableOpacity>
      <CustomTouchableOpacity style={styles.VipContainer} onPress={onPressJoinVip}>
        <CustomImage resizeMode={'contain'} style={styles.VipImage} source={images['image_free_join_vip']}/>
      </CustomTouchableOpacity>
    </View>
  )

  const getTitleComponent = (titleColor) => ({
    text: title,
    style: [commonStyles.HeaderTitle, styles.HeaderTitleWidth, { color: titleColor }],
  })

  const getRightComponent = () => (
    <View style={styles.ContainerRight}>
      {rightComponent as ReactNode}
    </View>
  )

  const getCenterComponent = () => (
    <CustomTouchableOpacity disabled={Device.isFree}
      style={styles.CenterContainer}
      onPress={() => {
        AudioPlayer.playClickSound()
        navigation.navigate('HomeNavigationModal', { activeRoute: title })
      }}>
      <CustomText style={commonStyles.HeaderTitle}>{title}</CustomText>
      {Device.isFull && <View style={styles.Triangle} />}
    </CustomTouchableOpacity>
  )

  return (
    <Header
      barStyle={barStyle}
      containerStyle={[
        styles.Container,
        Device.isAndroid ? styles.AndroidContainer : isModal ? styles.IosModalContainer : null,
        containerStyle
      ]}
      leftComponent={leftComponent || ((avatarImage && !Device.isFull) && getFreeUserAvatarComponent()) || (avatarImage && getUserAvatarComponent()) || (showBackButton && getBackButtonComponent(backButtonColor))}
      rightComponent={getRightComponent()}
      centerComponent={centerComponent || (showTitleDropDown && getCenterComponent()) || getTitleComponent(titleColor)}
    />
  )
})

export const ScreenHeader = memo(HeaderView)
