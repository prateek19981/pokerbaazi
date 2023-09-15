import React, { memo, ReactNode, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { commonStyles, useTheme } from '@theme'
import { AudioPlayer, Device, images, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent, PLOTLINE_EVENTS } from '@utils'
import { useStores } from '@models'

import { Header } from '../rn-elements/rn-elements'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { ScreenHeaderProps } from './screen-header.props'
import { makeStyles } from './screen-header.styles'
import LinearGradient from 'react-native-linear-gradient'

const ScreenHeaderComponent: React.FunctionComponent<ScreenHeaderProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
    backButtonColor = colors.headerTitleColor,
    titleColor = colors.headerTitleColor,
    barStyle = Device.isSchool ? 'dark-content' : 'light-content',
    isModal = false,
    isLinearGradient = false,
    linearGradientProps = {},
  } = props

  const navigation = useNavigation()
  const store = useStores()
  const { userNickname, totalPlayers } = store.AuthStore
  const { isUsernameChangeAllowed } = store.UserStore
  const { homeScreenBanner } = store.AppBannersStore

  const BackButtonComponent = ({ backButtonColor }) => (
    <IconHeader
      onPress={onBackButtonPress || (() => navigation && navigation.goBack())}
      icon={isModal && Device.isIOS ? 'header-cross' : 'header-back'}
      size={34}
      color={backButtonColor}
      style={styles.IconBack}
      hitSlop={styles.IconBackHitSlop}
    />
  )

  const onAvatarPress = useRef(async () => {
    AudioPlayer.playClickSound()
    trackPlotlineEvent(PLOTLINE_EVENTS.PROFILE_ICON_CLICKED)
    trackCustomEventFirebase(TRACK_EVENTS.DRAWER_AVATAR_ICON_CLICKED, store.AuthStore)
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      store.AppStateStore.openAppDrawer()
    }
  }).current

  const UserAvatarComponent = memo(() => (
    <CustomTouchableOpacity testID='left-drawer-avatar' style={[styles.UserAvatarComponentContainer, leftContainerStyle]} onPress={onAvatarPress}>
      <IconAvatar icon={avatarImage} style={styles.IconAvatar} />
      {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      {showUsername &&
        <View style={styles.UserNameContainer}>
          <CustomText style={styles.UserNicknameText} numberOfLines={1}>{userNickname}</CustomText>
          {!Device.isSchool && totalPlayers && totalPlayers > 100
            ? <View style={styles.OnlinePlayerCountContainer}>
            <View style={styles.OnlineIcon}/>
            <CustomText style={styles.OnlinePlayerCount} numberOfLines={1}>{totalPlayers} Online</CustomText>
          </View> : <></>
          }
        </View>
      }
    </CustomTouchableOpacity>
  ))

  const onPressJoinVip = async () => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` }, true)
    trackCustomBranchEvent(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` })
    homeScreenBanner?.redirectionParams?.redirectionUrl && navigation.navigate('BrowserView', {
      uri: homeScreenBanner.redirectionParams.redirectionUrl,
      title: homeScreenBanner.redirectionParams.browserHeaderName ? homeScreenBanner.redirectionParams.browserHeaderName : 'PokerBaazi',
      showHeader: !((homeScreenBanner.redirectionParams.showHeader && homeScreenBanner.redirectionParams.showHeader === '0')),
      headerColor: (homeScreenBanner.redirectionParams.headerColor ? homeScreenBanner.redirectionParams.headerColor : colors.palette.blue04),
      ...homeScreenBanner.redirectionParams.extraParams
    })

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: 'Join VIP',
      lobby_name: 'Home Screen',
      redirection: homeScreenBanner.redirectionParams.redirectionUrl,
      banner_type: 'Header',
    })
  }

  const FreeUserAvatarComponent = memo(() => (
    <View style={styles.FreeAvatar}>
      <CustomTouchableOpacity style={styles.UserAvatarComponentContainer} onPress={onAvatarPress} >
        <IconAvatar icon={avatarImage} style={styles.IconAvatar}/>
        {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      </CustomTouchableOpacity>
      {Device.isAndroid && <CustomTouchableOpacity style={styles.VipContainer} onPress={onPressJoinVip}>
        <CustomImage resizeMode={'contain'} style={styles.VipImage} source={images['image_free_join_vip']} />
      </CustomTouchableOpacity>}
    </View>
  ))

  const getTitleComponent = (titleColor: any) => ({
    text: title,
    style: [commonStyles.HeaderTitle, styles.HeaderTitleWidth, { color: titleColor }],
  })

  const RightComponent = memo(() => (
    <View style={styles.ContainerRight}>
      {rightComponent as ReactNode}
    </View>
  ))

  const CenterComponent = memo(() => (
    <CustomTouchableOpacity disabled={!Device.isFull}
      style={styles.CenterContainer}
      onPress={() => {
        AudioPlayer.playClickSound()
        navigation.navigate('HomeNavigationModal', { activeRoute: title })
      }}>
      <CustomText style={commonStyles.HeaderTitle}>{title}</CustomText>
      {Device.isFull && <View style={styles.Triangle} />}
    </CustomTouchableOpacity>
  ))

  return (
    <Header
      ViewComponent={isLinearGradient ? LinearGradient : View}
      linearGradientProps={isLinearGradient ? linearGradientProps : {}}
      barStyle={barStyle}
      containerStyle={[
        styles.Container,
        isModal && Device.isIOS ? styles.IosModalContainer : null,
        containerStyle
      ]}
      leftComponent={leftComponent || ((avatarImage && !Device.isFull) && <FreeUserAvatarComponent />) || (avatarImage && <UserAvatarComponent />) || (showBackButton && <BackButtonComponent backButtonColor={backButtonColor}/>)}
      rightComponent={<RightComponent />}
      centerComponent={centerComponent || (showTitleDropDown && <CenterComponent />) || getTitleComponent(titleColor)}
    />
  )
})

export const ScreenHeader = memo(ScreenHeaderComponent)
