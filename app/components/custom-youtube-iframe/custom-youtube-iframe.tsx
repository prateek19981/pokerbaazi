import React, { useEffect, useRef } from 'react'

import YoutubeIframe from 'react-native-youtube-iframe'
import { WebViewProps } from 'react-native-webview'

import { Device, formatSecToHMS, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { CustomYoutubeIframeProps } from './custom-youtube-iframe.props'
import { styles } from './custom-youtube-iframe.styles'
import { LogBox } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { useStores } from '@models'

const TRACK_EVENT_PROGRESS = [100, 75, 50, 25, 0]

export const CustomYoutubePlayer = (props: CustomYoutubeIframeProps) => {

  const { onChangeStateCustom, onVideoProgress, onErrorCustom, videoProgress, videoId, title, ...rest } = props
  const playerRef = useRef(null)
  const intervalRef = useRef({ interval: null }).current
  const seekToRef = useRef(true)
  const lastVideoProgress = useRef(-1)
  const store = useStores()

  const isFocused = useIsFocused()

  const onError = (syntheticEvent) => {
    onErrorCustom(syntheticEvent)
  }

  const webViewConfig : WebViewProps = {
    renderToHardwareTextureAndroid: true,
    androidLayerType: Device.isAndroid && Device.getAndroidVersion() <= 22 ? 'hardware' : 'none',
    onError
  }

  const addVideoProgressListener = async () => {
    !!videoProgress && seekToRef.current && playerRef.current.seekTo(videoProgress, true)
    seekToRef.current = false
    intervalRef.interval = setInterval(async () => {
      if (playerRef?.current) {

        const elapsedSec = await playerRef.current.getCurrentTime()
        const videoDuration = await playerRef.current.getDuration() || 0
        const videoDurationPercentage = Math.round(videoDuration) / 100
        const eventElapsedSec = Math.round(elapsedSec)
        const currentVideoProgress = formatSecToHMS(Math.floor(elapsedSec))

        // calculate video progress percentage
        const videoProgress = (eventElapsedSec * 100) / (videoDuration ?? 1) + 2 // margin of 2 is added for rounding off at 100% position
        const trackProgress = TRACK_EVENT_PROGRESS.find(e => e <= videoProgress)
        if (trackProgress !== undefined && lastVideoProgress.current !== trackProgress) {
          lastVideoProgress.current = trackProgress
          trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
            VIDEO_COMPLETED: `${trackProgress}%`,
            VIDEO_NAME: title,
            YOUTUBE_VIDEO_ID: videoId,
          })
        }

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
      'startLoadWithResult invoked with invalid lockIdentifier'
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

  return <YoutubeIframe
    videoId={videoId}
    webViewStyle={[styles.WebView, styles.WebViewContent]}
    webViewProps={webViewConfig}
    volume={100}
    height={Device.horizontalScale(211)}
    ref={playerRef}
    onChangeState={onStateChange}
    onError={onError}
    {...rest}
  />
}

export const CustomYoutubeIframe = React.memo(CustomYoutubePlayer)

export * from 'react-native-youtube-iframe'
