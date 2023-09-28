import { FunctionComponent, useCallback, useMemo, useRef, useState } from 'react'
import { Linking, ScrollView, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import React, { observer } from 'mobx-react-lite'

import {
  AnimationType,
  CustomHorizontalList,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomText,
  CustomYoutubeIframe,
  GenericErrorLottie,
  Icon,
  ScreenHeader, TinyCarouselReanimated,
} from '@components'
import { deeplinkNavigate, Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import TnC from './assets/TnC.svg'

import { styles } from './nps-home-screen.styles'

interface NpsHomeScreenProps {
  route?: any
}

// const VIDEO = require('./assets/nps.mp4')
// const SHORT_VIDEO = require('./assets/nps-short.mp4')

export const NpsHomeScreen: FunctionComponent<NpsHomeScreenProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const [youtubePlaceholderVisible, setYoutubePlaceholderVisible] = useState(false)
  const [videoPlaceholderVisible, setVideoPlaceholderVisible] = useState(false)

  const scrollRef = useRef(null)
  const longVideoContainerRef = useRef(null)
  const longVideoRef = useRef(null)
  const shortVideoRef = useRef(null)

  const { homeScreenConfig } = store.AppStaticConfigStore.specialSeriesConfig

  const { npsNativeScreen } = store.AppConfigStore

  const onBackButtonPress = useRef(() => {
    navigation.goBack()
  }).current

  const navigateTo = useRef((screenName) => {
    if (['NpsSchedule', 'NpsLeaderboard'].includes(screenName)) {
      const event = screenName === 'NpsSchedule' ? TRACK_EVENTS.NPS_SCHEDULE_BUTTON_CLICK : TRACK_EVENTS.NPS_LEADERBOARD_CLICK
      trackEventCleverTap(event, store.AuthStore)
    }

    navigation.navigate(screenName)
  }).current

  const navigateToTourney = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.NPS_REG_NOW_CLICK, store.AuthStore)
    navigation.navigate('HomeTourney', { tab: 'TAB4' })
  }).current

  // const onEndReached = () => {
  //   shortVideoRef.current?.playAsync()
  //   longVideoContainerRef.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
  // }
  // const onPlaybackStatusUpdate = (playbackStatus) => {
  //   if (playbackStatus?.didJustFinish) {
  //     onEndReached()
  //   }
  // }

  const onYoutubeVideoError = useRef(() => setYoutubePlaceholderVisible(true)).current

  const onYoutubeVideoReload = useRef(() => setYoutubePlaceholderVisible(false)).current

  useFocusEffect(
    useCallback(() => {
      store.AudioPlayerStore.setPlaying(false)
      scrollRef.current?.scrollTo({ x: 0, y: 0, animated: true })

      if (store.AppStateStore.showNpsShortVideo) {
        longVideoRef.current?.stopAsync()
        shortVideoRef.current?.playAsync()
        longVideoContainerRef.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      } else {
        longVideoContainerRef.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        longVideoRef.current?.playAsync()
        shortVideoRef.current?.stopAsync()
      }

      return () => {
        scrollRef.current?.scrollTo({ x: 0, y: 0, animated: false })
        longVideoRef.current?.stopAsync()
        shortVideoRef.current?.stopAsync()

        store.AppStateStore.setShowNpsShortVideo(false)
        store.AudioPlayerStore.setForcePause(false)
        setVideoPlaceholderVisible(false)
        setYoutubePlaceholderVisible(false)
      }
    }, []),
  )

  const VideoErrorComponent = useRef(() => (
    <View style={styles.VideoErrorMessage}>
      <GenericErrorLottie
        detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
        lottieSource={images['image_no_results']}
        isLottie={false}
        isImage={false}
        actionText={'Reload'}
        onPress={onYoutubeVideoReload}
      />
    </View>
  )).current

  // const onError = () => {
  //   setVideoPlaceholderVisible(true)
  // }

  const onSocialMediaIconPress = useRef((item) => {
    Linking.openURL(item.redirectionUrl)
  }).current

  const onItemPress = (data) => {
    deeplinkNavigate(navigation, data, store)
  }

  // const ShortVideo = useMemo(() => {
  //   return (
  //     <CustomVideo
  //       ref={shortVideoRef}
  //       style={styles.VideoShort}
  //       source={SHORT_VIDEO}
  //       isLooping={true}
  //       useNativeControls={false}
  //       onError={onError}
  //       shouldPlay={true}
  //     />
  //   )
  // }, [])

  const MainVideosSection = useMemo(() => {
    return (
      <View key={`MainVideosSection`}>
        <View style={styles.VideoContainer}>
          {videoPlaceholderVisible ? (
            <CustomImageBackground style={styles.VideoImageErrorBackground} source={images['image_nps_video_error']} resizeMode={'contain'} />
          ) : (
            <>
              {/* {ShortVideo} */}
              {!store.AppStateStore.showNpsShortVideo && (
                <View style={styles.VideoLong} ref={longVideoContainerRef}>
                  {/* <CustomVideo
                    ref={longVideoRef}
                    style={styles.VideoLong}
                    source={VIDEO}
                    isLooping={false}
                    useNativeControls={false}
                    shouldPlay={true}
                    onError={onError}
                    onEnd={onEndReached} // Android
                    onPlaybackStatusUpdate={onPlaybackStatusUpdate} // IOS
                  /> */}
                </View>
              )}
            </>
          )}
        </View>
        <View style={styles.ButtonsContainer}>
          <CustomPressable style={styles.LeftCTAButtonContainer} onPress={() => navigateTo('NpsSchedule')}>
            <CustomImage style={styles.LeftCTAButton} source={images['image_schedule_button']} resizeMode={'contain'} />
          </CustomPressable>
          <CustomPressable style={styles.RightCTAButtonContainer} onPress={() => navigateTo('NpsLeaderboard')}>
            <CustomImage style={styles.RightCTAButton} source={images['image_leaderboard_button']} resizeMode={'contain'} />
          </CustomPressable>
        </View>
        <CustomPressable style={styles.RegisterCTAButtonContainer} onPress={navigateToTourney}>
          <CustomImage style={styles.MainCTAButton} source={images['image_register_button']} resizeMode={'contain'} />
        </CustomPressable>
      </View>
    )
  }, [store.AppStateStore.showNpsShortVideo, videoPlaceholderVisible])

  const SocialMediaIcons = ({ section }) => {
    if (!homeScreenConfig?.socialMedia?.length) return null
    return (
      <CustomImageBackground style={styles.StaticBannerStyle} source={{ uri: section.backgroundImageUri }} resizeMode={'contain'}>
        {homeScreenConfig.socialMedia.map((item) => (
          <CustomPressable key={item.key} onPress={() => onSocialMediaIconPress(item)} style={styles.SocialMediaIconContainer}>
            <CustomImage source={{ uri: item.imageUrl }} style={styles.SocialMediaIcon} />
          </CustomPressable>
        ))}
      </CustomImageBackground>
    )
  }

  const renderHorizontalListItem = ({ item }) => {
    return (
      <CustomPressable
        useRn={true}
        animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
        onPress={() => onItemPress(item)}
        style={styles.HorizontalListItemContainer}
      >
        <CustomImage style={styles.HorizontalListImage} resizeMode={'cover'} source={{ uri: item.imageUri }} />
      </CustomPressable>
    )
  }

  const YouTubeVideoItem = ({ item }) => {
    return (
      <View key={item.videoId} style={styles.YoutubeVideoContainer}>
        {youtubePlaceholderVisible ? (
          <VideoErrorComponent />
        ) : (
          <CustomYoutubeIframe videoId={item.videoId} onErrorCustom={onYoutubeVideoError} />
        )}
      </View>
    )
  }
  const YouTubeVideos = ({ section }) => {
    if (section.isHorizontal) {
      return (
        <CustomHorizontalList
          containerStyle={styles.SectionBannerContainer}
          keyExtractor={(item, index) => `${String(item.videoId)}-${String(index)}`}
          data={section.items}
          renderItem={YouTubeVideoItem}
          contentContainerStyle={styles.SectionBannersScrollableView}
          showIndicator={section.items?.length > 1}
          scrollEnabled={section.items?.length > 1}
        />
      )
    } else {
      return section.items.map((item) => <YouTubeVideoItem item={item} key={item.videoId} />)
    }
  }

  const StaticBanners = ({ section }) => {
    return section.items.map((item, index) => (
      <CustomPressable
        disabled={!item.redirectionType}
        key={`StaticBanners-${index}-${item.imageUri}`}
        onPress={() => deeplinkNavigate(navigation, item, store)}>
        <CustomImage
          style={styles.StaticBannerStyle}
          source={{ uri: item.imageUri }}
          resizeMode={'contain'}
        />
      </CustomPressable>
    ))
  }

  const TourneyBanners = () => {
    if (npsNativeScreen?.length) {
      return (
        <View style={styles.TourneyBannersContainer}>
          <View style={styles.TourneyPopularBackgroundContainer}>
            <CustomImage source={images.image_back_shadow} style={styles.TourneyPopularBackground} resizeMode={'contain'}/>
            <CustomImage source={images.image_popular_tournaments} style={styles.TourneyPopular} resizeMode={'contain'}/>
          </View>
          {npsNativeScreen?.map((item, index) => (
            <CustomPressable
              key={`TourneyBanners-${index}-${item.imageUri}`}
              onPress={() => deeplinkNavigate(navigation, item, store)}
            >
              <CustomImage
                style={index ? styles.TourneyBanner : styles.TourneyMainBanner}
                source={{ uri: item.imageUri }}
                resizeMode={'contain'}
              />
            </CustomPressable>
          ))}
        </View>
      )
    } else {
      return null
    }
  }

  const TermsAndConditions = () => {
    return (
      <CustomPressable onPress={() => navigateTo('NpsTermsAndConditions')}>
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
      </CustomPressable>
    )
  }

  const renderSections = useCallback((section, index) => {
    if (section.enabled) {
      switch (section.type) {
        case 'CAROUSAL':
          return <TinyCarouselReanimated key={`${section.type}-${index}`} items={section.items} />

        case 'MAIN_VIDEO':
          return MainVideosSection

        case 'HORIZONTAL_LIST':
          return (
              <CustomHorizontalList
                containerStyle={styles.SectionBannerContainer}
                keyExtractor={(item, index) => `${String(section.key)}-${String(index)}`}
                data={section.items}
                renderItem={renderHorizontalListItem}
                contentContainerStyle={styles.SectionBannersScrollableView}
                showIndicator={section.items?.length > 1}
                scrollEnabled={section.items?.length > 1}
              />
          )

        case 'YOUTUBE_VIDEOS':
          return <YouTubeVideos key={`${section.type}-${index}`} section={section} />

        case 'STATIC_BANNERS':
          return <StaticBanners key={`${section.type}-${index}`} section={section} />

        case 'SOCIAL_MEDIA':
          return <SocialMediaIcons key={`${section.type}-${index}`} section={section} />

        case 'TOURNEY_BANNERS':
          return <TourneyBanners key={`${section.type}-${index}`} />

        case 'TNC':
          return <TermsAndConditions key={`${section.type}-${index}`} />
      }
    }
    return null
  }, [homeScreenConfig])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <View style={styles.Container}>
        <ScrollView
          ref={scrollRef}
          style={styles.ScrollViewContainer}
          contentContainerStyle={styles.ContentContainerStyle}
          showsVerticalScrollIndicator={false}
        >
          {homeScreenConfig.mainScreenSections?.map(renderSections)}
        </ScrollView>
      </View>
    </View>
  )
})
