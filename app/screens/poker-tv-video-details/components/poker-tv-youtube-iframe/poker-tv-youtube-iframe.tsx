import React, { useEffect, useImperativeHandle, useRef } from 'react'

import YoutubeIframe from 'react-native-youtube-iframe'
import { WebViewProps } from 'react-native-webview'

import { Device, formatSecToHMS, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { ANDROID_HARDWARE_LAYER_MIN_VERSION, TRACK_EVENT_PROGRESS } from '@constants'
import { PokerTvYoutubeIframeProps } from './poker-tv-youtube-iframe.props'
import { styles } from './poker-tv-youtube-iframe.styles'
import { LogBox } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { useStores } from '@models'

const PokerTvPlayer = React.forwardRef((props: PokerTvYoutubeIframeProps, ref) => {
  const {
    onChangeStateCustom,
    onVideoProgress,
    onErrorCustom,
    videoProgress,
    videoId,
    videoStaticData,
    eventData,
    title,
    trackEventsAndUserActivity,
    ...rest
  } = props
  const qualityRef = useRef(null)
  const playerRef = useRef(null)
  const seekToRef = useRef(true)
  const lastDuration = useRef(0)
  const lastVideoProgress = useRef(-1)
  const intervalRef = useRef({ interval: null }).current
  const store = useStores()
  const { updateWatchedVideos } = store.PokerTvStore
  const isFocused = useIsFocused()

  const onError = (syntheticEvent) => {
    onErrorCustom(syntheticEvent)
  }

  const webViewConfig: WebViewProps = {
    renderToHardwareTextureAndroid: true,
    androidLayerType: Device.isAndroid && Device.getAndroidVersion() <= ANDROID_HARDWARE_LAYER_MIN_VERSION ? 'hardware' : 'none',
    onError,
  }

  const addVideoProgressListener = async () => {
    !!videoProgress && seekToRef.current && playerRef.current.seekTo(videoProgress, true)
    seekToRef.current = false
    intervalRef.interval = setInterval(async () => {
      if (playerRef.current) {
        const elapsedSec = await playerRef.current.getCurrentTime()
        const videoDuration = (await playerRef.current.getDuration()) || 0
        const videoDurationPercentage = Math.round(videoDuration) / 100
        const eventElapsedSec = Math.round(elapsedSec)
        const currentVideoProgress = formatSecToHMS(Math.floor(elapsedSec))
        // calculate video progress percentage
        const videoProgress = (eventElapsedSec * 100) / (videoDuration ?? 1) + 2 // margin of 2 is added for rounding off at 100% position
        const trackProgress = TRACK_EVENT_PROGRESS.find((e) => e <= videoProgress)
        if (trackProgress !== undefined && lastVideoProgress.current !== trackProgress) {
          lastVideoProgress.current = trackProgress
          if (trackEventsAndUserActivity) {
            trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
              video_completed: `${trackProgress}%`,
              video_name: title || '',
              youtube_video_id: videoId || '',
              video_url: eventData?.videoUrl || '',
              quality: qualityRef.current || '',
              series_name: eventData?.sectionTitle || '',
              subseries_name: eventData?.subseriesName || '',
              duration: eventElapsedSec,
            })
          }
        }
        videoStaticData.finishedVideo = videoProgress > 96
        videoStaticData.videoDurationWatched = eventElapsedSec
        videoStaticData.subseriesName = eventData?.subseriesName
        videoStaticData.seriesName = eventData?.sectionTitle
        videoStaticData.videoName = title
        videoStaticData.videoUrl = eventData?.videoUrl
        if (elapsedSec < lastDuration.current - 10) {
          trackEventCleverTap(TRACK_EVENTS.VIDEO_REWATCH, store.AuthStore, {
            video_name: title || '',
            video_url: eventData?.videoUrl || '',
            subseries_name: eventData?.subseriesName || '',
            series_name: eventData?.sectionTitle || '',
            screen_name: 'PokerTvVideoDetails',
            end_time: videoDuration,
            start_time: elapsedSec,
          })
        }
        lastDuration.current = elapsedSec
        updateWatchedVideos(videoStaticData)
        onVideoProgress?.({ currentVideoProgress, eventElapsedSec, videoDurationPercentage })
      }
    }, 1000)
  }

  const removeVideoProgressListener = () => {
    if (intervalRef.interval) {
      clearInterval(intervalRef.interval)
      intervalRef.interval = null
    }
  }

  useEffect(() => {
    if (!isFocused) {
      intervalRef.interval && removeVideoProgressListener()
    }
  }, [isFocused])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Did not receive response to shouldStartLoad in time, defaulting to YES',
      'Encountered an error loading page',
      'startLoadWithResult invoked with invalid lockIdentifier',
    ])

    if (props.videoId) {
      seekToRef.current = true
      intervalRef.interval && removeVideoProgressListener()
    }
  }, [props.videoId])

  const onStateChange = async (state) => {
    if (state === 'playing') {
      if (!intervalRef.interval) {
        addVideoProgressListener()
      }
    } else {
      intervalRef.interval && removeVideoProgressListener()
    }
    onChangeStateCustom(state)
  }

  useImperativeHandle(ref, () => ({
    seekTo: (time: number) => {
      playerRef.current?.seekTo(time, true)
    },
  }))

  return (
    <YoutubeIframe
      ref={playerRef}
      videoId={videoId}
      webViewStyle={[styles.WebView, styles.WebViewContent]}
      webViewProps={webViewConfig}
      onPlaybackQualityChange={(quality) => {
        qualityRef.current = quality
      }}
      volume={100}
      height={Device.horizontalScale(211)}
      onChangeState={onStateChange}
      onError={onError}
      {...rest}
    />
  )
})

export const PokerTvYoutubeIframe = React.memo(PokerTvPlayer)
