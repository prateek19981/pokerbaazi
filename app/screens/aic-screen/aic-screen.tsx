import { getImage } from '@assets'
import { AicBanners, AICBenefitsInfoModal, AICInfoCards, AicRenewComponent, CardView, CustomButton, CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, GradientText, Icon, LoadProgress, ReanimatedScrollView, ScreenHeader } from '@components'
import { config } from '@config'
import { AicBenefitsModalType, HEADER_HEIGHT } from '@constants'
import { StoreRef, useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device, Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { default as Animated, default as Reanimated, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import RNVideo from 'react-native-video'
import { AicCurrentWeekRakebackSummary } from '../aic-dashboard/components/aic-current-week-summary/aic-current-week-summary'
import { makeStyles } from './aic-screen.styles'
import { FaqSection } from './components/faq-section'

const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets`

export interface AicBenefitsResponse {
  powerUpCount: number
  exclusiveEmojis: boolean
  rakebackPercentage: number
  discountedTicketActive: boolean
  freeStdWithdrawalCount: number
  rakebackRatioOnPowerUp: number
  totalLifetimeBenefitsAmount: number
  currentWeekRakeback: {
    totalRakeback: number
    rakebackPercentage: number
    rakebackAmount: number
    rakebackPowerupRatio: number
    rakebackPowerupAmount: number
    creditDate: string
  }
  powerUpDurationInHours: number
}

export const AICScreen: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const [isButtonLoading, setIsButtonLoading] = useState(false)

  const { getAicBenefits, openAicBenefitsModal, aicBenefitsModalType, closeAicBenefitsModal, showAicBuyingModal, aicMemberData } = store.AICStore

  const { updateAicSeenData, isAicScreenSeen } = store.AppStateStore

  const [benefitsData, setBenefitsData] = useState<AicBenefitsResponse>({})
  const [isLoading, setIsLoading] = useState(true)

  const videoRef = useRef(null)
  const [showVideo, setShowVideo] = useState(isAicScreenSeen ? false : true)
  const [videoCompleted, setVideoCompleted] = useState(isAicScreenSeen ? true : false)

  const scrollY = useSharedValue(0, true)
  const benefitsCardsOpacity = useSharedValue(0, true)

  const isFocused = useIsFocused()
  const isAppMinimized = store.isAppMinimized

  const onScrollListener = useAnimatedScrollHandler((nativeEvent) => {
    const positionY = nativeEvent.contentOffset.y
    scrollY.value = positionY
  }, [])

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = HEADER_HEIGHT
    return {
      opacity: (scrollY.value >= 0 ? scrollY.value / divider : 0)
    }
  })

  const benefitsCardsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: benefitsCardsOpacity.value,
    marginTop: 10 - (benefitsCardsOpacity.value * 10)
  }))

  const onVideoEnd = () => {
    setIsLoading(false)
    setVideoCompleted(true)
    'worklet'
    benefitsCardsOpacity.value = withTiming(1, { duration: 1000 })
  }

  useEffect(() => {
    (async() => {
      setIsLoading(true)
      const result = await getAicBenefits()
      result && setBenefitsData(result)
      setIsLoading(false)
      // onVideoEnd()
    })()
    if (!isAicScreenSeen) {
      updateAicSeenData()
    }
  }, [])

  useEffect(() => {
    if ((!isFocused || isAppMinimized) && showVideo) {
      (isAppMinimized || Device.isAndroid) && setShowVideo(false)
    }
  }, [isFocused, isAppMinimized])

  useEffect(() => {
    if (!showVideo) onVideoEnd()
  }, [showVideo])

  const openBenefitsModal = (modalType, data = {}): void => {
    openAicBenefitsModal(modalType, data)
    trackEventCleverTap(TRACK_EVENTS.AIC_BENEFITS_INFO_CLICKED, store.AuthStore, {
      source: 'membership_page',
      benefit_type: modalType
    })
  }

  const VerticleLines = () => (
    <CustomView style={styles.VerticleLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )

  const onJoinNow = async (): Promise<void> => {
    trackEventCleverTap(
      TRACK_EVENTS.AIC_MEMBERSHIP_PAGE_JOIN_CLICKED,
      store.AuthStore,
      {
        cta: aicMemberData?.aicMember ? 'renew' : 'join'
      }
    )
    setIsButtonLoading(true)
    await showAicBuyingModal()
    setIsButtonLoading(false)
  }

  const handleTermPress = useRef(() => {
    deeplinkNavigate({
      redirectionType: 'WEBLINK',
      redirectionParams: {
        redirectionUrl: 'https://msite.pokerbaazi.com/allinclub/tnc',
        browserRedirection: 'internal',
        showHeader: '1',
        browserHeaderName: 'Terms & Conditions',
        backgroundColor: colors.palette.black00
      }
    })
    trackEventCleverTap(TRACK_EVENTS.AIC_TNC_CLICKED, StoreRef.store.AuthStore)
  }).current

  const HeaderRow = (title) => (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.white00, colors.palette.black15]} style={styles.HeaderGradient} />
      {VerticleLines()}
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>
        {VerticleLines()}
      </CustomView>
      <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.black15, colors.palette.white00]} style={styles.HeaderGradient} />
    </CustomView>
  )

  const textGradientColor = [colors.palette.goldAE, 'rgba(174, 126, 30, 0.5)']

  return (
    <CustomView style={styles.MainContainer}>
      {isLoading && videoCompleted ?
        (<LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
        ) :
        <ReanimatedScrollView onScroll={onScrollListener} showsVerticalScrollIndicator={false} bounces={false} overScrollMode="never" contentContainerStyle={styles.ScrollView}>
          <CustomView style={{ height: (Device.screenHeight / 680 ) * (360) }} />
          <CustomImage source={getImage('image_aic_video_bg')} style = {styles.AICCardContainer}/>
          {showVideo && !videoCompleted && <RNVideo
            ref={videoRef}
            shutterColor={colors.palette.transparent}
            source={{ uri: `${STATIC_IMAGE_CONFIG_BASE_URL}/aic/aic-card-animation.mp4` }}
            style={styles.VideoContainer}
            paused={false}
            playInBackground={true}
            muted={false}
            resizeMode={'cover'}
            repeat={false}
            onEnd={onVideoEnd}
            // onLoad={onLoadVideo}
            onError={(error) => {
              setShowVideo(false)
              Logger.log(JSON.stringify(error), error?.message)
            }}
            disableFocus={true}
          />}
          {!isLoading && videoCompleted && <Animated.View style={benefitsCardsAnimatedStyle}>
            {benefitsData.totalLifetimeBenefitsAmount > 0 && <AicRenewComponent isAicMember={true} expiryDate={''} amountSaved={benefitsData.totalLifetimeBenefitsAmount} containerStyle={styles.RenewContainer} />}
            <AicCurrentWeekRakebackSummary currentWeekRakeback={benefitsData.currentWeekRakeback} containerStyle={styles.RenewContainer} />
            {!!Object.keys(benefitsData).length && <CustomView style={styles.BenefitsContainer}>
              {HeaderRow('PRIVILEGES')}
              <AICInfoCards
                type={AicBenefitsModalType.POWER_UP}
                benefitsData={benefitsData}
                containerStyle={styles.PowerUpCard}
                onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.POWER_UP)}
              />
              <CustomView style={styles.CardsContainer}>
                {benefitsData.discountedTicketActive && <AICInfoCards
                  type={AicBenefitsModalType.DISCOUNTED_TICKETS}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.DISCOUNTED_TICKETS)}
                />}
                <AICInfoCards
                  type={AicBenefitsModalType.WITHDRAWALS}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.WITHDRAWALS)}
                />
              </CustomView>
              <CustomView style={styles.CardsContainer}>
                <AICInfoCards
                  type={AicBenefitsModalType.RAKEBACK}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.RAKEBACK)}
                />
                <AICInfoCards
                  type={AicBenefitsModalType.SUPPORT}
                  benefitsData={benefitsData}
                  onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.SUPPORT)}
                />
              </CustomView>
            </CustomView>}
            <AicBanners />
            {<CustomView style={styles.HowToJoinContainer}>
              <CustomView style={styles.HowToJoinHeader}>
                <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.white00, colors.palette.black15]} style={styles.HeaderGradient} />
                <CustomView style={styles.HowToJoinTextContainer}>
                  <CustomText style={styles.HowToJoinText}>{'Join The'}</CustomText>
                  <CustomView style={styles.RowCenter}>
                    <CustomImage source={getImage('image_aic_logo')} style={styles.AicLogoIcon} />
                    <GradientText style={styles.AllInClubText} gradientColors={textGradientColor} useAngle={true} angle={180}>
                      <CustomText style={styles.BoldText}>{'ALL-IN'}</CustomText>
                      <CustomText style={styles.MediumText}>{' CLUB'}</CustomText>
                    </GradientText>
                  </CustomView>
                </CustomView>
                <CustomLinearGradient start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} colors={[colors.palette.black15, colors.palette.white00]} style={styles.HeaderGradient} />
              </CustomView>
              <CustomView style={styles.RowCenter}>
                <CustomView style={styles.IconContainer}>
                  <CustomImage source={getImage('image_aic_logo_glow')} style={styles.InviteIcon} />
                </CustomView>
                <CustomView style={styles.Flex1}>
                  <CustomText style={styles.HowToJoinTitle}>{'Buy a Subscription'}</CustomText>
                  <CustomText style={styles.HowToJoinSubTitle}>{'Available to all players – purchase to become a member.'}</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={[styles.IconContainer, styles.HowToJoinLineContainer]}>
                <CustomView style={styles.HowToJoinLine} />
              </CustomView>
              <CustomView style={styles.RowCenter}>
                <CustomView style={styles.IconContainer}>
                  <CustomImage source={getImage('image_aic_pb_icon')} style={styles.AicPbIcon} />
                </CustomView>
                <CustomView style={styles.Flex1}>
                  <CustomText style={styles.HowToJoinTitle}>{'Access via PokerBaazi App'}</CustomText>
                  <CustomText style={styles.HowToJoinSubTitle}>{'Your membership activates instantly in the app.'}</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={[styles.IconContainer, styles.HowToJoinLineContainer]}>
                <CustomView style={styles.HowToJoinLine} />
              </CustomView>
              <CustomView style={styles.RowCenter}>
                <CustomView style={styles.IconContainer}>
                  <CustomImage source={getImage('image_aic_rocket_glow')} style={styles.AICIcon} />
                </CustomView>
                <CustomView style={styles.Flex1}>
                  <CustomText style={styles.HowToJoinTitle}>{'Enjoy Exclusive Benefits'}</CustomText>
                  <CustomText style={styles.HowToJoinSubTitle}>{'Unlock premium perks instantly with your subscription.'}</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>}
            {HeaderRow('FAQ’S')}
            <FaqSection />
            <CustomTouchableOpacity
              style={styles.TermsConditionsContainer}
              onPress={handleTermPress}>
              <CustomView style={styles.TermsConditionsIconContainer}>
                <CustomImage source={getImage('image_aic_terms_conditions_icon')} style={styles.TermsConditionsIcon} />
              </CustomView>
              <CustomText style={styles.TermsConditionsText}>{'View all Terms and Conditions'}</CustomText>
              <Icon name={'ios-arrow-forward'} color={colors.palette.greyA6A} size={20} />
            </CustomTouchableOpacity>
          </Animated.View>}
        </ReanimatedScrollView>
      }
      {!isLoading && videoCompleted && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomButton title={'Join Now'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} isLoading={isButtonLoading}
              onPress={onJoinNow}
            />
          }
        </CardView>
      )
      }
      <AICBenefitsInfoModal aicBenefitsModalType={aicBenefitsModalType} onModalHide={closeAicBenefitsModal} benefitsData={benefitsData} />
      <ScreenHeader backButtonColor={colors.palette.gre7A7} containerStyle={[styles.HeaderStyle, styles.ScreenHeaderContainer]} />
      <Reanimated.View style={[styles.ScreenHeaderContainer, headerAnimatedStyle]}>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title='ALL-IN CLUB' containerStyle={styles.HeaderStyle} />
      </Reanimated.View>
    </CustomView>
  )
})
