import { getAvatarIcon, getImage, Lotties } from '@assets'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '@baazi-games/rn-icomoon'
import { AicBenefitsModalType } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { AicBenefitsResponse } from '@screens'
import { colors } from '@theme'
import { Device, ExpoAudioPlayer, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Audio } from 'expo-av'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { LayoutChangeEvent, ScrollView } from 'react-native'
import Reanimated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated'
import { AicBanners } from '../aic-banners'
import { AICBenefitsInfoModal } from '../aic-benefits-info-modal'
import { CustomButton } from '../custom-button'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomLottieView, CustomLottieViewRef } from '../custom-lottie-view'
import { CustomImage, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { GradientText } from '../gradient-text'
import { IconAvatar } from '../icon-avatar'
import { AICBenefits } from './aic-benefits'
import { makeStyles } from './all-in-club-invitation.styles'

const INVITATION_TYPE = {
  ADMIN: 'system',
  USER: 'user'
}

const CustomReAnimatedView = Reanimated.createAnimatedComponent(CustomView)
const CustomReAnimatedImage = Reanimated.createAnimatedComponent(CustomImage)
const CustomReAnimatedLinerGradient = Reanimated.createAnimatedComponent(CustomLinearGradient)
const CustomReAnimatedText = Reanimated.createAnimatedComponent(CustomText)

export const AllInClubInvitation: React.FC = observer(() => {
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()
  const { aicInviteData, deleteAicInviteData, closeAppDrawer } = store.AppStateStore
  const { getAicBenefits, openAicBenefitsModal, aicBenefitsModalType, closeAicBenefitsModal } = store.AICStore
  const [benefitsData, setBenefitsData] = useState<AicBenefitsResponse>({ } as unknown as AicBenefitsResponse)
  const heightRef = useRef<{ height: number; top: number } | null>(null)
  const LOTTIE_HEIGHT = (400 / 440) * Device.screenWidth

  const {
    active_member: activeMember,
    invited_by: invitedBy,
    invited_by_username: invitedByUsername = '',
    avatar_img: avatarImg = '',
    active_avatar: activeAvatar = '',
    avatar_external_image: avatarExternalImage = ''
  } = aicInviteData
  const { firstName } = store.UserStore.personalInformation
  const { userNickname } = store.AuthStore
  const {
    invitationLetterMessage = '',
    initialHeading,
    initialSubHeading,
    logoInitialPart,
    logoLaterPart,
    logoSubHeader
  } = store.AppStaticConfigStore.aicConfig || {}
  const { showInviteModal, updateShowInviteModal } = store.AICStore
  const isByAdmin = invitedBy === INVITATION_TYPE.ADMIN

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const scrollViewRef = useRef<ScrollView>(null)

  const [initialState, setInitialState] = useState(true)
  const [showButtonState, setShowButtonState] = useState(0)
  const [showLottie, setShowLottie] = useState(true)
  const benefitsOffset = useRef({ y: 0, height: 0 })

  const scrollToBenefitElement = (): void => {
    scrollViewRef?.current?.scrollTo({ x: 0, y: benefitsOffset.current.y + benefitsOffset.current.height + 230, animated: true })
  }

  const soundRef = useRef<null | Audio.Sound>(null)
  const onModalClose = (): void => {
    updateShowInviteModal(false)
    deleteAicInviteData()
  }

  const opacityHeader = useSharedValue(0)
  const scaleHeader = useSharedValue(0.7)
  const opacityHeaderLater = useSharedValue(0)
  const scaleHeaderLater = useSharedValue(0.7)

  const logoPosition = useSharedValue(0)
  const logoScale = useSharedValue(0.6)

  const letterScale = useSharedValue(0.25)
  const letterPosition = useSharedValue(0)

  const textOpacity = useSharedValue(0)

  const BenefitContainerOpacity = useSharedValue(0)
  const opacityIcon = useSharedValue(1)

  const animatedStyleLogo = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    top: logoPosition.value
  }))

  const onLayout = (e: LayoutChangeEvent): void => {
    heightRef.current = { height: e.nativeEvent.layout.height, top: e.nativeEvent.layout.y }
  }

  const setBenefitOffsetValue = useRef((val: { y: number; height: number }) => {
    benefitsOffset.current = val
  }).current

  const onLayoutLetter = (event: LayoutChangeEvent): void => {
    const { y = 0, height = 0 } = event.nativeEvent.layout
    setBenefitOffsetValue({ y, height })
  }

  const opacityValues = (value: number, index: number): number => {
    'worklet'
    if (value > 0.66) return index == 1 ? 1 : index == 2 ? 0.66 : 0.33
    else if (value > 0.33) return index == 1 ? 0.66 : index == 2 ? 1 : 0.33
    else return index == 1 ? 0.33 : index == 2 ? 0.66 : 1
  }

  const arrowUpStyle = useAnimatedStyle(() => ({
    opacity: opacityValues(opacityIcon.value, 1)
  }))
  const arrowMidStyle = useAnimatedStyle(() => ({
    opacity: opacityValues(opacityIcon.value, 2)
  }))
  const arrowDownStyle = useAnimatedStyle(() => ({
    opacity: opacityValues(opacityIcon.value, 3)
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
    transform: [{ scale: letterScale.value }],
    top: letterPosition.value
  }))

  const animatedStyleText = useAnimatedStyle(() => ({
    opacity: textOpacity.value
  }))

  const animatedStyleBenefitContainer = useAnimatedStyle(() => ({
    opacity: BenefitContainerOpacity.value
  }))

  const blinkingAnimation = (): void => {
    opacityIcon.value = withRepeat(
      withSequence(withTiming(0, { duration: 750, easing: Easing.linear }), withTiming(1, { duration: 0, easing: Easing.linear })),
      -1
    )
  }

  const toggleAnimation = (): void => {
    'worklet'
    scaleHeader.value = withTiming(1, { duration: 500 })
    opacityHeader.value = withTiming(1, { duration: 500 })
  }

  const toggleOpacityAnimation = (): void => {
    'worklet'
    BenefitContainerOpacity.value = withTiming(1, { duration: 300 })
  }

  const toggleTransitionAnimation = (): void => {
    'worklet'
    logoPosition.value = (heightRef?.current?.top || 0) + LOTTIE_HEIGHT / 2 - 45
    letterPosition.value = (heightRef?.current?.top || 0) / 2

    logoPosition.value = withTiming(-125, {
      duration: 800,
      easing: Easing.inOut(Easing.cubic)
    })
    logoScale.value = withDelay(
      200,
      withTiming(1, {
        duration: 600,
        easing: Easing.inOut(Easing.cubic)
      })
    )

    scaleHeader.value = withTiming(0.7, { duration: 500, easing: Easing.inOut(Easing.cubic) })

    opacityHeader.value = withTiming(0, { duration: 500 }, () => {
      opacityHeaderLater.value = withTiming(1, { duration: 600, easing: Easing.inOut(Easing.cubic) })
      scaleHeaderLater.value = withTiming(1, { duration: 600, easing: Easing.inOut(Easing.cubic) })
    })
    letterScale.value = withTiming(1, { duration: 400, easing: Easing.inOut(Easing.cubic) })
    letterPosition.value = withTiming(0, { duration: 800, easing: Easing.inOut(Easing.cubic) })
    textOpacity.value = withDelay(400, withTiming(1, { duration: 200, easing: Easing.inOut(Easing.cubic) }))

    runOnJS(setShowButtonState)(1)
  }
  const playLottie = (): void => {
    lottieRef.current?.play()
  }

  const onLottieEnd = (): void => {
    setInitialState(false)
    blinkingAnimation()
    toggleTransitionAnimation()
  }

  const onScrollBegin = (): void => {
    if (!BenefitContainerOpacity.value) {
      toggleOpacityAnimation()
      scrollToBenefitElement()
      trackEventCleverTap(TRACK_EVENTS.AIC_INVITE_VIEW_BENEFITS_CLICKED, store.AuthStore, {
        source: 'invite_splash'
      })
    }
    setShowButtonState(2)
  }

  const onPressViewBenefits = (): void => {
    onScrollBegin()
  }

  const openBenefitsModal = (modalType: AicBenefitsModalType, data = {}): void => {
    openAicBenefitsModal(modalType, data)
    trackEventCleverTap(TRACK_EVENTS.AIC_BENEFITS_INFO_CLICKED, store.AuthStore, {
      source: 'invite_flow',
      benefit_type: modalType
    })
  }

  const loadBackgroundAudio = useCallback(async (): Promise<void> => {
    try {
      soundRef.current = await ExpoAudioPlayer.loadLocalAudio(require('./assets/aic-invite.mp3'), false)
      await soundRef.current.playAsync()
    } catch (error) {
      console.error('Error loading background audio, retrying...', error)
    }
  }, [])
  const fetchBenefitData = async (): Promise<void> => {
    const result = await getAicBenefits()
    result && setBenefitsData(result)
  }

  const startAnimation = (): void => {
    setTimeout(() => {
      playLottie()
      loadBackgroundAudio()
      toggleAnimation()
      setTimeout(() => {
        onLottieEnd()
      }, 3000)
    }, 100)
  }

  useEffect(() => {
    if (showInviteModal && activeMember) {
      fetchBenefitData()
      startAnimation()
      trackEventCleverTap(TRACK_EVENTS.AIC_INVITE_SPLASH_APPEARED, store.AuthStore)
    }
  }, [showInviteModal, activeMember])

  const gradientColors = [colors.palette.white, '#FFF8EA']
  const textGradientColor = [colors.palette.goldAE, 'rgba(174, 126, 30, 0.5)']

  const start = { x: 0, y: 1 }
  const end = { x: 0, y: 0 }

  const ButtonContainer: React.FC = () => (
    <CustomView style={styles.BottomContainer}>
      <CustomButton
        title={'Go to dashboard'}
        titleStyle={styles.ButtonTitle}
        containerStyle={styles.ButtonContainer}
        onPress={() => {
          closeAppDrawer()
          navigation.navigate('AICDashboard')
          onModalClose()
          trackEventCleverTap(TRACK_EVENTS.AIC_INVITE_DASHBOARD_CTA_CLICKED, store.AuthStore)
        }}
      />
    </CustomView>
  )
  const ViewMoreComponent: React.FC = () => (
    <CustomView style={styles.ViewMoreContainer}>
      <CustomTouchableOpacity style={styles.ViewBenefitContainer} onPress={onPressViewBenefits}>
        <GradientText style={styles.ViewBenefitsText} gradientColors={textGradientColor} angle={129}>
          <CustomText>View Benefits</CustomText>
        </GradientText>
        <CustomReAnimatedImage source={getImage('image_gold_arrow')} style={[styles.Arrow, arrowUpStyle]} />
        <CustomReAnimatedImage source={getImage('image_gold_arrow')} style={[styles.Arrow, arrowMidStyle]} />
        <CustomReAnimatedImage source={getImage('image_gold_arrow')} style={[styles.Arrow, arrowDownStyle]} />
      </CustomTouchableOpacity>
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
        <CustomScrollView
          style={styles.ScrollView}
          onScrollBeginDrag={onScrollBegin}
          showsVerticalScrollIndicator={false}
          ref={scrollViewRef}
          contentContainerStyle={styles.ScrollContentContainerStyle}
        >
          <CustomImage source={getImage('image_aic_invitation_bg')} style={styles.GradientBg} resizeMode="cover" />
          <CustomImage source={getImage('image_aic_lines_bg')} style={styles.LinesHeaderBg} resizeMode="cover" />
          <CustomView style={styles.HeaderContainer}>
            <CustomReAnimatedView style={[styles.CongratsHeader, animatedStyleHeader]}>
              <CustomText style={styles.PrimaryHeaderText}>{initialHeading}</CustomText>
              <CustomText style={styles.SecondaryHeaderText}>{`${initialSubHeading} ${isByAdmin ? '' : 'by'}`}</CustomText>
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
              <GradientText style={styles.AllInClubText} gradientColors={textGradientColor} angle={180}>
                <CustomText style={styles.BoldText}>{logoInitialPart}</CustomText>
                <CustomText>{logoLaterPart}</CustomText>
              </GradientText>
              <CustomText style={styles.ExclusiveText}>{logoSubHeader}</CustomText>
            </CustomReAnimatedView>
          </CustomView>
          <CustomView style={styles.CenterContainer}>
            {showLottie && (
              <CustomView style={styles.LottieContainer} onLayout={(e) => onLayout(e)}>
                <CustomLottieView
                  style={styles.LottieStyle}
                  source={Lotties.InviteLetter}
                  ref={lottieRef}
                  autoPlay={false}
                  loop={false}
                  onAnimationFinish={() => setShowLottie(false)}
                />
              </CustomView>
            )}
            {!initialState && (
              <CustomReAnimatedLinerGradient
                style={[styles.LetterContainer, animatedStyleLetter]}
                colors={gradientColors}
                start={start}
                end={end}
                useAngle={true}
                angle={336}
              >
                <CustomReAnimatedText style={[styles.NameText, animatedStyleText]}>
                  <CustomText style={styles.BoldText}>{`Hi ${firstName ? firstName : userNickname},`}</CustomText>
                </CustomReAnimatedText>
                <CustomReAnimatedText style={[styles.LetterText, animatedStyleText]} onLayout={onLayoutLetter}>
                  {invitationLetterMessage}
                </CustomReAnimatedText>
              </CustomReAnimatedLinerGradient>
            )}
            {!initialState && <CustomReAnimatedImage style={[styles.AicLogo, animatedStyleLogo]} source={getImage('image_aic_logo')} />}
          </CustomView>
          {!initialState && (
            <CustomReAnimatedView style={animatedStyleBenefitContainer}>
              <AICBenefits benefitsData={benefitsData} openAicBenefitsModal={openBenefitsModal} />
              <AicBanners />
            </CustomReAnimatedView>
          )}
          {showButtonState === 1 && <ViewMoreComponent />}
        </CustomScrollView>
        {showButtonState === 2 && <ButtonContainer />}
        {!!showButtonState && (
          <CustomTouchableOpacity style={styles.CrossIcon} onPress={onModalClose}>
            <Icon name={'header-cross'} size={20} color={colors.palette.grey373} />
          </CustomTouchableOpacity>
        )}
      </CustomView>
      <AICBenefitsInfoModal aicBenefitsModalType={aicBenefitsModalType} onModalHide={closeAicBenefitsModal} benefitsData={benefitsData} />
    </SwipeModal>
  )
})
