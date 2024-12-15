import React, { useCallback, useMemo, useRef, useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import {
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  IconAvatar,
  LoadProgress,
  ScreenHeader,
  CustomView,
  CustomShadowedView,
  Icon,
  CustomShimmerPlaceholder,
  ShimmerType
} from '@components'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { AVATAR_BASE_RADIUS, makeStyles, SHIMMER_COLORS } from './drawer-my-info-modal.styles'
import { BlurView } from '@react-native-community/blur'
import { AllAvatarImages, AvatarImageType, getAvatarImage } from '../../assets/images/images-avatars'

import { DATE_FORMAT, Device, FacebookSdkErrorCodes, FBSDKGraphRequestError, formatDate, images, Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { AccessToken, GraphRequest, GraphRequestManager, LoginManager } from 'react-native-fbsdk-next'
import { translate } from '@translate'
import { ACTIVE_AVATAR, FETCH_PROFILE_IMAGE, SNACKBAR_STATUS } from '@constants'
import { DrawerUpdateUserAvatarProps, AvatarImageBackgroundProps, FooterProps, ConnectFacebookProps } from './drawer-my-info-modal.props'
import { SVGS } from '@assets'

/**
 * Change avatar button
 */
const Footer = (props: FooterProps) => {
  const { disabled, onChangePress } = props
  const Container = Device.isIOS ? BlurView : View
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <Container style={styles.Footer} blurType={'extraDark'} blurAmount={10}>
      <CustomTouchableOpacity
        disabled={disabled}
        style={[styles.ButtonContainer, disabled && styles.DisabledButtonContainer]}
        onPress={onChangePress}
      >
        <CustomText style={styles.ButtonText}>Change Avatar</CustomText>
      </CustomTouchableOpacity>
    </Container>
  )
}

/**
 * Background layer of screen,
 *  - blurred avatar in case of ios
 *  - dark opaque incase of android.
 */
const AvatarImageBackground = React.memo((props: AvatarImageBackgroundProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { isExternalImageSelected, source } = props

  return (
    <>
      <CustomImage
        source={source}
        contentFit={ isExternalImageSelected ? 'stretch' : 'cover' }
        style={ isExternalImageSelected ? styles.SelectedAvatarExternalBG : styles.SelectedAvatarBG}
      />
      {
        Device.isIOS
          ? <BlurView style={styles.BlurView} blurType={'extraDark'} blurAmount={10}/>
          : <View style={styles.BlurViewAndroid}/>
      }
    </>
  )
})

/**
 * UI Button component to login to facebook.
 * switches to sync when login successful
 * DO NOT REMOVE: this component is commented in code due to some caching issues, this will be used when facebook pic feture goes live.
 */
const ConnectFacebook = React.memo((props: ConnectFacebookProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { configEnabled = false, isExternalImageSelected, handleFacebookConnect, hanldleFacebookSync } = props

  if (!configEnabled) return null
  return (
    <CustomView style={styles.FbBlockPadding32}>
      {
        isExternalImageSelected
          ? <CustomTouchableOpacity style={styles.SyncTapContainer} onPress={hanldleFacebookSync}>
            <CustomImage source={images.sync_dark} style={styles.SyncIcon}/>
            <CustomText style={styles.SyncLabel}>{translate('facebookPicture.sync')}</CustomText>
            {/* {fbAccessToken ? DisableOverlay : null} */}
          </CustomTouchableOpacity>
          : <CustomTouchableOpacity onPress={handleFacebookConnect}>
            <CustomShadowedView style={styles.FbTapContainer}>
              <CustomImage source={images.facebook_logo} style={styles.FbLogo}/>
              <CustomText style={styles.FbLabel}>{translate('facebookPicture.useFacebookPic')}</CustomText>
            </CustomShadowedView>
          </CustomTouchableOpacity>
      }
    </CustomView>

  )
})

const COLUMNS = Math.floor(Device.screenWidth / (AVATAR_BASE_RADIUS + 24))

export const DrawerUpdateUserAvatar = observer((props: DrawerUpdateUserAvatarProps) => {
  const { route } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const store = useStores()
  const navigation = useNavigation()

  const {
    isUpdatingProfileDetails,
    setUpdateProfileDetailsLoading,
    fbAccessToken: currentFbAccessToken,
    updateFbAccessToken
  } = store.UserStore

  const authDetails = store.AuthStore
  const disabledAvatars = store.AppStaticConfigStore.userAvatarConfig.disabledAvatars
  const currentAvatarImage = store.AuthStore.avatarImage
  const currentActiveAvatar = store.AuthStore.activeAvatar
  const currentAvatarExternalImage = store.AuthStore.avatarExternalImage
  const configEnabled = store.AppStaticConfigStore.facebookPictureConfig?.enabled

  const [currentSelectedIcon, setCurrentSelectedIcon] = useState<AvatarImageType>(currentAvatarImage)
  const [isExternalImageSelected, setIsExternalImageSelected] = useState(currentActiveAvatar === ACTIVE_AVATAR.EXTERNAL)
  const [externalImage, setExternalImage] = useState(currentAvatarExternalImage || '')
  const [fbAccessToken, setFbAccessToken] = useState(currentFbAccessToken || '')

  const {shuffledAvatars} = store.PokerShuffledStore
  const shuffledConfig = store.AppStaticConfigStore.shuffledConfig
  const shuffledAvatarBadge: string = shuffledConfig?.enabled && shuffledConfig?.avatarBadgeMapping[Number(currentSelectedIcon.split('_')?.[2])] || ''
  const badgeExpiryDate = formatDate(shuffledConfig?.badgeExpiryDate, DATE_FORMAT.DD_MMM_YYYY)

  const disabledFooter = !store.isLobbyConnected ||
    (currentActiveAvatar === ACTIVE_AVATAR.INTERNAL && ((currentSelectedIcon === currentAvatarImage) && !isExternalImageSelected)) || (
    currentActiveAvatar === ACTIVE_AVATAR.EXTERNAL && isExternalImageSelected && (externalImage === currentAvatarExternalImage))

  const backgroundImageSource = (isExternalImageSelected && externalImage.length > 10) ? images.facebook_background : getAvatarImage(currentSelectedIcon)

  const showFacebookSdkError = () => {
    store.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.ERROR,
      error: 'facebookPicture.SdkGenericError'
    })
  }
  const allRangeAvatars = Array.from({ length: 10 }, (_, i) => 1001 + i)
  const availableIcons: AvatarImageType[] = useMemo(() => {
    const allDisabledAvatars = [
      ...(disabledAvatars || []),
      ...allRangeAvatars.filter(
        (avatarId) => !(shuffledAvatars).includes(avatarId)
      )
    ]
    return [...AllAvatarImages]
      .filter((avatarImageType: AvatarImageType) => avatarImageType.startsWith('image_avatar_'))
      .filter((avatarImageType: AvatarImageType) => !allDisabledAvatars.length || !allDisabledAvatars.includes(Number(avatarImageType.replace('image_avatar_', ''))))
  }, [disabledAvatars, shuffledAvatars])

  const onBackButtonPress = useRef(() => {
    goBackRoute && navigation.goBack()
    goBackRoute ? navigation.navigate(goBackRoute, goBackRouteParams) : navigation.goBack()
  }).current

  const renderItem = useCallback(({ item }) => {
    const isSelected = currentSelectedIcon === item && !isExternalImageSelected
    const isShuffledAvatar = allRangeAvatars.includes(Number(item.replace('image_avatar_', '')))
    const onPress = () => {
      setCurrentSelectedIcon(item)
      if (isExternalImageSelected || externalImage.length > 10) {
        setIsExternalImageSelected(false)
      }
    }
    return (
      <CustomTouchableOpacity onPress={onPress} style={styles.AvatarContainer}>
        {isSelected ? <View style={styles.Overlay}/> : null}
        <IconAvatar showRing={isSelected} style={styles.AvatarImage} icon={item} />
        {!!isShuffledAvatar &&
          <CustomView style={styles.ShuffledContainer}>
            <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} style={styles.ShimmerStyle} shimmerColors={SHIMMER_COLORS} />
            <SVGS.Shine height={12} width={12} style={styles.ShineBlack} />
            <CustomText style={styles.ShuffledText}>{translate('shuffled.shuffled')}</CustomText>
          </CustomView>}
      </CustomTouchableOpacity>
    )
  }, [currentSelectedIcon, isExternalImageSelected, externalImage])

  const onChangePress = useCallback(async () => {
    const isAvatarChanged = currentActiveAvatar === ACTIVE_AVATAR.EXTERNAL || (
      currentActiveAvatar === ACTIVE_AVATAR.INTERNAL && (
        (isExternalImageSelected && externalImage) || currentSelectedIcon !== currentAvatarImage
      ))

    if (isAvatarChanged) {
      const avatarId = Number(currentSelectedIcon.split('_')?.[2])

      const isProfileDetailsUpdated = await store.UserStore.updateProfileImageDetails({
        avatar_img: avatarId,
        active_avatar: isExternalImageSelected ? ACTIVE_AVATAR.EXTERNAL : ACTIVE_AVATAR.INTERNAL,
        avatar_external_image: externalImage
      })

      if (isProfileDetailsUpdated) {
        if (!isExternalImageSelected) {
          // refresh local states of screen
          isExternalImageSelected && setIsExternalImageSelected(false)
          setExternalImage('')
          LoginManager.logOut()
          updateFbAccessToken('')
        } else {
          updateFbAccessToken(fbAccessToken)
        }
      }

      onBackButtonPress()
    }
  }, [currentSelectedIcon, isExternalImageSelected, externalImage])
  let reAttemptCount = 0

  const graphRequestCallback = (error, result) => {
    if (error) {
      Logger.log('[FB_SDK]: Error.', JSON.parse(JSON.stringify(error)))
      const isIosFbTokenExpired = Device.isIOS &&
        error?.userInfo?.[FBSDKGraphRequestError.HTTPStatusCodeKey] === FacebookSdkErrorCodes.httpStatusErrorCode &&
        error?.userInfo?.[FBSDKGraphRequestError.GraphErrorCodeKey] === FacebookSdkErrorCodes.graphErrorCode
      const isAndroidFbTokenExpired = Device.isAndroid &&
        error?.errorCode === FacebookSdkErrorCodes.graphErrorCode &&
        error?.requestStatusCode === FacebookSdkErrorCodes.httpStatusErrorCode
      const isFbTokenExpired = isIosFbTokenExpired || isAndroidFbTokenExpired

      if (isFbTokenExpired) {
        setFbAccessToken('')
        Logger.log('[FB_SDK]: Token expired or invalidate try login again.')
      }
      reAttemptCount = reAttemptCount + 1
      if (reAttemptCount < 3) {
        Logger.log(`[FB_SDK]: Reconnect attempt ${reAttemptCount}.`)
        checkLoginAndFetchData()
      } else {
        showFacebookSdkError()
        Logger.log('[FB_SDK]: Re-attempted 2 times, could not fetch try again after some time.')
      }
    } else if (result) {
      Logger.log('[FB_SDK]: Token valid.', result)
      if (result?.picture?.data?.url) {
        setExternalImage(result?.picture?.data?.url)
        setIsExternalImageSelected(true)
      }
    } else {
      Logger.log('[FB_SDK]: No result.')
    }
  }

  const callFbSdk = async () => {
    try {
      // LoginManager.setLoginBehavior(LOGIN_BEHAVIOUR[Platform.OS])
      const loginFbResult = await LoginManager.logInWithPermissions(['public_profile', 'email'])
      if (loginFbResult.isCancelled) {
        throw new Error('User cancelled the login process')
      }
      return true
    } catch (e) {
      Logger.log('[FB_SDK]: Something went wrong.', e)
      return false
    }
  }

  const fetchAccessToken = async () => {
    try {
      const facebookAccessToken = await AccessToken.getCurrentAccessToken()
      if (!facebookAccessToken) {
        throw new Error('Something went wrong obtaining access token')
      }
      setFbAccessToken(facebookAccessToken.accessToken)
      return facebookAccessToken.accessToken
    } catch (e) {
      Logger.log('[FB_SDK]: Something went wrong.', e)
      setFbAccessToken('')
      return ''
    }
  }

  const checkLoginAndFetchData = async () => {
    try {
      trackEventCleverTap(TRACK_EVENTS.FB_PIC_INITIATED, authDetails, { avatar_id: Number(currentSelectedIcon.split('_')?.[2]) })
      const isSdkLoggedIn = fbAccessToken || await callFbSdk()
      if (isSdkLoggedIn) {
        setUpdateProfileDetailsLoading(true)
        const accessToken = fbAccessToken || await fetchAccessToken()
        if (accessToken) {
          const infoRequest = new GraphRequest(FETCH_PROFILE_IMAGE, { accessToken }, graphRequestCallback)
          new GraphRequestManager().addRequest(infoRequest).start()
        } else {
          showFacebookSdkError()
          Logger.log('Facebook access token not found.')
        }
        setUpdateProfileDetailsLoading(false)
      } else {
        showFacebookSdkError()
      }

    } catch (e) {
      setUpdateProfileDetailsLoading(false)
      showFacebookSdkError()
      Logger.log('Something went wrong', e)
    }
  }

  return (
    <View style={styles.Container}>
      <AvatarImageBackground isExternalImageSelected={isExternalImageSelected} source={backgroundImageSource} />
      <ScreenHeader title={'Select Avatar'} onBackButtonPress={onBackButtonPress} containerStyle={styles.HeaderContainer} />
      <View>
        <IconAvatar
          showRing={true}
          style={styles.SelectedAvatar}
          icon={currentSelectedIcon}
          activeAvatar={isExternalImageSelected ? ACTIVE_AVATAR.EXTERNAL : ACTIVE_AVATAR.INTERNAL}
          avatarExternalImage={externalImage}
        />
        {!!shuffledAvatarBadge && <View style={styles.ShuffledBadgeFloatingInfo}>
          <View style={styles.ShuffledBadgeTriangleContainer}/>
          <CustomText style={styles.ShuffledBadgeInfoTextStyle}>{shuffledAvatarBadge}</CustomText>
        </View>}
      </View>
      {/* DO NOT REMOVE. having cache issues commenting for now, enable it when facebook profile feature is released. */}
      {/* <ConnectFacebook
        configEnabled={configEnabled}
        isExternalImageSelected={isExternalImageSelected}
        handleFacebookConnect={checkLoginAndFetchData}
        hanldleFacebookSync={checkLoginAndFetchData}
      /> */}
      {!!shuffledAvatars?.length && (
        <>
          <View style={styles.LimitedEditionView}>
            <SVGS.Shine style={styles.ShineGold} height={12} width={12} />
            <Text style={styles.LimitedEditionText}>{translate('shuffled.limitedEditionAvatar')}</Text>
            <Text style={styles.ExpiryDateText}>{translate('shuffled.expiresOn')}</Text>
            <Text style={styles.ExpiryDateText}>{badgeExpiryDate}</Text>
          </View>
        </>
      )}

      <FlatList
        data={availableIcons}
        renderItem={renderItem}
        numColumns={COLUMNS}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ListContainer}
      />
      <Footer disabled={disabledFooter} onChangePress={onChangePress} />
      {isUpdatingProfileDetails ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
    </View>
  )
})
