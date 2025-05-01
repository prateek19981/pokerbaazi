import { getImage } from '@assets'
import {
  AicBanners,
  AICBenefitsInfoModal,
  AICInfoCards,
  AicRenewComponent,
  CardView,
  CustomButton,
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GradientText,
  Icon,
  LoadProgressV2,
  ReanimatedScrollView,
  ScreenHeader
} from '@components'
import { config } from '@config'
import { AicBenefitsModalType, HEADER_HEIGHT } from '@constants'
import { StoreRef, useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device, Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn, runOnJS, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import RNVideo from 'react-native-video'
import type { OnVideoErrorData } from 'react-native-video/src/specs/VideoNativeComponent'
import { AicCurrentWeekRakebackSummary } from '../aic-dashboard/components/aic-current-week-summary/aic-current-week-summary'
import { makeStyles } from './aic-screen.styles'
import { FaqSection } from './components/faq-section'

const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets`

const VerticalLines = (): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  return (
    <CustomView style={styles.VerticleLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )
}

const HeaderRow = ({ title }: { title: string }): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  return (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.white00, colors.palette.black15]}
        style={styles.HeaderGradient}
      />
      <VerticalLines />
      <CustomFastText style={styles.HeaderText}>{title}</CustomFastText>
      <CustomView style={styles.RightPart}>
        <VerticalLines />
      </CustomView>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.black15, colors.palette.white00]}
        style={styles.HeaderGradient}
      />
    </CustomView>
  )
}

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
  const { aicBenefitsModalType, aicMemberData } = store.AICStore
  const { isAicScreenSeen } = store.AppStateStore

  const aicBannerViewRef = useRef<View>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isButtonLoading, setIsButtonLoading] = useState(false)
  const [showVideo, setShowVideo] = useState(!isAicScreenSeen)
  const [videoCompleted, setVideoCompleted] = useState(isAicScreenSeen)
  const [benefitsData, setBenefitsData] = useState<AicBenefitsResponse>({} as unknown as AicBenefitsResponse)
  const [isCarousalInView, setIsCarousalInView] = useState<boolean>(false)
  const carousalPageY = useRef<number>(0)

  const scrollY = useSharedValue(0, true)

  const isFocused = useIsFocused()

  const onScrollListener = useAnimatedScrollHandler((nativeEvent) => {
    scrollY.value = nativeEvent.contentOffset.y
    runOnJS(setIsCarousalInView)(nativeEvent.contentOffset.y > (carousalPageY.current - nativeEvent.layoutMeasurement.height))
  }, [])

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: scrollY.value >= 0 ? scrollY.value / HEADER_HEIGHT : 0
  }))

  const onVideoEnd = useRef(() => {
    setVideoCompleted(true)
  }).current

  const onVideoError = useRef((error: OnVideoErrorData) => {
    setShowVideo(false)
    Logger.log(JSON.stringify(error), 'AICScreen::onVideoError')
  }).current

  const initAicScreen = useCallback(async () => {
    setIsLoading(true)
    const result = await store.AICStore?.getAicBenefits()
    if (result) {
      setBenefitsData(result)
    }
    setIsLoading(false)
    if (!isAicScreenSeen) {
      store.AppStateStore.updateAicSeenData()
    }
  }, [isAicScreenSeen])

  useEffect(() => {
    initAicScreen()
  }, [])

  useEffect(() => {
    if ((!isFocused || store.isAppMinimized) && showVideo) {
      ;(store.isAppMinimized || Device.isAndroid) && setShowVideo(false)
    }
  }, [isFocused, store.isAppMinimized])

  useEffect(() => {
    if (!showVideo) onVideoEnd()
  }, [showVideo])

  const openBenefitsModal = useRef((modalType: AicBenefitsModalType, data = {}): void => {
    store.AICStore.openAicBenefitsModal(modalType, data)
    trackEventCleverTap(TRACK_EVENTS.AIC_BENEFITS_INFO_CLICKED, store.AuthStore, {
      source: 'membership_page',
      benefit_type: modalType
    })
  }).current

  const onJoinNow = useCallback(async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.AIC_MEMBERSHIP_PAGE_JOIN_CLICKED, store.AuthStore, {
      cta: aicMemberData?.aicMember ? 'renew' : 'join'
    })
    setIsButtonLoading(true)
    await store.AICStore.showAicBuyingModal()
    setIsButtonLoading(false)
  }, [aicMemberData?.aicMember])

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
    trackEventCleverTap(TRACK_EVENTS.AIC_TNC_CLICKED, StoreRef.store?.AuthStore)
  }).current

  const onLayout = useRef((): void => {
    aicBannerViewRef.current?.measure((_x, _y, _width, _height, _pageX, pageY) => {
      carousalPageY.current = pageY
    })
  }).current

  const textGradientColor = [colors.palette.goldAE, 'rgba(174, 126, 30, 0.5)']

  return (
    <CustomView style={styles.MainContainer}>
      {(isLoading && videoCompleted)
        ? <LoadProgressV2 containerStyle={styles.AbsoluteCenter} />
        : (
          <ReanimatedScrollView
            onScroll={onScrollListener}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
            contentContainerStyle={styles.ScrollView}
          >
            <CustomView style={{ height: (Device.screenHeight / 680) * 360 }} />
            <CustomImage source={getImage('image_aic_video_bg')} style={styles.AICCardContainer} />
            {showVideo && !videoCompleted && (
              <RNVideo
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
                onError={onVideoError}
                disableFocus={true}
              />
            )}
            {!isLoading && videoCompleted && (
              <Reanimated.View style={styles.BenefitsCardsStyle} entering={FadeIn.delay(1000)}>
                {benefitsData.totalLifetimeBenefitsAmount > 0 && (
                  <AicRenewComponent
                    isAicMember={true}
                    expiryDate={''}
                    amountSaved={benefitsData.totalLifetimeBenefitsAmount}
                    containerStyle={styles.RenewContainer}
                  />
                )}
                <AicCurrentWeekRakebackSummary
                  currentWeekRakeback={benefitsData.currentWeekRakeback}
                  containerStyle={styles.RenewContainer}
                />
                {!!Object.keys(benefitsData).length && (
                  <CustomView style={styles.BenefitsContainer}>
                    <HeaderRow title={'PRIVILEGES'} />
                    <AICInfoCards
                      type={AicBenefitsModalType.POWER_UP}
                      benefitsData={benefitsData}
                      containerStyle={styles.PowerUpCard}
                      onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.POWER_UP)}
                    />
                    <CustomView style={styles.CardsContainer}>
                      {benefitsData.discountedTicketActive && (
                        <AICInfoCards
                          type={AicBenefitsModalType.DISCOUNTED_TICKETS}
                          benefitsData={benefitsData}
                          onInfoIconPress={() => openBenefitsModal(AicBenefitsModalType.DISCOUNTED_TICKETS)}
                        />
                      )}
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
                  </CustomView>
                )}
                <CustomView ref={aicBannerViewRef} onLayout={onLayout}>
                  {isCarousalInView ? <AicBanners /> : null}
                </CustomView>
                {
                  <CustomView style={styles.HowToJoinContainer}>
                    <CustomView style={styles.HowToJoinHeader}>
                      <CustomLinearGradient
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        colors={[colors.palette.white00, colors.palette.black15]}
                        style={styles.HeaderGradient}
                      />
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
                      <CustomLinearGradient
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        colors={[colors.palette.black15, colors.palette.white00]}
                        style={styles.HeaderGradient}
                      />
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
                  </CustomView>
                }
                <HeaderRow title={'FAQs'} />
                <FaqSection />
                <CustomTouchableOpacity style={styles.TermsConditionsContainer} onPress={handleTermPress}>
                  <CustomView style={styles.TermsConditionsIconContainer}>
                    <CustomImage source={getImage('image_aic_terms_conditions_icon')} style={styles.TermsConditionsIcon} />
                  </CustomView>
                  <CustomText style={styles.TermsConditionsText}>{'View all Terms and Conditions'}</CustomText>
                  <Icon name={'ios-arrow-forward'} color={colors.palette.greyA6A} size={20} />
                </CustomTouchableOpacity>
              </Reanimated.View>
            )}
          </ReanimatedScrollView>
        )}
      {!isLoading && videoCompleted && (
        <CardView style={styles.BottomCTAContainer}>
          {
            <CustomButton
              title={aicMemberData?.aicMember ? 'Renew' : 'Join Now'}
              type="solid"
              style={styles.ButtonStyle}
              titleStyle={styles.ButtonTextStyle}
              isLoading={isButtonLoading}
              onPress={onJoinNow}
            />
          }
        </CardView>
      )}
      <AICBenefitsInfoModal
        aicBenefitsModalType={aicBenefitsModalType}
        onModalHide={store.AICStore.closeAicBenefitsModal}
        benefitsData={benefitsData}
      />
      <ScreenHeader backButtonColor={colors.palette.gre7A7} containerStyle={[styles.HeaderStyle, styles.ScreenHeaderContainer]} />
      <Reanimated.View style={[styles.ScreenHeaderContainer, headerAnimatedStyle]}>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title="ALL-IN CLUB" containerStyle={styles.HeaderStyle} />
      </Reanimated.View>
    </CustomView>
  )
})
