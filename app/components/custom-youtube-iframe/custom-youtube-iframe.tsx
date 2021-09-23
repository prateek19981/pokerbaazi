import React, { useImperativeHandle, useRef } from 'react'
import YoutubeIframe from 'react-native-youtube-iframe'

import { CustomYoutubeIframeProps } from './custom-youtube-iframe.props'
import { Device } from '@utils'
import { styles } from './custom-youtube-iframe.styles'

export const CustomYoutubeIframe = React.forwardRef((props: CustomYoutubeIframeProps, ref) => {

  const playerRef = useRef(null)

  const captureDuration = async () => {
    const elapsedSec = await playerRef.current.getCurrentTime() // this is a promise. dont forget to await
    return elapsedSec
  }

  useImperativeHandle(ref, () => ({ captureDuration }))

  return <YoutubeIframe
    webViewStyle={styles.WebView}
    webViewProps={{
      renderToHardwareTextureAndroid: true,
      androidLayerType:
        Device.isAndroid && Device.getAndroidVersion() <= 22 ? 'hardware' : 'none',
    }}
    volume={10}
    ref={playerRef}
    {...props}
  />
})

export * from 'react-native-youtube-iframe'
