import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation, StackActions } from '@react-navigation/core'
import { styles } from './poker-tv-video-details.styles'
import {
  CustomView,
  CustomText,
  CustomScrollView,
  CustomTouchableOpacity,
  ScreenHeader,
  PLAYER_STATES,
  CollapsibleText,
  Icon,
  VideoComponent,
  PokerTvNetworkError,
  CustomLottieView,
  AppFeedbackModal
} from '@components'

import { PokerTvMoreVideos, PokerTvVideoDetailPlayers, PokerTvYoutubeIframeRef, PokerTvYoutubeIframe, TagsRow } from './components'
import { PokerTvVideoDetailsProps, TPokerTvVideoGroupType, Video } from './poker-tv-video-details.props'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap, REDIRECTION_TYPE, generateBranchObjectLink, RNShare, ExpoAudioPlayer } from '@utils'
import { POKER_TV_TABS, SNACKBAR_STATUS, shareTemplate, shareNpsTemplate, POKER_TV_TAB_NAME } from '@constants'
import { useStores } from '@models'
import { LoaderVideoDetails, PokerTvError } from '../poker-tv-home/components'
import { convertNumberToCommasKLC, Logger, TVideoFeedbackList } from '@services'
import { palette } from '@theme'
import { AppLanguage } from './../../../app/models/app-state'
import { Lotties } from '@assets'
import { Portal } from '@gorhom/portal'

export const PokerTvVideoDetails: React.FC<PokerTvVideoDetailsProps> = observer((props) => {
  const {
    subSeriesId = 0,
    groupId,
    groupType,
    video: {
      id: videoId,
      subSeriesId: videoSubSeriesId,
      groupId: videoGroupId,
      groupType: videoGroupType
    },
    selectedTabSection = '',
    isFromNps = false,
    isBannerVideo = false
  } = props?.route?.params || {}

  const navigation = useNavigation()
  const store = useStores()
  const { selectedTab, postUserActivity, setSelectedTab, fetchVideoDetails, postPokerTvVideoLiked } = store.PokerTvStore

  const playerRef = useRef<PokerTvYoutubeIframeRef|null>(null)

  const [upcomingData, setUpcomingData] = useState(null)
  const [players, setPlayers] = useState([])
  const [video, setVideo] = useState<null|Video>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showLikeLottie, setShowLikeLottie] = useState(false)
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [likeCount, setLikeCount] = useState(0)

  const [showOverlay, setShowOverlay] = useState(true)
  const [unmountPlayer, setUnmountPlayer] = useState(true)
  const [play, setPlay] = useState(true)
  const [errorDetails, setErrorDetails] = useState(false)

  const subSeriesIdToUse: number = videoSubSeriesId || subSeriesId
  const groupIdToUse: number | undefined = videoGroupId || groupId
  const groupTypeToUse: TPokerTvVideoGroupType = (videoGroupType || groupType) as TPokerTvVideoGroupType
  const selectedTabToUse: string = selectedTabSection || selectedTab

  const { appLanguage } = store.AppStateStore
  const pokerTvVideoFeedbackConfig = store.AppStaticConfigStore?.pokerTvFeedbackConfig?.videoFeedback
  const minimumLikeCount = store.AppStaticConfigStore.pokerTvConfig?.minimumLikeCount || 100
  const videoFeedback = appLanguage === AppLanguage.ENGLISH ? pokerTvVideoFeedbackConfig?.english : pokerTvVideoFeedbackConfig?.hindi
  const firestoreData = store.AppStateStore?.pokerTvVideoFeedbackList || {}
  const videoData = firestoreData[videoId] || { visibilityCount: 0, lastSeenTimestamp: 0 }

  const start = Number(video?.videoDurationWatched)

  const branchLinkRef = useRef<string|null>(null)
  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'PokerTvVideoDetails',
    extra_params: JSON.stringify({
      video: { id: videoId }, // remove this object if possible.
      subSeriesId: subSeriesIdToUse,
      groupId: groupIdToUse,
      groupType: groupTypeToUse,
      selectedTabSection: selectedTabToUse,
      isBannerVideo
    })
  }

  const checkShowFeedbackCta = (): void => {
    const currentTime = Date.now()
    const visibilityGapInMs = videoFeedback?.visibilityGap * 60 * 60 * 1000

    const isGapCompleted = currentTime - videoData?.lastSeenTimestamp >= visibilityGapInMs
    const isBelowCount = videoData?.visibilityCount < videoFeedback?.count
    const showFeedbackCta = isGapCompleted && isBelowCount && selectedTabToUse === POKER_TV_TAB_NAME[POKER_TV_TABS.learn.name]
    setShowFeedback(showFeedbackCta)
  }

  const onLikePress = async (): Promise<void> => {
    const type = 'video'
    const hasLiked = !isLiked
    const id = videoId
    trackEventCleverTap(TRACK_EVENTS.LIKE_BUTTON_CLICKED, store?.AuthStore, {
      mapped_series_name: video?.mappedSeriesName?.join?.(',') || null,
      mapped_sub_series_name: video?.mappedSubSeriesName?.join?.(',') || null,
      video_name: video?.title,
      hashtag: (video?.tags || []).map(item => item?.name)?.join?.(',') || null,
      source: selectedTab,
      screen_group_type: null,
      screen_name: 'PokerTvVideoDetails'
    })
    const videoLikedResponse = await postPokerTvVideoLiked(id, type, hasLiked)
    if (videoLikedResponse) {
      setLikeCount(videoLikedResponse?.likeCount)
      !isLiked && setShowLikeLottie(true)
      setIsLiked(!isLiked)
    }
  }

  const onSubmitVideoFeedback = (review: string, rating: number): void => {
    const firestoreVideoFeedbackList = store.AppStateStore?.pokerTvVideoFeedbackList || {}
    const videoData = firestoreVideoFeedbackList[videoId] || { visibilityCount: 0, lastSeenTimestamp: 0 }
    const updatedVideoData = {
      visibilityCount: (videoData?.visibilityCount || 0) + 1,
      lastSeenTimestamp: Date.now()
    }

    const updatedFeedbackList: TVideoFeedbackList = {
      ...firestoreVideoFeedbackList,
      [String(videoId)]: updatedVideoData
    }

    const newData: { videoFeedbackList: TVideoFeedbackList } = {
      videoFeedbackList: updatedFeedbackList
    }

    store.AppStateStore.updateUserFireStoreData(newData)
    trackEventCleverTap(TRACK_EVENTS.LEARN_VIDEO_FEEDBACK, store?.AuthStore, {
      text: review,
      emoji: rating,
      header: videoFeedback?.title,
      subheader: videoFeedback?.description,
      video_name: video?.title,
      series: video?.mappedSeriesName?.join?.(',') || '',
      subseries: video?.mappedSubSeriesName?.join?.(',') || ''
    })
  }

  const onFeedbackPress = (): void => {
    setShowFeedbackModal(true)

    trackEventCleverTap(TRACK_EVENTS.POKER_TV_FEEDBACK_POPUP_VIEWED, store?.AuthStore, {
      mapped_series_name: video?.mappedSeriesName?.join?.(',') || null,
      mapped_sub_series_name: video?.mappedSubSeriesName?.join?.(',') || null,
      tabs: selectedTab,
      screen_name: 'PokerTvVideoDetails',
      video_name: video?.title || null
    })
  }

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const webUrl = video?.url
      let customControlParams: ObjectType | undefined
      if (webUrl) {
        customControlParams = {
          $fallback_url: webUrl,
          $desktop_url: webUrl ?? translate('inviteAndEarn.branchShareReferDesktopUrl')
        }
      }
      const branchLinkData = await generateBranchObjectLink(
        shareTemplate.shareTitle,
        shareTemplate.shareTitle,
        referShareCustomMetadata,
        translate('inviteAndEarn.branchShareReferFeature'),
        translate('inviteAndEarn.branchShareReferGenericChannel'),
        translate('inviteAndEarn.branchShareReferCampaign'),
        translate('inviteAndEarn.branchShareReferDesktopUrl'),
        '',
        customControlParams
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onErrorCustom = (error: string): void => {
    setUnmountPlayer(true)
    setPlay(false)
    store?.PokerTvStore?.hasInternet && Logger.log(`Error in playing videoId:${videoId} youtubeid:${video?.youtubeId}`, 'pokerTvYoutubePlayer', error)
    store.ToasterStore.showSnackbar({
      status: SNACKBAR_STATUS.ERROR,
      error: 'pokerTv.errorPlayingVideo'
    })
  }

  const onBackButtonPressed = (): void => {
    navigation.goBack()
  }

  const resetPlay = (): void => {
    setTimeout(() => {
      playerRef.current?.seekTo(1, true)
      setPlay(false)
    }, 100)
  }
  const onVideoUnstarted = useCallback((): void => {
    !showOverlay && setShowOverlay(true)
  }, [showOverlay])

  const onVideoBuffer = useRef((): void => setPlay(true)).current

  const onVideoPlay = useCallback((): void => {
    setPlay(true)
    showOverlay && setShowOverlay(false)
  }, [showOverlay])

  const onVideoPause = useRef((): void => setPlay(false)).current

  const onVideoEnd = useCallback((): void => {
    setPlay(false)
    resetPlay()
  }, [])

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
  }, [onVideoBuffer, onVideoEnd, onVideoPause, onVideoPlay, onVideoUnstarted])

  const onSharePress = async (): Promise<void> => {
    const shareData = isFromNps ? shareNpsTemplate : shareTemplate
    await getBranchData()
    const shareOptions = {
      title: shareData.shareTitle,
      message: shareData.shareMessage
        .replace('__VIDEO_TITLE__', video?.title || '')
        .replace('__LINK__', branchLinkRef?.current || ''),
      failOnCancel: false
    }
    try {
      setIsShareModalOpen(true)
      const response = await RNShare.open(shareOptions)
      if (response?.success) {
        trackEventCleverTap(TRACK_EVENTS.VIDEO_SHARED, store.AuthStore, {
          series_name: video?.mappedSeriesName?.join?.(',') || '',
          subseries_id: video?.mappedSubSeries || '',
          video_name: video?.title || ''
        })
      }
      setIsShareModalOpen(false)
    } catch (error) {
      Logger.log(`error sharing in poker tv video, ${videoId}`, error)
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'pokerTv.errorSharing'
      })
      setIsShareModalOpen(false)
    }
  }

  const onPressUpcomingVideo = (item: ObjectType): void => {
    const pushAction = StackActions.push('PokerTvVideoDetails', {
      video: { id: item?.id },
      subSeriesId: subSeriesIdToUse,
      groupType: groupTypeToUse,
      groupId: groupIdToUse
    })
    navigation.dispatch(pushAction)
  }

  const stopAppLaunchSound = (): void => {
    try {
      ExpoAudioPlayer.pauseAllSounds()
    } catch (e) {
      Logger.log('Error in stopping audio', JSON.stringify(e))
    }
  }

  const getVideoDetails = async (videoId: number, subSeriesIdToUse: number, groupIdToUse: number | undefined, groupTypeToUse: string | TPokerTvVideoGroupType | undefined, isBannerVideo: boolean): Promise<void> => {
    setUnmountPlayer(true)
    setShowOverlay(true)
    setIsLoading(true)
    setErrorDetails(false)

    const response = await fetchVideoDetails({
      videoId,
      subSeriesId: subSeriesIdToUse,
      groupId: groupIdToUse,
      groupType: groupTypeToUse,
      section: selectedTabToUse,
      lang: store.AppStateStore.appLanguage,
      isBannerVideo
    })
    if (!response?.video?.id) {
      // should show error.
      setErrorDetails(true)
      setIsLoading(false)
      return
    }
    // updating data if data and no error.
    setErrorDetails(false)
    setVideo(response?.video)
    setUnmountPlayer(false)
    setUpcomingData(response?.upcomingVideos || [])
    setPlayers(response?.players || [])
    setIsLiked(response?.video?.hasLiked)
    setLikeCount(response.video?.likeCount)

    setIsLoading(false)

  }

  const onReload = (): void => {
    getVideoDetails(videoId, subSeriesIdToUse, groupIdToUse, groupTypeToUse, isBannerVideo)
  }
  useEffect(() => {
    checkShowFeedbackCta()
  }, [videoId, subSeriesIdToUse, groupIdToUse, groupTypeToUse, videoData])

  useEffect(() => {
    onReload()
  }, [videoId, subSeriesIdToUse, groupIdToUse, groupTypeToUse, isBannerVideo])

  useEffect(() => {
    stopAppLaunchSound()
  }, [])

  useEffect(() => (): void => {
    !isBannerVideo && video?.id && postUserActivity(video?.id)
  }, [ isBannerVideo, video?.id ])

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
    if (store?.PokerTvStore?.hasInternet) {
      setUnmountPlayer(false)
    }

    if (!unmountPlayer) {
      if (!store?.PokerTvStore?.hasInternet || store.isAppMinimized || isShareModalOpen) {
        setPlay(false)
      } else {
        setPlay(true)
      }
    }
  }, [unmountPlayer, store?.PokerTvStore?.hasInternet, store.isAppMinimized, isShareModalOpen])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader onBackButtonPress={onBackButtonPressed} isModal={false} containerStyle={
        errorDetails ?
          styles.HeaderContainerErrorStyle :
          styles.HeaderContainerStyle} />
      {
        isLoading
          ? <LoaderVideoDetails/>
          : errorDetails
            ? store?.PokerTvStore?.hasInternet
              ? <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={onReload} />
              : <PokerTvNetworkError isFlex  showHeader ={false} onRetry={onReload} />
            : <CustomScrollView
              style={styles.ScrollContainer}
              contentContainerStyle={styles.ScrollContentContainer}
              showsHorizontalScrollIndicator={false}
              bounces={false}
            >
              {/* video player */}
              <CustomView style={styles.VideoPlayerContainer}>
                {/* video component can be replaced with image. */}
                <VideoComponent
                  showOverlay={showOverlay}
                  PlayerComponent={
                    unmountPlayer
                      ? (
                        <></>
                      )
                      : (
                        <PokerTvYoutubeIframe
                          title={video?.title || ''}
                          ref={playerRef}
                          play={play}
                          videoId={video?.youtubeId || ''}
                          height={'100%'}
                          width={'100%'}
                          onErrorCustom={onErrorCustom}
                          onChangeStateCustom={onChangeStateCustom}
                          initialPlayerParams={{ start, loop: false }}
                          trackEventsAndUserActivity={true}
                          eventData={{
                            videoUrl: video?.url || '',
                            sectionTitle: video?.mappedSeriesName?.join?.(',') || '',
                            subseriesName: video?.mappedSubSeriesName?.join?.(',') || ''
                          }}
                          videoStaticData={{
                            finishedVideo: false,
                            section: selectedTabToUse,
                            subSeriesId: subSeriesIdToUse,
                            groupId: groupIdToUse,
                            groupType: groupTypeToUse,
                            videoDurationWatched: 0,
                            videoId: videoId,
                            subseriesName: '',
                            seriesName: '',
                            videoName: '',
                            videoUrl: '',
                            thumbnailUrl: video?.thumbnailUrl,
                            title: video?.title,
                            videoDuration: video?.videoDuration
                          }}
                        />)
                  }
                  type="videos-playing"
                  overlay={{
                    title: '',
                    showPlayIcon: false,
                    showLoadingIndicator: true,
                    thumbnail: { uri: video?.thumbnailUrl || '' },
                    duration: '',
                    overlayPressOpacity: 1
                  }}
                />
                <CustomTouchableOpacity style={styles.TapBlocker} />
              </CustomView>
              <CustomView style={styles.VideoDetails}>
                <CustomView style={styles.VideoDescription}>
                  <CustomText style={styles.TitleStyle}>{video?.title}</CustomText>
                  <CollapsibleText
                    numberOfLines={3}
                    expandButtonText={translate('pokerTv.readMore')}
                    collapseButtonText={translate('pokerTv.readLess')}
                    textStyle={styles.DescriptionStyle}
                    text={video?.description || ''}
                    collapseButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
                    expandButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
                  />
                </CustomView>
                {/* tags */}
                <CustomView>
                  {!isBannerVideo && <TagsRow
                    tagsData={video?.tags || []}
                    sectionTitleToUse={video?.mappedSeriesName?.join(',') || ''}
                    subSeriesIdToUse={video?.mappedSubSeries || ''}
                    title={video?.title || ''}
                    selectedTab={selectedTabToUse}
                  />}
                </CustomView>
                {/* share and translate */}
                <CustomView style={styles.ShareAndTranslateContainer}>
                  {!isBannerVideo && <CustomTouchableOpacity testID= {`like-${selectedTabToUse}-individual-video`} disabled={showLikeLottie} style={styles.LikeContainer} onPress={onLikePress}>
                    {showLikeLottie && <CustomLottieView
                      source={Lotties.PokerTvVideoLike}
                      autoPlay={true}
                      loop={false}
                      style={styles.LikeLottie}
                      onAnimationFinish={() => {
                        setShowLikeLottie(false)
                      }}
                    />}
                    {/* Like image */}
                    <Icon size={16} name= {isLiked ? 'heart' : 'unselected-like'} color={isLiked ? palette.redE1B : palette.white}/>
                    {likeCount >= minimumLikeCount &&  <CustomText style={styles.FeedbackText}>{convertNumberToCommasKLC(likeCount, true, false, true, true, true)}</CustomText>}
                  </CustomTouchableOpacity>}
                  <CustomTouchableOpacity debounceDelay={2000} style={styles.ShareContainer} onPress={onSharePress}>
                    {/* share image */}
                    <Icon size={16} name='line-share' color={palette.white}/>
                  </CustomTouchableOpacity>
                  {(showFeedback && !isBannerVideo) && <CustomTouchableOpacity style={styles.FeedbackContainer} testID='learn-poker-share-feedback' onPress={onFeedbackPress}>
                    {/* feedback image */}
                    <Icon size={16} name='feedback' color={palette.white}/>
                    <CustomText style={styles.FeedbackText}>{translate('pokerTv.videoDetailsShareFeedback')}</CustomText>
                  </CustomTouchableOpacity>
                  }
                </CustomView>

                {/* upcoming section */}
                <CustomView style={styles.Line} />
                {!isBannerVideo && <PokerTvMoreVideos title="More Videos" onPressItem={onPressUpcomingVideo} videos={upcomingData || []} />}
              </CustomView>
              {/* more player sections. */}
              { !isBannerVideo &&  <PokerTvVideoDetailPlayers
                from={selectedTabToUse}
                groupType={groupTypeToUse}
                groupId={groupIdToUse}
                playerData={players}
              />}
            </CustomScrollView>
      }
      <Portal name="AppFeedbackPortal">
        <AppFeedbackModal
          isVisible={showFeedbackModal}
          setIsVisible={setShowFeedbackModal}
          showEmojiRatings={false}
          title={videoFeedback?.title}
          description={videoFeedback?.description}
          placeHolder={videoFeedback?.placeHolder}
          submitText={'Submit'}
          submitSuccessText={'Done'}
          onFeedbackSubmit={onSubmitVideoFeedback}
        />
      </Portal>
    </CustomView>
  )
})
