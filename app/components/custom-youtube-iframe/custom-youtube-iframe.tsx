import React, { useImperativeHandle, useRef, forwardRef } from 'react'
import YoutubeIframe from 'react-native-youtube-iframe'
import { WebViewProps } from 'react-native-webview'

import { Device } from '@utils'

import { CustomYoutubeIframeProps } from './custom-youtube-iframe.props'
import { styles } from './custom-youtube-iframe.styles'

const webViewConfig : WebViewProps = {
  renderToHardwareTextureAndroid: true,
  androidLayerType: Device.isAndroid && Device.getAndroidVersion() <= 22 ? 'hardware' : 'none',
}

export const CustomYoutubeIframe = forwardRef((props: CustomYoutubeIframeProps, ref) => {

  const playerRef = useRef(null)

  const captureDuration = async () => {
    // this is a promise. dont forget to await
    return await playerRef.current.getCurrentTime()
  }

  useImperativeHandle(ref, () => ({ captureDuration }))

  return <YoutubeIframe
    webViewStyle={styles.WebView}
    webViewProps={webViewConfig}
    volume={10}
    ref={playerRef}
    {...props}
  />
})

export * from 'react-native-youtube-iframe'
