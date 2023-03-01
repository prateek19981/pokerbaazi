import { View, ScrollView, Linking } from 'react-native'
import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  CustomVideo,
  CustomYoutubeIframe,
  GenericErrorLottie,
  Icon,
  ScreenHeader,
} from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useCallback, useRef, useState } from 'react'
import { styles } from './nps-home-screen.styles'
import { images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import TnC from './assets/TnC.svg'
import { useStores } from '@models'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../poker-tables/poker-table-view-new/blocks'

interface NpsHomeScreenProps {
  route?: any
}

const VIDEO = require('./assets/nps.mp4')
const SHORT_VIDEO = require('./assets/nps-short.mp4')

export const NpsHomeScreen: FunctionComponent<NpsHomeScreenProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const [showVideo, setShowVideo] = useState(true)
  const [videoCompleted, setVideoCompleted] = useState(false)
  const [onVideoError, setOnVideoError] = useState(false)
  const scrollRef = useRef(null)
  const longVideoRef = useRef(null)
  const shortVideoRef = useRef(null)
  const [videoLoadingFailed, setVideoLoadingFailed] = useState(false)
  const imageOpacity = useSharedValue(0)

  const { homeScreenConfig } = store.AppStaticConfigStore.npsConfig

  const ImageOpacity = useAnimatedStyle(() => {
    return {
      opacity: imageOpacity.value,
    }
  })

  const onBackButtonPress = useRef(() => {
    navigation.goBack()
    store.AppStateStore.setShowNpsShortVideo(false)
    store.AudioPlayerStore.setForcePause(false)
    setVideoLoadingFailed(false)
    animateTiming(imageOpacity, 0, { duration: 1000 })
  }).current

  const navigateTo = useRef((screenName) => {
    navigation.navigate(screenName)
  }).current

  const navigateToTourney = useRef(() => {
    navigation.navigate('HomeTourney', { tab: 'TAB4' })
  }).current

  const setVideoState = () => {
    setVideoCompleted(true)
    if (showVideo) {
      setShowVideo(false)
    }
  }

  const _onPlaybackStatusUpdate = (playbackStatus) => {
    if (playbackStatus?.didJustFinish && !videoCompleted) {
      setVideoState()
    }
  }

  const onEndReached = () => {
    if (!videoCompleted) {
      setVideoState()
    }
  }

  const onErrorCustom = () => {
    setOnVideoError(true)
  }

  const onVideoReload = () => {
    setOnVideoError(false)
  }

  useFocusEffect(
    useCallback(() => {
      store.AudioPlayerStore.setForcePause(true)

      scrollRef?.current?.scrollTo({ x: 0, y: 0, animated: true })
      if (!store.AppStateStore.showNpsShortVideo) {
        setShowVideo(true)
        setVideoCompleted(false)
      }
      longVideoRef?.current?.playAsync()
      shortVideoRef?.current?.playAsync()
      return () => {
        longVideoRef?.current?.stopAsync()
        shortVideoRef?.current?.stopAsync()
      }
    }, []),
  )

  const onVideoErrorComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={false}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )

  const onError = () => {
    setVideoLoadingFailed(true)
    animateTiming(imageOpacity, 1, { duration: 500 })
  }

  const onSocialMediaIconPress = useRef((item) => {
    Linking.openURL(item.redirectionUrl)
  }).current

  const renderSocialMediaIcons = () => {
    if (!homeScreenConfig?.socialMedia.length) return null
    return (
      <View style={styles.IconContainer}>
        {homeScreenConfig.socialMedia.map((item) => (
          <CustomTouchableOpacity key={item.key} onPress={() => onSocialMediaIconPress(item)} style={styles.SocialMediaIconContainer}>
            <CustomImage source={{ uri: item.imageUrl }} style={styles.SocialMediaIcon} />
          </CustomTouchableOpacity>
        ))}
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <ScrollView
        ref={scrollRef}
        style={styles.ScrollViewContainer}
        contentContainerStyle={styles.ContentContainerStyle}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.VideoContainer}>
          {videoLoadingFailed ? (
            <Animated.View style={[styles.VideoBackground, ImageOpacity]}>
              <CustomImageBackground style={styles.VideoImageErrorBackground} source={images['image_nps_video_error']} resizeMode={'contain'} />
            </Animated.View>
          ) : (
            <>
              {showVideo && !store.AppStateStore.showNpsShortVideo && (
                <>
                  <CustomImageBackground style={styles.VideoBackground} source={images['image_nps_default_video_banner']} resizeMode={'contain'}/>
                  <CustomVideo
                    ref={longVideoRef}
                    style={styles.VideoLong}
                    source={VIDEO}
                    isLooping={false}
                    useNativeControls={false}
                    shouldPlay={true}
                    onError={onError}
                    onEnd={onEndReached} // Android
                    onPlaybackStatusUpdate={(playbackStatus) => _onPlaybackStatusUpdate(playbackStatus)} // IOS
                  />
                </>
              )}
              <CustomVideo
                ref={shortVideoRef}
                style={styles.VideoShort}
                source={SHORT_VIDEO}
                isLooping={true}
                useNativeControls={false}
                onError={onError}
                shouldPlay={false}
              />
            </>
          )}
        </View>
        <View style={styles.ButtonsContainer}>
          <CustomTouchableOpacity style={styles.LeftCTAButtonContainer} activeOpacity={0.6} onPress={() => navigateTo('NpsSchedule')}>
            <CustomImage style={styles.LeftCTAButton} source={images['image_schedule_button']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.RightCTAButtonContainer} activeOpacity={0.6} onPress={() => navigateTo('NpsLeaderboard')}>
            <CustomImage style={styles.RightCTAButton} source={images['image_leaderboard_button']} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </View>
        <CustomTouchableOpacity style={styles.RegisterCTAButtonContainer} activeOpacity={0.6} onPress={navigateToTourney}>
          <CustomImage style={styles.MainCTAButton} source={images['image_register_button']} resizeMode={'contain'} />
        </CustomTouchableOpacity>

        <View style={[styles.YoutubeVideoContainer, styles.VideoMargin1]}>
          {onVideoError ? (
            <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View>
          ) : (
            <CustomYoutubeIframe videoId={homeScreenConfig?.videoId1} onErrorCustom={onErrorCustom} />
          )}
        </View>

        <View style={[styles.YoutubeVideoContainer, styles.VideoMargin2]}>
          {onVideoError ? (
            <View style={styles.VideoErrorMessage}>{onVideoErrorComponent()}</View>
          ) : (
            <CustomYoutubeIframe videoId={homeScreenConfig?.videoId2} onErrorCustom={onErrorCustom} />
          )}
        </View>

        <CustomImage style={styles.BannerStyle1} source={images['image_nps_banner_1']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle2} source={images['image_nps_banner_2']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle3} source={images['image_nps_banner_3']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle4} source={images['image_nps_banner_4']} resizeMode={'contain'} />

        <CustomImageBackground style={styles.BackShadow} source={images['image_back_shadow']} resizeMode={'contain'}>
          <CustomImage style={styles.PopularTournaments} source={images['image_popular_tournaments']} resizeMode={'contain'} />
        </CustomImageBackground>
        <CustomImage style={styles.BannerStyle5} source={images['image_tournament_1']} resizeMode={'contain'} />

        <View style={styles.TournamentsContainer}>
          <CustomImage style={styles.TournamentImage} source={images['image_tournament_2']} resizeMode={'contain'} />
          <CustomImage style={styles.TournamentImage} source={images['image_tournament_3']} resizeMode={'contain'} />
        </View>
        <View style={styles.TournamentsContainer}>
          <CustomImage style={styles.TournamentImage} source={images['image_tournament_4']} resizeMode={'contain'} />
          <CustomImage style={styles.TournamentImage} source={images['image_tournament_5']} resizeMode={'contain'} />
        </View>

        <CustomImage style={styles.BannerStyle6} source={images['image_nps_banner_5']} resizeMode={'contain'} />
        <CustomImage style={styles.BannerStyle7} source={images['image_nps_banner_6']} resizeMode={'contain'} />
        <CustomImageBackground style={styles.BannerStyle8} source={images['image_nps_banner_7']} resizeMode={'contain'}>
          {renderSocialMediaIcons()}
        </CustomImageBackground>

        <CustomTouchableOpacity activeOpacity={0.7} onPress={() => navigateTo('NpsTermsAndConditions')}>
          <View style={styles.TnCContainer}>
            <View style={styles.Flex}>
              <TnC width={20} height={20} />
              <CustomText style={styles.TnCTitle}>{translate('nps.TnCTitle')}</CustomText>
            </View>
            <View style={styles.Flex}>
              <CustomText style={styles.ReadMoreText}>{translate('nps.read')}</CustomText>
              <Icon name={'arrow-up'} color={colors.palette.yellowE31} size={15} style={styles.ArrowRight} />
            </View>
          </View>
        </CustomTouchableOpacity>
      </ScrollView>
    </View>
  )
})
