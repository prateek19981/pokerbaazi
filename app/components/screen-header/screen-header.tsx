import { AvatarImageType } from '@assets'
import { HeaderIcon } from '@rneui/base/dist/Header/components/HeaderIcon'
import React, { FC, memo, ReactNode, useRef } from 'react'
import { ColorValue, ImageStyle, Insets, StatusBarProps, StyleProp, TextProps, TextStyle, View, ViewStyle } from 'react-native'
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
  avatarImage?: AvatarImageType
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
  showUsername?: boolean
  onUserAvatarPress?: () => void
  showTitleDropDown?: boolean
  backButtonColor?: string
  titleColor?: string
  isModal?: boolean
  isLinearGradient?: boolean
  linearGradientProps?: object
  titleIcon?: string
  statusBarProps?: StatusBarProps
  isSpecialThemeEnabled?: boolean
}

const DefaultStatusBarProps: StatusBarProps = {
  animated: false,
  hidden: true,
  barStyle: 'light-content',
  translucent: true,
  networkActivityIndicatorVisible: true,
  showHideTransition: 'fade'
}

interface BackButtonComponentProps {
  backButtonColor: string
  onBackButtonPress: () => void
  isModal?: boolean
  hitSlop?: Insets | undefined
}

const BackButtonComponent: FC<BackButtonComponentProps> = (props) => {

  const { backButtonColor, onBackButtonPress, isModal, hitSlop } = props
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (<IconHeader
    onPress={onBackButtonPress}
    icon={isModal && Device.isIOS ? 'header-cross' : 'header-back'}
    size={34}
    color={backButtonColor}
    style={styles.IconBack}
    hitSlop={hitSlop ? hitSlop : styles.IconBackHitSlop}
  />)
}

interface FreeUserAvatarComponentProps {
  onAvatarPress: () => void
  isUsernameChangeAllowed: boolean
  avatarImage?: AvatarImageType
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
}

const FreeUserAvatarComponent: FC<FreeUserAvatarComponentProps> = observer((props) => {
  const { onAvatarPress, avatarImage, isUsernameChangeAllowed, activeAvatar = ACTIVE_AVATAR.INTERNAL, avatarExternalImage = '' } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const homeScreenBanner = store.AppBannersStore.homeScreenBanner as (DeeplinkNavigationDataType | null)
  const headerButton = store.AppStaticConfigStore?.headerUpgradeButtonConfig || {}

  const onPressJoinVip = (): void => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, {}, true, true)
    trackCustomBranchEvent(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, { userContactNumber: `${mobile}` })
    headerButton.enabled && navigation.navigate('BrowserView', {
      uri: headerButton.link,
      title: headerButton.title,
      showHeader: headerButton.showHeader,
      headerColor: (headerButton.headerColor ? headerButton.headerColor : colors.palette.blue04)
    })

    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: 'Join VIP',
      lobby_name: 'Home Screen',
      redirection: homeScreenBanner?.redirectionParams?.redirectionUrl,
      banner_type: 'Header'
    })
  }

  return (
    <View style={styles.FreeAvatar}>
      <CustomTouchableOpacity style={styles.UserAvatarComponentContainer} onPress={onAvatarPress}>
        {avatarImage ? <IconAvatar icon={avatarImage} style={styles.IconAvatar} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} /> : null}
        {isUsernameChangeAllowed && <View style={styles.UpdateUsernameNudge} />}
      </CustomTouchableOpacity>
      {Device.isAndroid && headerButton.enabled && <CustomTouchableOpacity testID={'upgrade_pro_free'} style={styles.VipContainer} onPress={onPressJoinVip}>
        <CustomImage contentFit={'contain'} style={styles.VipImage} source={images.image_free_join_vip} />
      </CustomTouchableOpacity>}
    </View>
  )
})

interface UserAvatarComponentProps {
  onAvatarPress: () => void
  isUsernameChangeAllowed: boolean
  avatarImage?: AvatarImageType
  showUsername?: boolean
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
  leftContainerStyle?: ViewStyle
  isSpecialThemeEnabled?: boolean
}

const UserAvatarComponent: FC<UserAvatarComponentProps> = observer((props) => {

  const { leftContainerStyle, onAvatarPress, isUsernameChangeAllowed, avatarImage, showUsername, activeAvatar, avatarExternalImage, isSpecialThemeEnabled } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { userNickname } = store.AuthStore
  const { totalPlayers } = store.AppStateStore
  const { reKycStatus } = store.UserStore
  const { aicMemberData } = store.AICStore
  const showTotalPlayers = !Device.isSchool && (totalPlayers >= (store.AppStaticConfigStore.homeConfig.minOnlinePLayerCountToShow || 100))

  const showDot = (store.UserStore.isUserAvatarDotVisible || reKycStatus)

  return (
    <CustomTouchableOpacity testID='left-drawer-avatar' style={[styles.UserAvatarComponentContainer, leftContainerStyle]} onPress={onAvatarPress}>
      {avatarImage ? <IconAvatar icon={avatarImage} style={[styles.IconAvatar, aicMemberData?.aicActiveMember && styles.IconAvatarAic]} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} showAic={aicMemberData?.aicActiveMember} /> : null}
      {(isUsernameChangeAllowed || showDot) && <View style={styles.UpdateUsernameNudge} />}
      {showUsername &&
        <View style={styles.UserNameContainer}>
          <CustomText style={styles.UserNicknameText} numberOfLines={1}>{userNickname}</CustomText>
          {
            showTotalPlayers
              ? (
                <View style={styles.OnlinePlayerCountContainer}>
                  <View style={styles.OnlineIcon} />
                  <CustomText style={styles.OnlinePlayerCount} numberOfLines={1}>{totalPlayers} Online</CustomText>
                </View>
              )
              : null
          }
        </View>
      }
    </CustomTouchableOpacity>
  )
})

interface HeaderLeftComponentProps {
  avatarImage?: AvatarImageType
  showUsername?: boolean
  isModal?: boolean
  showBackButton?: boolean
  backButtonColor?: string
  onBackButtonPress?: () => void
  onUserAvatarPress?: () => void
  hitSlop?: Insets | undefined
  isSpecialThemeEnabled?: boolean
}

const HeaderLeftComponent: FC<HeaderLeftComponentProps> = observer((props) => {
  const { avatarImage, showBackButton = true, backButtonColor = colors.headerTitleColor, onBackButtonPress, isModal, onUserAvatarPress, hitSlop } = props
  const navigation = useNavigation()
  const store = useStores()

  const { isUsernameChangeAllowed } = store.UserStore

  const onAvatarPress = useRef(() => {
    AudioPlayer.playClickSound()
    trackPlotlineEvent(PLOTLINE_EVENTS.PROFILE_ICON_CLICKED)
    trackCustomEventFirebase(TRACK_EVENTS.DRAWER_AVATAR_ICON_CLICKED, store.AuthStore.userTypeInfo)
    if (onUserAvatarPress) {
      onUserAvatarPress()
    } else {
      store.AppStateStore.openAppDrawer()
    }
  }).current

  return (
    ((avatarImage && !Device.isFull) && <FreeUserAvatarComponent onAvatarPress={onAvatarPress} isUsernameChangeAllowed={isUsernameChangeAllowed} {...props} />) ||
    (avatarImage && <UserAvatarComponent onAvatarPress={onAvatarPress} isUsernameChangeAllowed={isUsernameChangeAllowed} {...props} />) ||
    (showBackButton && <BackButtonComponent hitSlop={props.hitSlop} backButtonColor={backButtonColor} onBackButtonPress={onBackButtonPress || navigation.goBack} isModal={isModal} />)
  )
})

interface HeaderRightComponentProps {
  rightComponent?: React.ReactElement | TextProps | HeaderIcon
}

const HeaderRightComponent: FC<HeaderRightComponentProps> = (props) => {

  const { rightComponent } = props

  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.ContainerRight}>
      {rightComponent as ReactNode}
    </View>
  )
}

interface HeaderCenterComponentProps {
  styles: {
    HeaderIcon: ImageStyle
    CenterContainer: ViewStyle
    Triangle: ViewStyle
  }
  title?: string
  titleStyle?: StyleProp<TextStyle>
  titleIcon?: string | null
}

const HeaderCenterComponent: FC<HeaderCenterComponentProps> = ({ styles, title, titleIcon, titleStyle }) => {

  if (titleIcon) {
    return (
      <View style={styles.CenterContainer}>
        <CustomImage style={styles.HeaderIcon} source={images[titleIcon]} />
        <CustomText style={[commonStyles.HeaderTitle, titleStyle]}>{title}</CustomText>
      </View>
    )
  }

  return (
    <CustomTouchableOpacity
      disabled={!Device.isFull}
      style={styles.CenterContainer}
      onPress={() => StoreRef.store?.AppStateStore.setShowAllGamesModal(true)}
    >
      <CustomText style={[commonStyles.HeaderTitle, titleStyle]}>{title}</CustomText>
      {Device.isFull && <View style={styles.Triangle} />}
    </CustomTouchableOpacity>
  )
}

const getTitleComponent = (titleColor: ColorValue, title?: string, styles?: { [key: string]: ViewStyle }, titleStyle?: StyleProp<TextStyle>): { text?: string; style: StyleProp<TextStyle>[] } => ({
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
