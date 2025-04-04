import React, { useCallback, useEffect, useRef, useState } from 'react'
import { styles } from './poker-tv-video-details.styles'
import {
  VideoComponent,
  CustomView,
  CustomText,
  CustomScrollView,
  CustomTouchableOpacity,
  ScreenHeader,
  PLAYER_STATES,
  CollapsibleText,
  Icon } from '@components'
import { PokerTvVideoDetailsProps, TagsRowProps } from './poker-tv-video-details.props'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap, REDIRECTION_TYPE, generateBranchObjectLink, RNShare, ExpoAudioPlayer } from '@utils'
import { PokerTvYoutubeIframe } from './components/poker-tv-youtube-iframe'
import {
  POKER_TV_TABS,
  POKER_VIDEO_DETAILS_FROM_TYPE,
  SNACKBAR_STATUS,
  shareTemplate,
  shareNpsTemplate
} from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/core'
import { Logger } from '@services'
import { palette } from '@theme'
import * as Loader from '../poker-tv-home/components/loader/loader'
import { PokerTvMoreVideos } from './components/poker-tv-more-videos'

const TagsRow = (props: TagsRowProps) => {
  const { tagsData = [], sectionTitleToUse, subSeriesIdToUse, title } = props
  const navigation = useNavigation()
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  if (!tagsData.length || !tagsData[0]?.name) {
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
      {tagsData.map((item, index) => {
        const onPress = (): void => {
          trackEventCleverTap(TRACK_EVENTS.HASHTAGS_CLICKED, store?.AuthStore, {
            series_name: sectionTitleToUse,
            sub_series_id: subSeriesIdToUse,
            screen_name: 'PokerTvVideoDetails',
            video_name: title,
            hash_tag: item?.name
          })

          item?.id && navigation.navigate('PokerTvSeriesGroup', {
            groupId: item?.id,
            from: selectedTab,
            groupType: 'tag',
            title: item?.name
          })
        }
        return (
          <CustomTouchableOpacity key={`${item?.id}-${index}`} style={styles.SingleTagContainer} onPress={onPress}>
            <CustomText style={styles.Tag}>{item?.name}</CustomText>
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
    selectedTabSection = '',
    isFromNps = false,
    groupType,
    groupId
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
    thumbnailUrl = ''
  } = video

  const isRedirectedFromSeries = from === POKER_VIDEO_DETAILS_FROM_TYPE.series // limit this screen functionality to just play video in case of isRedirectedFromOther.

  const start = videoDurationWatched
  const store = useStores()

  const [play, setPlay] = useState(true)
  const [showOverlay, setShowOverlay] = useState(true)
  const [upcomingData, setUpcomingData] = useState(null)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [unmountPlayer, setUnmountPlayer] = useState(false)
  const [loading, setLoading] = useState(true)

  const { appLanguage } = store.AppStateStore
  const {
    fetchSubSeriesData,
    videoListingData,
    selectedTab,
    postUserActivity,
    sectionCategoriesPokerTv,
    sectionCategoriesLearn,
    clearVideoListingData,
    setSelectedTab
  } = store.PokerTvStore

  // CONTINUE WATCHING CHANGES: in case we get section id in the video, we will use that for fetching upcoming data, this is the case for continue watching.
  const isContinueWactchingTagOrPlayer = (video.groupType === 'tag' || video.groupType === 'player') && sectionId === -99
  const subSeriesIdToUse = video.subSeriesId || subSeriesId
  const sectionIdToUse = video.seriesId || (isContinueWactchingTagOrPlayer ? 0 : sectionId)
  const groupIdToUse = video.groupId || groupId
  const groupTypeToUse = video.groupType || groupType

  // we dont get section title, on home -> banner video item , so fetching it from our locally saved section map.
  // This means when this screen is opened from a deeplink  section title will most probably be empty.
  const sectionCategories = selectedTab === POKER_TV_TABS.pokerTv.name ? sectionCategoriesPokerTv : sectionCategoriesLearn
  const sectionData = sectionCategories instanceof Map ? sectionCategories?.get(sectionIdToUse) : {}
  const sectionTitleToUse = sectionData?.title || sectionTitle

  const branchLinkRef = useRef(null)

  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'PokerTvVideoDetails',
    extra_params: JSON.stringify({
      fromDeepLink: true,
      sectionId: sectionIdToUse,
      subSeriesId: subSeriesIdToUse,
      groupId: groupIdToUse,
      groupType: groupTypeToUse,
      sectionTitle: sectionTitleToUse,
      selectedTabSection: selectedTab,
      from,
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
        thumbnailUrl
      }
    })
  }

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        shareTemplate.shareTitle,
        shareTemplate.shareTitle,
        referShareCustomMetadata,
        translate('inviteAndEarn.branchShareReferFeature'),
        translate('inviteAndEarn.branchShareReferGenericChannel'),
        translate('inviteAndEarn.branchShareReferCampaign'),
        translate('inviteAndEarn.branchShareReferDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onSharePress = async () => {
    const shareData = isFromNps ? shareNpsTemplate : shareTemplate
    await getBranchData()
    const shareOptions = {
      title: shareData.shareTitle,
      message: shareData.shareMessage.replace('__VIDEO_TITLE__', title).replace('__LINK__', branchLinkRef.current),
      failOnCancel: false
    }
    try {
      setIsShareModalOpen(true)
      const response = await RNShare.open(shareOptions)
      if (response?.success) {
        trackEventCleverTap(TRACK_EVENTS.VIDEO_SHARED, store.AuthStore, {
          series_name: sectionTitleToUse,
          subseries_id: subSeriesIdToUse,
          video_name: title
        })
      }
      setIsShareModalOpen(false)
    } catch (error) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'pokerTv.errorSharing'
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
    const currentVideoIndex = videos.findIndex((item) => String(item.id) === String(id))
    const upcomingVideos = currentVideoIndex !== -1 ? videos.slice(currentVideoIndex + 1) : videos
    const upcomingVideoData = {
      ...videoListingData,
      videos: upcomingVideos
    }
    setUpcomingData(upcomingVideoData)
  }

  const getVideoListingData = async () => {
    setLoading( true)
    const videoListingData = await fetchSubSeriesData(
      subSeriesIdToUse,
      'sub_series',
      store.AppStateStore.appLanguage,
      selectedTab,
      undefined,
      undefined,
      groupTypeToUse,
      groupIdToUse,
      id
    )

    setLoading( false)

    const videoInVideoData = videoListingData.videos?.find((video) => video.id === id)
    if (percentageCompleted && videoDuration) {
      videoInVideoData.percentageCompleted = percentageCompleted
      videoInVideoData.videoDurationWatched = videoDurationWatched
    }
    videoInVideoData && ( videoInVideoData.tags = tags)

    if (videoInVideoData) {
      if (fromDeepLink || store?.isLobbyConnected) {
        const params = {
          video: videoInVideoData,
          sectionId: sectionIdToUse,
          sectionTitle: sectionTitleToUse,
          groupId: groupIdToUse,
          groupType: groupTypeToUse,
          subSeriesId: subSeriesIdToUse,
          isFromNps: isFromNps,
          tags: tags
        }
        navigation.navigate('PokerTvVideoDetails', params)
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorNetworkPlayingVideoRedirect'
        })
      }
    } else {
      // As there is no language change option no need for this error flow now
      // store.ToasterStore.showSnackbar({
      //   status: SNACKBAR_STATUS.ERROR,
      //   error: 'pokerTv.errorLanguageSwitch'
      // })
    }
  }
  const stopAppLaunchSound = async () => {
    await ExpoAudioPlayer.stop()
    await ExpoAudioPlayer.stopAllLocalSounds()
  }

  useFocusEffect(React.useCallback(() => {
    isRedirectedFromSeries && getVideoListingData()
  }, [subSeriesIdToUse, appLanguage]))

  useEffect(() => {
    isRedirectedFromSeries && updateUpcomingData()
  }, [id, videoListingData])

  useEffect(() => {
    store.AudioPlayerStore.setPlayHomeLaunchSound(false)
    stopAppLaunchSound()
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

    if (!unmountPlayer) {
      if (!store.isLobbyConnected || store.isAppMinimized || isShareModalOpen) {
        setPlay(false)
      } else {
        setPlay(true)
      }
    }
  }, [unmountPlayer, store.isLobbyConnected, store.isAppMinimized, isShareModalOpen])

  const onErrorCustom = () => {
    setUnmountPlayer(true)
    setPlay(false)
    store.isLobbyConnected && Logger.log(`Error in playing video with id ${youtubeId}`, 'pokerTvYoutubePlayer')
    store.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.ERROR,
      error: 'pokerTv.errorPlayingVideo'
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
                ? (
                  <></>
                )
                : (
                  <PokerTvYoutubeIframe
                    title={title}
                    ref={playerRef}
                    play={play}
                    videoId={youtubeId}
                    height={'100%'}
                    width={'100%'}
                    onErrorCustom={onErrorCustom}
                    videoProgress={start}
                    onChangeStateCustom={onChangeStateCustom}
                    initialPlayerParams={{ start, loop: false }}
                    trackEventsAndUserActivity={true}
                    eventData={{
                      sectionTitle: sectionTitleToUse,
                      videoUrl: url,
                      subseriesName: videoListingData.title
                    }}
                    videoStaticData={{
                      finishedVideo: false,
                      section: selectedTabSection || selectedTab,
                      seriesId: sectionIdToUse,
                      subSeriesId: subSeriesIdToUse,
                      groupId: groupIdToUse,
                      groupType: groupTypeToUse,
                      videoDurationWatched: 0,
                      videoId: id,
                      subseriesName: '',
                      seriesName: '',
                      videoName: '',
                      videoUrl: ''
                    }}
                  />
                )
            }
            type="videos-playing"
            overlay={{
              title: '',
              showPlayIcon: false,
              showLoadingIndicator: true,
              thumbnail: { uri: thumbnailUrl },
              duration: '',
              overlayPressOpacity: 1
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
            <TagsRow tagsData={tags} sectionTitleToUse={sectionTitleToUse} subSeriesIdToUse = {subSeriesIdToUse} title = {title}/>
          </CustomView>
          {/* share and translate */}
          <CustomView style={styles.ShareAndTranslateContainer}>
            <CustomTouchableOpacity style={styles.ShareContainer} onPress={onSharePress}>
              {/* share image */}
              <Icon size={16} name='line-share' color={palette.white}/>
            </CustomTouchableOpacity>
          </CustomView>
          {/* upcoming section */}
          <CustomView style={styles.Line} />
          {isRedirectedFromSeries
            ? loading
              ? <Loader.ListLoaderHorizontal/>
              : (
                <PokerTvMoreVideos
                  title='More Videos'
                  onPressItem={(item) => {
                    navigation.navigate('PokerTvVideoDetails', {
                      sectionId: sectionIdToUse,
                      subSeriesId: subSeriesIdToUse,
                      video: item,
                      sectionTitle: item?.name || '',
                      from: POKER_VIDEO_DETAILS_FROM_TYPE.series,
                      groupType,
                      groupId
                    })
                  }}
                  videos={upcomingData?.videos || []}
                />
              )
            : (
              <></>
            )}
        </CustomView>
      </CustomScrollView>
    </CustomView>
  )
})
