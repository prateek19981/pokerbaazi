import { getAvatarIcon, getImage, Lotties } from '@assets'
import {
  CustomButton,
  CustomImage,
  CustomLinearGradient,
  CustomLottieView,
  CustomLottieViewRef,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GradientText,
  Icon,
  IconAvatar,
  SwipeModal
} from '@components'
import { colors } from '@theme'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { makeStyles } from './all-in-club-invitation.styles'
import Reanimated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { AudioPlayer, Device, Logger, SoundType } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { config } from '@config'
const INVITATION_TYPE = {
  ADMIN: 'system',
  USER: 'user'
}

export const AllInClubInvitation: React.FC = observer(() => {
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()
  const { aicInviteData, deleteAicInviteData } = store.AppStateStore
  const {
    active_member: activeMember,
    invited_by: invitedBy,
    invited_by_username: invitedByUsername = '',
    avatar_img: avatarImg = '',
    active_avatar: activeAvatar = '',
    avatar_external_image: avatarExternalImage = ''
  } = aicInviteData
  const { firstName } = store.UserStore.personalInformation
  const { invitationLetterMessage = '', buttonText = '', initialHeading, initialSubHeading, logoInitialPart, logoLaterPart, logoSubHeader, buttonTopText } = store.AppStaticConfigStore.aicConfig || {}
  const { showInviteModal, updateShowInviteModal } = store.AICStore
  const isByAdmin = invitedBy === INVITATION_TYPE.ADMIN

  const endPosition = 90 + (Device.screenHeight / 4)

  const lottieRef = useRef<CustomLottieViewRef>(null)

  const [initialState, setInitialState] = useState(true)
  const [showButton, setShowButton] = useState(false)

  const onModalClose = (): void => {
    updateShowInviteModal(false)
    deleteAicInviteData()
  }

  // const play = async (sound: SoundType) => {
  //   try {
  //     if (config.ENABLE_AUDIO) {
  //       await AudioPlayer.playSound(sound, true)
  //     }
  //   } catch (err) {
  //     Logger.error(`Cannot play sound: ${sound}`, err)
  //   }
  // }

  const opacityHeader = useSharedValue(0)
  const scaleHeader = useSharedValue(0.7)
  const opacityHeaderLater = useSharedValue(0)
  const scaleHeaderLater = useSharedValue(0.7)

  const logoPosition = useSharedValue(0)
  const logoScale = useSharedValue(1)

  const letterScale = useSharedValue(.25)

  const textOpacity = useSharedValue(0)

  const CustomReAnimatedView = Reanimated.createAnimatedComponent(CustomView)
  const CustomReAnimatedImage = Reanimated.createAnimatedComponent(CustomImage)
  const CustomReAnimatedLinerGradient = Reanimated.createAnimatedComponent(CustomLinearGradient)
  const CustomReAnimatedText = Reanimated.createAnimatedComponent(CustomText)

  const animatedStyleLogo = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }, { translateY: logoPosition.value }]
  }))

  const animatedStyleHeader = useAnimatedStyle(() => ({
    opacity: opacityHeader.value,
    transform: [{ scale: scaleHeader.value }],
    height: !opacityHeader.value ? 0 : 'auto'
  }))

  const animatedStyleHeaderSecond = useAnimatedStyle(() => ({
    opacity: opacityHeaderLater.value,
    transform: [{ scale: scaleHeaderLater.value }],
    height: !opacityHeaderLater.value ? 0 : 'auto'
  }))

  const animatedStyleLetter = useAnimatedStyle(() => ({
    transform: [{ scale: letterScale.value }]
  }))

  const animatedStyleText = useAnimatedStyle(() => ({
    opacity: textOpacity.value
  }))

  const toggleAnimation = (): void => {
    'worklet'
    scaleHeader.value = withTiming(1, { duration: 500 })
    opacityHeader.value = withTiming(1, { duration: 500 })
  }

  const toggleTransitionAnimation = (): void => {
    'worklet'
    logoPosition.value = withTiming(-endPosition, {
      duration: 800,
      easing: Easing.inOut(Easing.cubic)
    })
    logoScale.value = withDelay(200, withTiming(1.1, {
      duration: 800,
      easing: Easing.inOut(Easing.cubic)
    }))

    scaleHeader.value = withTiming(.7, { duration: 500, easing: Easing.inOut(Easing.cubic) })

    opacityHeader.value = withTiming(0, { duration: 500 }, () => {
      opacityHeaderLater.value = withTiming(1, { duration: 600, easing: Easing.inOut(Easing.cubic) })
      scaleHeaderLater.value = withTiming(1, { duration: 600, easing: Easing.inOut(Easing.cubic) })
    })
    letterScale.value = withTiming(1, { duration: 400, easing: Easing.inOut(Easing.cubic) })
    textOpacity.value = withDelay(400, withTiming(1, { duration: 200, easing: Easing.inOut(Easing.cubic) }))

    runOnJS(setShowButton)(true)
  }
  const playLottie = (): void => {
    lottieRef.current?.play()
  }

  const onLottieEnd = (): void => {
    setInitialState(false)
    toggleTransitionAnimation()
  }

  const startAnimation = (): void => {
    setTimeout(() => {
      playLottie()
      // play('aicInvite').then(() => {})
      toggleAnimation()
      setTimeout(() => {
        onLottieEnd()
      }, 3000)
    }, 1000)
  }

  useEffect(() => {
    if (showInviteModal && activeMember)startAnimation()
  }, [showInviteModal, activeMember])

  const gradientColors = ['#FFF', '#FFF8EA']
  const textGradientColor = ['#AE7F1E', '#FBECB8']
  const start = { x: 0, y: 1 }
  const end = { x: 0, y: 0 }

  const ButtonContainer: React.FC = () => (
    <CustomView style={styles.BottomContainer}>
      {showButton && <CustomText style={styles.ButttonTopText}>{buttonTopText}</CustomText>}
      {showButton && <CustomButton
        title={buttonText}
        titleStyle={styles.ButtonTitle}
        containerStyle={styles.ButtonContainer}
        onPress={() => {
          navigation.navigate('AppSettingsUpdates')
          onModalClose()
        }}
      />}
    </CustomView>
  )

  if (!activeMember) return null
  return (
    <SwipeModal
      isVisible={showInviteModal}
      onBackdropPress={() => null}
      showHeader={false}
      animationOffset={-500}
      enableSwipe={false}
      containerStyle={styles.SwipeContentStyle}
    >
      <CustomView style={styles.MainContainer}>
        <CustomScrollView style={styles.ScrollView}>
          <CustomImage source={getImage('image_aic_invitation_bg')} style={styles.GradientBg} resizeMode="cover" />
          <CustomImage source={getImage('image_aic_lines_bg')} style={styles.LinesHeaderBg} resizeMode="cover" />
          <CustomView style={styles.HeaderContainer}>
            <CustomReAnimatedView style={[styles.CongratsHeader, animatedStyleHeader]}>
              <CustomText style={styles.PrimaryHeaderText}>{initialHeading}</CustomText>
              <CustomText style={styles.SecondaryHeaderText}>{`${initialSubHeading} ${isByAdmin ? '' : 'By'}`}</CustomText>
              {!isByAdmin && (
                <CustomView style={styles.UserNameContainer}>
                  <IconAvatar
                    icon={getAvatarIcon(avatarImg)}
                    style={styles.AvatarIcon}
                    activeAvatar={activeAvatar}
                    avatarExternalImage={avatarExternalImage}
                  />
                  <CustomText style={styles.userIdText}>{invitedByUsername}</CustomText>
                </CustomView>
              )}
            </CustomReAnimatedView>
            <CustomReAnimatedView style={[styles.AicHeaderContainer, animatedStyleHeaderSecond]}>
              <GradientText style={styles.AllInClubText} gradientColors={textGradientColor} angle={180} location={[0.4, 1]}>
                <CustomText style={styles.BoldText}>{logoInitialPart}</CustomText>
                <CustomText>{logoLaterPart}</CustomText>
              </GradientText>
              <CustomText style={styles.ExclusiveText}>{logoSubHeader}</CustomText>
            </CustomReAnimatedView>
          </CustomView>
          <CustomView>
            <CustomView style={styles.CenterContainer}>
              <CustomView style={styles.LottieContainer}>
                <CustomLottieView
                  style={styles.LottieStyle}
                  source={Lotties.InviteLetter}
                  ref={lottieRef}
                  autoPlay={false}
                  loop={false}
                />
              </CustomView>
              {!initialState && <CustomReAnimatedImage style={[styles.AicLogo, animatedStyleLogo]} source={getImage('image_aic_logo')} />}
              {!initialState && <CustomReAnimatedLinerGradient style={[styles.LetterContainer, animatedStyleLetter]} colors={gradientColors} start={start} end={end}>
                <CustomReAnimatedText style={[styles.NameText, animatedStyleText]}><CustomText>{`Hey ${firstName}`}</CustomText></CustomReAnimatedText>
                <CustomReAnimatedText style={[styles.LetterText, animatedStyleText]}>{invitationLetterMessage}</CustomReAnimatedText>
              </CustomReAnimatedLinerGradient>
              }
            </CustomView>
          </CustomView>
        </CustomScrollView>
        <ButtonContainer />
        {showButton && <CustomTouchableOpacity style={styles.CrossIcon} onPress={onModalClose}>
          <Icon name={'header-cross'} size={20} color={colors.palette.grey373} />
        </CustomTouchableOpacity>}
      </CustomView>
    </SwipeModal>
  )
})
