import React, { memo, ReactNode, useRef } from 'react'
import { ColorValue, StatusBarProps, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { ACTIVE_AVATAR } from '@constants'
import { HeaderProps } from '@components'
import { colors, commonStyles, useTheme } from '@theme'
import { AudioPlayer, Device, images, TRACK_EVENTS, trackCustomBranchEvent, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent, PLOTLINE_EVENTS } from '@utils'
import { StoreRef, useStores } from '@models'

import { Header } from '../rn-elements/rn-elements'
import { IconAvatar } from '../icon-avatar/icon-avatar'
import { IconHeader } from '../icon-header/icon-header'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomLinearGradient } from '../custom-linear-gradient'

import { makeStyles } from './screen-header.styles'

export interface ScreenHeaderProps extends HeaderProps {
  title?: string
  titleStyle?: StyleProp<TextStyle>
  showBackButton?: boolean
  onBackButtonPress?: () => void
  avatarImage?: any
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
  showUsername?: boolean
  onUserAvatarPress?: () => void
  showTitleDropDown?: boolean
  backButtonColor?: string
  titleColor?: string
  barStyle?: any
  isModal?: boolean
  isLinearGradient?: boolean
  linearGradientProps?: object
  titleIcon?: string
  statusBarProps?: StatusBarProps
}

const DefaultStatusBarProps: StatusBarProps = {
  animated: false,
  hidden: false,
  barStyle: 'light-content',
  translucent: true,
  networkActivityIndicatorVisible: true,
  showHideTransition: 'fade'
}

const BackButtonComponent = ({ backButtonColor, onBackButtonPress, isModal }) => {

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (<IconHeader
    onPress={onBackButtonPress}
    icon={isModal && Device.isIOS ? 'header-cross' : 'header-back'}
    size={34}
    color={backButtonColor}
    style={styles.IconBack}
    hitSlop={styles.IconBackHitSlop}
  />)
}

const FreeUserAvatarComponent = observer((props: any) => {
  const { onAvatarPress, avatarImage, isUsernameChangeAllowed, activeAvatar = ACTIVE_AVATAR.INTERNAL, avatarExternalImage = '' } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { homeScreenBanner } = store.AppBannersStore

  const onPressJoinVip = () => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, {}, true, true)
    trackCustomBranchEvent(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, { userContactNumber: `${mobile}` })
    homeScreenBanner?.redirectionParams?.redirectionUrl && navigation.navigate('BrowserView', {
      uri: homeScreenBanner?.redirectionParams.redirectionUrl,
      title: homeScreenBanner?.redirectionParams.browserHeaderName ? homeScreenBanner?.redirectionParams.browserHeaderName : 'PokerBaazi',
      showHeader: !((homeScreenBanner?.redirectionParams.showHeader && homeScreenBanner?.redirectionParams.showHeader === '0')),
      headerColor: (homeScreenBanner?.redirectionParams.headerColor ? homeScreenBanner?.redirectionParams.headerColor : colors.palette.blue04),
      ...homeScreenBanner?.redirectionParams.extraParams
    })

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: 'Join VIP',
      lobby_name: 'Home Screen',
      redirection: homeScreenBanner?.redirectionParams.redirectionUrl,
      banner_type: 'Header'
    })
  }

  return (
    <View style={styles.FreeAvatar}>
      <CustomTouchableOpacity style={styles.UserAvatarComponentContainer} onPress={onAvatarPress}>
        <IconAvatar icon={avatarImage} style={styles.IconAvatar} activeAvatar = {activeAvatar} avatarExternalImage={avatarExternalImage} />
        {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      </CustomTouchableOpacity>
      {/* {Device.isAndroid && <CustomTouchableOpacity testID={'upgrade_pro_free'} style={styles.VipContainer} onPress={onPressJoinVip}>
        <CustomImage contentFit={'contain'} style={styles.VipImage} source={images.image_free_join_vip} />
      </CustomTouchableOpacity>} */}
    </View>
  )
})

const UserAvatarComponent = observer((props: any) => {

  const { leftContainerStyle, onAvatarPress, isUsernameChangeAllowed, avatarImage, showUsername, activeAvatar, avatarExternalImage } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { userNickname, totalPlayers } = store.AuthStore
  const { reKycStatus } = store.UserStore
  const showDot = (store.UserStore.isUserAvatarDotVisible || reKycStatus )
  return (
    <CustomTouchableOpacity testID='left-drawer-avatar' style={[styles.UserAvatarComponentContainer, leftContainerStyle]} onPress={onAvatarPress}>
      <IconAvatar icon={avatarImage} style={styles.IconAvatar} activeAvatar = {activeAvatar} avatarExternalImage={avatarExternalImage} />
      {(isUsernameChangeAllowed || showDot) && <View style={styles.UpdateUsernameNudge} />}
      {showUsername &&
        <View style={styles.UserNameContainer}>
          <CustomText style={styles.UserNicknameText} numberOfLines={1}>{userNickname}</CustomText>
          {!Device.isSchool && totalPlayers && totalPlayers > 100
            ? (
              <View style={styles.OnlinePlayerCountContainer}>
                <View style={styles.OnlineIcon} />
                <CustomText style={styles.OnlinePlayerCount} numberOfLines={1}>{totalPlayers} Online</CustomText>
              </View>
            )
            : <></>
          }
        </View>
      }
    </CustomTouchableOpacity>
  )
})

const HeaderLeftComponent = observer((props: any) => {
  const { avatarImage, showBackButton = true, backButtonColor = colors.headerTitleColor, onBackButtonPress, isModal, onUserAvatarPress } = props
  const navigation = useNavigation()
  const store = useStores()

  const { isUsernameChangeAllowed } = store.UserStore

  const onAvatarPress = useRef(() => {
    AudioPlayer.playClickSound()
    trackPlotlineEvent(PLOTLINE_EVENTS.PROFILE_ICON_CLICKED)
    trackCustomEventFirebase(TRACK_EVENTS.DRAWER_AVATAR_ICON_CLICKED, store.AuthStore)
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      store.AppStateStore.openAppDrawer()
    }
  }).current

  return (
    ((avatarImage && !Device.isFull) && <FreeUserAvatarComponent onAvatarPress={onAvatarPress} isUsernameChangeAllowed={isUsernameChangeAllowed} {...props} />) ||
    (avatarImage && <UserAvatarComponent onAvatarPress={onAvatarPress} isUsernameChangeAllowed={isUsernameChangeAllowed} {...props} />) ||
    (showBackButton && <BackButtonComponent backButtonColor={backButtonColor} onBackButtonPress={onBackButtonPress || navigation.goBack} isModal={isModal}/>)
  )
})

const HeaderRightComponent = ({ rightComponent }) => {

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.ContainerRight}>
      {rightComponent as ReactNode}
    </View>
  )
}

const HeaderCenterComponent = ({ styles, title, titleIcon, titleStyle }) => {

  if (titleIcon) {
    return (
      <View style={styles.CenterContainer}>
        <CustomImage style={styles.HeaderIcon} source={images[titleIcon]} height={35} width={35} />
        <CustomText style={[commonStyles.HeaderTitle, titleStyle]}>{title}</CustomText>
      </View>
    )
  }

  return (
    <CustomTouchableOpacity disabled={!Device.isFull}
      style={styles.CenterContainer}
      onPress={() => {
        StoreRef.store.AppStateStore.setShowAllGamesModal(true)
      }}>
      <CustomText style={[commonStyles.HeaderTitle, titleStyle]}>{title}</CustomText>
      {Device.isFull && <View style={styles.Triangle} />}
    </CustomTouchableOpacity>
  )
}

const getTitleComponent = (titleColor: ColorValue, title?: string, styles?: { [key: string]: ViewStyle }, titleStyle?: StyleProp<TextStyle>) => ({
  text: title,
  style: [commonStyles.HeaderTitle, styles?.HeaderTitleWidth, { color: titleColor }, titleStyle]
})

const ScreenHeaderComponent: React.FunctionComponent<ScreenHeaderProps> = observer((props) => {

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    containerStyle,
    title,
    titleStyle,
    leftComponent,
    centerComponent,
    rightComponent,
    showTitleDropDown,
    titleColor = colors.headerTitleColor,
    barStyle = Device.isSchool ? 'dark-content' : 'light-content',
    isModal = false,
    isLinearGradient = false,
    linearGradientProps = {},
    titleIcon = null,
    statusBarProps = DefaultStatusBarProps
  } = props

  return (
    <Header
      ViewComponent={isLinearGradient ? CustomLinearGradient : View}
      linearGradientProps={isLinearGradient ? linearGradientProps : {}}
      barStyle={barStyle}
      containerStyle={[
        styles.Container,
        isModal && Device.isIOS ? styles.IosModalContainer : null,
        containerStyle
      ]}
      statusBarProps={statusBarProps}
      leftComponent={leftComponent || <HeaderLeftComponent {...props} />}
      rightComponent={<HeaderRightComponent rightComponent={rightComponent} />}
      centerContainerStyle={styles.CenterContainer}
      leftContainerStyle={[styles.LeftContainer]}
      centerComponent={centerComponent || ((showTitleDropDown || titleIcon) && <HeaderCenterComponent styles={styles} title={title} titleStyle={titleStyle} titleIcon={titleIcon} />) || getTitleComponent(titleColor, title, styles, titleStyle)}
    />
  )
})

export const ScreenHeader = memo(ScreenHeaderComponent)
