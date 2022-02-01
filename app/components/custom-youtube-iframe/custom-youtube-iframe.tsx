import React, { useCallback, useEffect, useRef } from 'react'

import YoutubeIframe from 'react-native-youtube-iframe'
import { WebViewProps } from 'react-native-webview'

import { Device, formatSecToHMS } from '@utils'

import { CustomYoutubeIframeProps } from './custom-youtube-iframe.props'
import { styles } from './custom-youtube-iframe.styles'
import { LogBox } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

export const CustomYoutubePlayer = (props: CustomYoutubeIframeProps) => {

  const { onChangeStateCustom, onVideoProgress, onErrorCustom, videoProgress, ...rest } = props
  const playerRef = useRef(null)
  const intervalRef = useRef({ interval: null }).current
  const seekToRef = useRef(true)

  const isFocused = useIsFocused()

  const onError = (syntheticEvent) => {
    onErrorCustom(syntheticEvent)
  }

  const webViewConfig : WebViewProps = {
    renderToHardwareTextureAndroid: true,
    androidLayerType: Device.isAndroid && Device.getAndroidVersion() <= 22 ? 'hardware' : 'none',
    onError: onError
  }

  const addVideoProgressListener = () => {
    !!videoProgress && seekToRef.current && playerRef.current.seekTo(videoProgress, true)
    seekToRef.current = false
    intervalRef.interval = setInterval(async () => {
      const elapsedSec = await playerRef.current.getCurrentTime() // this is a promise. dont forget to await
      onVideoProgress(formatSecToHMS(Math.floor(elapsedSec)))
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

  const onStateChange = useCallback(async (state) => {
    if (onVideoProgress) {
      if (state === 'playing') {
        if (!intervalRef.interval) {
          addVideoProgressListener()
        }
      } else {
        intervalRef.interval && removeVideoProgressListener()
      }
    }
    onChangeStateCustom(state)
  }, [onVideoProgress, onChangeStateCustom, addVideoProgressListener, removeVideoProgressListener])

  return <YoutubeIframe
    webViewStyle={[styles.WebView, styles.WebViewContent]}
    webViewProps={webViewConfig}
    volume={10}
    height={Device.horizontalScale(211)}
    ref={playerRef}
    onChangeState={onStateChange}
    onError={onError}
    {...rest}
  />
}

export const CustomYoutubeIframe = React.memo(CustomYoutubePlayer)

export * from 'react-native-youtube-iframe'
