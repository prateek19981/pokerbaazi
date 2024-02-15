import React, { useCallback, useEffect, useRef, useState } from 'react'
import { styles } from './poker-tv-video-details.styles'
import {
  VideoComponent,
  CustomView,
  CustomText,
  CustomScrollView,
  CustomImage,
  CustomTouchableOpacity,
  ScreenHeader,
  PLAYER_STATES, CollapsibleText,
} from '@components'
import { PokerTvVideoDetailsProps, TagsRowProps } from './poker-tv-video-details.props'
import { translate } from '@translate'
import {
  TRACK_EVENTS,
  images,
  trackEventCleverTap,
  REDIRECTION_TYPE,
  generateBranchObjectLink,
  RNShare
} from '@utils'
import { GenericList } from '../poker-tv-home/components/poker-tv-series/poker-tv-series'
import { PokerTvYoutubeIframe } from './components/poker-tv-youtube-iframe'
import { POKER_TV_TABS, POKER_VIDEO_DETAILS_FROM_TYPE, SNACKBAR_STATUS, TITLE_TYPE } from '@constants'
import { useStores } from '@models'
import { AppLanguage } from '../../models/app-state'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/core'
import { ErrorHandler } from '@services'

const TagsRow = (props: TagsRowProps) => {
  const { tagsData = [], onTagPress } = props
  if (!tagsData.length) {
    return <></>
  }
  return (
    <CustomScrollView
      style={styles.TagsScrollContainer}
      contentContainerStyle={styles.TagsContentContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {tagsData.map((item) => {
        const onPress = () => {
          onTagPress(item)
        }
        return (
          <CustomTouchableOpacity activeOpacity={0} disabled key={item} style={styles.SingleTagContainer} onPress={onPress}>
            <CustomText style={styles.Tag}>{'#' + item}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
}

export const PokerTvVideoDetails = observer((props: PokerTvVideoDetailsProps) => {
  const playerRef = useRef(null)
  const navigation = useNavigation()

  const {
    fromDeepLink = false,
    sectionId = 0,
    subSeriesId = 0,
    video,
    sectionTitle = '',
    from = POKER_VIDEO_DETAILS_FROM_TYPE.series,
    selectedTabSection = ''
  } = props?.route?.params || {}

  const {
    id = 0,
    availableLang = '',
    tags = [],
    title = '',
    url = '',
    description = '',
    youtubeId = '',
    percentageCompleted = 0,
    videoDuration = '',
    videoDurationWatched = 0,
    thumbnailUrl = '',
  } = video

  const isRedirectedFromSeries = from === POKER_VIDEO_DETAILS_FROM_TYPE.series // limit this screen functionality to just play video in case of isRedirectedFromOther.

  const start = videoDurationWatched
  const store = useStores()

  const [play, setPlay] = useState(true)
  const [showOverlay, setShowOverlay] = useState(true)
  const [upcomingData, setUpcomingData] = useState(null)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [unmountPlayer, setUnmountPlayer] = useState(false)
  const { appLanguage } = store.AppStateStore
  const {
    fetchSubSeriesData, videoListingData, selectedTab, postUserActivity,
    sectionCategoriesPokerTv, sectionCategoriesLearn, clearVideoListingData,
    setSelectedTab
  } = store.PokerTvStore

  // CONTINUE WATCHING CHANGES: in case we get section id in the video, we will use that for fetching upcoming data, this is the case for continue watching.
  const subSeriesIdToUse = video.subSeriesId || subSeriesId
  const sectionIdToUse = video.seriesId || sectionId

  // we dont get section title, on home -> banner video item , so fetching it from our locally saved section map.
  // This means when this screen is opened from a deeplink  section title will most probably be empty.
  const sectionCategories = selectedTab === POKER_TV_TABS.pokerTv.name ? sectionCategoriesPokerTv : sectionCategoriesLearn
  const sectionData = sectionCategories instanceof Map ? sectionCategories?.get(sectionIdToUse) : {}
  const sectionTitleToUse = sectionData?.title || sectionTitle

  const onTranslatePress = async () => {
    trackEventCleverTap(TRACK_EVENTS.LANG_CHANGED_POKER_TV, store.AuthStore, {
      lang: appLanguage,
      series_name: sectionTitleToUse,
      screen_name: title,
    })
    store.AppStateStore.toggleAppLanguage()
    await store.PokerTvStore.fetchPokerTvHomeData('', appLanguage === AppLanguage.ENGLISH ? AppLanguage.HINDI : AppLanguage.ENGLISH)
  }

  const branchLinkRef = useRef(null)

  const shareMessage: string = `Watched "__VIDEO_TITLE__" on PokerTV? \nWatch Now: __LINK__`
  const shareTitle = translate(`pokerTv.pokerTvMain`)
  const referShareCustomMetadata = {
    'redirection_type': REDIRECTION_TYPE.SCREEN,
    'redirection_url': 'PokerTvVideoDetails',
    'extra_params': JSON.stringify({
      fromDeepLink: true,
      sectionId: sectionIdToUse,
      subSeriesId: subSeriesIdToUse,
      sectionTitle: sectionTitleToUse,
      selectedTabSection: selectedTab,
      from: from,
      video: {
        id,
        availableLang,
        tags,
        title,
        url,
        description,
        youtubeId,
        percentageCompleted,
        videoDuration,
        thumbnailUrl,
      }
    })
  }

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        shareTitle,
        shareTitle,
        referShareCustomMetadata,
        translate(`inviteAndEarn.branchShareReferFeature`),
        translate(`inviteAndEarn.branchShareReferGenericChannel`),
        translate(`inviteAndEarn.branchShareReferCampaign`),
        translate(`inviteAndEarn.branchShareReferDesktopUrl`),
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onSharePress = async () => {
    await getBranchData()
    const shareOptions = {
      title: shareTitle,
      message: shareMessage.replace('__VIDEO_TITLE__', title).replace('__LINK__', branchLinkRef.current),
      failOnCancel: false
    }
    try {
      setIsShareModalOpen(true)
      await RNShare.open(shareOptions)
      setIsShareModalOpen(false)
      trackEventCleverTap(TRACK_EVENTS.VIDEO_SHARED, store.AuthStore, {
        series_name: sectionTitleToUse,
        subseries_id: subSeriesIdToUse,
        video_name: title,
      })
    } catch (error) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: `pokerTv.errorSharing`
      })
      setIsShareModalOpen(false)
    }
  }

  const resetPlay = () => {
    setTimeout(() => {
      playerRef.current?.seekTo(1, true)
      setPlay(false)
    }, 100)
  }
  const onVideoUnstarted = () => {
    !showOverlay && setShowOverlay(true)
  }
  const onVideoBuffer = () => {
    setPlay(true)
  }
  const onVideoPlay = () => {
    setPlay(true)
    showOverlay && setShowOverlay(false)
  }
  const onVideoPause = () => {
    setPlay(false)
  }
  const onVideoEnd = () => {
    setPlay(false)
    resetPlay()
  }
  const onChangeStateCustom = useCallback((state: PLAYER_STATES) => {
    switch (state) {
      case PLAYER_STATES.ENDED:
        onVideoEnd()
        break
      case PLAYER_STATES.UNSTARTED:
        onVideoUnstarted()
        break
      case PLAYER_STATES.PAUSED:
        onVideoPause()
        break
      case PLAYER_STATES.BUFFERING:
        onVideoBuffer()
        break
      case PLAYER_STATES.PLAYING:
        onVideoPlay()
        break
      default:
        break
    }
  }, [])

  const updateUpcomingData = () => {
    const videos = videoListingData?.videos || []
    const currentVideoIndex = videos.findIndex(item => String(item.id) === String(id))
    const upcomingVideos = currentVideoIndex !== -1 ? videos.slice(currentVideoIndex + 1) : videos
    const upcomingVideoData = {
      ...videoListingData,
      videos: upcomingVideos
    }
    setUpcomingData(upcomingVideoData)
  }

  const getVideoListingData = async () => {
    const videoListingData = await fetchSubSeriesData(subSeriesIdToUse, 'sub_series', store.AppStateStore.appLanguage, selectedTab)
    const videoInVideoData = videoListingData.videos.find(video => video.id === id)
    if (percentageCompleted && videoDuration) {
      videoInVideoData.percentageCompleted = percentageCompleted
      videoInVideoData.videoDurationWatched = videoDurationWatched
    }

    if (videoInVideoData) {
      if (fromDeepLink || store?.isLobbyConnected) {
        const params = {
          video: videoInVideoData,
          sectionId: sectionIdToUse,
          sectionTitle: sectionTitleToUse,
          subSeriesId: subSeriesIdToUse
        }
        navigation.navigate('PokerTvVideoDetails', params)
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: `pokerTv.errorNetworkPlayingVideoRedirect`
        })
      }
    } else {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: `pokerTv.errorLanguageSwitch`
      })
    }
  }

  useFocusEffect(useCallback(() => {
    isRedirectedFromSeries && getVideoListingData()
  }, [subSeriesIdToUse, appLanguage]))

  useEffect(() => {
    isRedirectedFromSeries && updateUpcomingData()
  }, [id, videoListingData])

  useEffect(() => {
    return () => {
      isRedirectedFromSeries && postUserActivity(id)
    }
  }, [])

  // this effect is needed to setSelected tabs for deeplink case. or mixed data will get populated in continue watching section.
  useEffect(() => {

    if (selectedTabSection === POKER_TV_TABS.pokerTv.name && selectedTab !== POKER_TV_TABS.pokerTv.name) {
      setSelectedTab(POKER_TV_TABS.pokerTv.name)
    }

    if (selectedTabSection === POKER_TV_TABS.learn.name && selectedTab !== POKER_TV_TABS.learn.name) {
      setSelectedTab(POKER_TV_TABS.learn.name)
    }

  }, [selectedTabSection])

  // this effect will run twice in case video had error on initial playback
  useEffect(() => {
    if (store.isLobbyConnected) {
      setUnmountPlayer(false)
    }

    if (unmountPlayer === false) {
      if (!store.isLobbyConnected || store.isAppMinimized || isShareModalOpen) {
        setPlay(false)
      } else {
        setPlay(true)
      }
    }
  }, [unmountPlayer, store.isLobbyConnected, store.isAppMinimized, isShareModalOpen])

  const onVideoProgress = useCallback(async ({
    currentVideoProgress,
    eventElapsedSec,
    videoDurationPercentage,
  }) => {
    // console.log(currentVideoProgress, eventElapsedSec, videoDurationPercentage)
  }, [])

  const onErrorCustom = () => {
    setUnmountPlayer(true)
    setPlay(false)
    store.isLobbyConnected && ErrorHandler.log(`Error in playing video with id ${youtubeId}`, 'pokerTvYoutubePlayer')
    store.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.ERROR,
      error: `pokerTv.errorPlayingVideo`
    })
  }

  const onBackButtonPressed = () => {
    clearVideoListingData()
    navigation.goBack()
  }

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader onBackButtonPress={onBackButtonPressed} isModal={false} containerStyle={styles.HeaderContainerStyle} />
      <CustomScrollView
        style={styles.ScrollContainer}
        contentContainerStyle={styles.ScrollContentContainer}
        showsHorizontalScrollIndicator={false}
        bounces={false}
        >

        {/* video player */}
        <CustomView style={styles.VideoPlayerContainer}>
          <VideoComponent
            showOverlay={showOverlay}
            PlayerComponent={
              unmountPlayer
                ? <></>
                : <PokerTvYoutubeIframe
                  title={title}
                  ref={playerRef}
                  play={play}
                  videoId={youtubeId}
                  height={'100%'}
                  width={'100%'}
                  onErrorCustom={onErrorCustom}
                  onVideoProgress={onVideoProgress}
                  videoProgress={start}
                  onChangeStateCustom={onChangeStateCustom}
                  initialPlayerParams={{ start, loop: false }}
                  trackEventsAndUserActivity={isRedirectedFromSeries}
                  eventData={{
                    sectionTitle: sectionTitleToUse,
                    videoUrl: url,
                    subseriesName: videoListingData.title,
                  }}
                videoStaticData = {{
                  finishedVideo: false,
                  section: selectedTabSection || selectedTab,
                  seriesId: sectionIdToUse,
                  subSeriesId: subSeriesIdToUse,
                  videoDurationWatched: 0,
                  videoId: id
                }}
              />
            }
            type="videos-playing"
            overlay={{
              title: '',
              showPlayIcon: false,
              showLoadingIndicator: true,
              thumbnail: { uri: thumbnailUrl },
              duration: '',
              overlayPressOpacity: 1,
            }}
          />
          <CustomTouchableOpacity style={styles.TapBlocker} />
        </CustomView>
        <CustomView style={styles.VideoDetails}>
          {/* title and description */}
          <CustomView style={styles.VideoDescription}>
            <CustomText style={styles.TitleStyle}>{title}</CustomText>
            <CollapsibleText
              numberOfLines={3}
              expandButtonText={translate('pokerTv.readMore')}
              collapseButtonText={translate('pokerTv.readLess')}
              textStyle={styles.DescriptionStyle}
              text={description}
              collapseButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
              expandButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
            />
          </CustomView>
          {/* tags */}
          <CustomView>
            <TagsRow tagsData={tags} />
          </CustomView>
          {/* share and translate */}
          <CustomView style={styles.ShareAndTranslateContainer}>
            <CustomTouchableOpacity style={styles.ShareContainer} onPress={onSharePress}>
              {/* share image */}
              <CustomImage source={images['share_icon']} style={styles.ShareIcon} />
            </CustomTouchableOpacity>
            {
            (availableLang === 'both' && isRedirectedFromSeries)
              ? <CustomTouchableOpacity style={styles.TranslateContainer} onPress={onTranslatePress}>
                  {/* share translate Image */}
                  <CustomText style={styles.TranslateText}>{translate(appLanguage === AppLanguage.ENGLISH ? 'pokerTv.translateToHindi' : 'pokerTv.translateToEnglish')}</CustomText>
                  <CustomImage source={images[appLanguage === AppLanguage.ENGLISH ? 'image_translate_english' : 'image_translate_hindi']} height={20} width={20} />
                </CustomTouchableOpacity>
              : <></>
            }
          </CustomView>
          {/* upcoming section */}
          <CustomView style={styles.Line} />
          {
            isRedirectedFromSeries
              ? <GenericList
                  titleType={TITLE_TYPE.mainTitle}
                  title={'Upcoming'}
                  item={{
                    shorts: [],
                    videos: upcomingData?.videos || [],
                    id: upcomingData?.id || 0,
                    title: upcomingData?.title || '',
                    description: upcomingData?.description || '',
                  }}
                  listType={'videos'}
                  sectionId={sectionIdToUse}
                  sectionTitle={sectionTitleToUse}
                  tab={''}
                />
              : <></>
          }
        </CustomView>
      </CustomScrollView>
    </CustomView>
  )
})
