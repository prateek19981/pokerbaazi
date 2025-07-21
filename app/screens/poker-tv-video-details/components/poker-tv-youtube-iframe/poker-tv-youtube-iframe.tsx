import React, { useEffect, useImperativeHandle, useRef } from 'react'

import YoutubeIframe, { YoutubeIframeRef } from 'react-native-youtube-iframe'
import { WebViewProps } from 'react-native-webview'

import { Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { ANDROID_HARDWARE_LAYER_MIN_VERSION, TRACK_EVENT_PROGRESS } from '@constants'
import { PokerTvYoutubeIframeProps, PokerTvYoutubeIframeRef } from './poker-tv-youtube-iframe.props'
import { styles } from './poker-tv-youtube-iframe.styles'
import { LogBox } from 'react-native'
import { useStores } from '@models'

const PokerTvPlayer = React.forwardRef<PokerTvYoutubeIframeRef, PokerTvYoutubeIframeProps>((props, ref ) => {
  const {
    onChangeStateCustom,
    onErrorCustom,
    videoId,
    videoStaticData,
    eventData,
    title,
    trackEventsAndUserActivity,
    ...rest
  } = props
  const qualityRef = useRef<string|null>(null)
  const playerRef = useRef<YoutubeIframeRef | null>(null)
  const lastDuration = useRef(0)
  const lastVideoProgress = useRef(-1)
  const intervalRef = useRef<Timeout|null>(null)
  const store = useStores()
  const { updateWatchedVideos } = store.PokerTvStore

  const onError = (syntheticEvent): void => {
    onErrorCustom?.(syntheticEvent)
  }

  const webViewConfig: WebViewProps = {
    renderToHardwareTextureAndroid: true,
    androidLayerType: Device.isAndroid && Device.getAndroidVersion() as number <= ANDROID_HARDWARE_LAYER_MIN_VERSION ? 'hardware' : 'none',
    onError
  }

  const addVideoProgressListener = (): void => {
    intervalRef.current = setInterval(async () => {
      if (playerRef.current) {
        const elapsedSec = await playerRef.current.getCurrentTime()
        const videoDuration = (await playerRef.current.getDuration()) || 0
        const eventElapsedSec = Math.round(elapsedSec)
        const videoProgressPercent = (eventElapsedSec * 100) / (videoDuration ?? 1) + 2 // margin of 2 is added for rounding off at 100% position
        const trackProgress = TRACK_EVENT_PROGRESS.find((e) => e <= videoProgressPercent)

        if (trackProgress && lastVideoProgress.current !== trackProgress) {
          lastVideoProgress.current = trackProgress
          if (trackEventsAndUserActivity) {
            trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
              duration: eventElapsedSec,
              video_completed: `${trackProgress}%`,
              video_name: title || '',
              youtube_video_id: videoId || '',
              video_url: eventData?.videoUrl || '',
              quality: qualityRef.current || '',
              series_name: eventData?.sectionTitle || '',
              subseries_name: eventData?.subseriesName || ''
            })
          }
        }

        Object.assign(videoStaticData, {
          finishedVideo: videoProgressPercent > 96,
          videoDurationWatched: eventElapsedSec,
          subseriesName: eventData?.subseriesName,
          seriesName: eventData?.sectionTitle,
          videoName: title,
          videoUrl: eventData?.videoUrl,
          percentageCompleted: videoProgressPercent
        })

        if (elapsedSec < lastDuration.current - 10) {
          trackEventCleverTap(TRACK_EVENTS.VIDEO_REWATCH, store.AuthStore, {
            video_name: title || '',
            video_url: eventData?.videoUrl || '',
            subseries_name: eventData?.subseriesName || '',
            series_name: eventData?.sectionTitle || '',
            screen_name: 'PokerTvVideoDetails',
            end_time: videoDuration,
            start_time: elapsedSec
          })
        }

        lastDuration.current = elapsedSec
        updateWatchedVideos(videoStaticData)
      }
    }, 1000)
  }

  const removeVideoProgressListener = (): void => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  useEffect(() => (): void => {
    // cleanup
    intervalRef.current && removeVideoProgressListener()
  }, [])

  useEffect(() => {
    LogBox.ignoreLogs([
      'Did not receive response to shouldStartLoad in time, defaulting to YES',
      'Encountered an error loading page',
      'startLoadWithResult invoked with invalid lockIdentifier',
    ])
  }, [props.videoId])

  const onStateChange = (state): void => {
    if (state === 'playing') {
      if (!intervalRef.current) {
        addVideoProgressListener()
      }
    } else {
      intervalRef.current && removeVideoProgressListener()
    }
    onChangeStateCustom?.(state)
  }

  useImperativeHandle(ref, () => ({
    seekTo: (time: number): void => {
      playerRef.current?.seekTo(time, true)
    }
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
      onChangeState={onStateChange}
      onError={onError}
      {...rest}
    />
  )
})

export const PokerTvYoutubeIframe = React.memo(PokerTvPlayer)
