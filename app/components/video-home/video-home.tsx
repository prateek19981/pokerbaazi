import React, { FunctionComponent, useCallback, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useTheme } from '@theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { VideoHomeProps } from './video-home.props'
import { makeStyles } from './video-home.style'
import { Logger } from '@baazi-games/rn-services-logger/index'
import Video from 'react-native-video'
import FullScreenIcon from './assets/full-screen-icon.svg'
import CloseIcon from './assets/close-icon.svg'

export const VideoHome: FunctionComponent<VideoHomeProps> = (props) => {

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const videoRef = useRef(null)
  const [isBuffering, setIsBuffering] = useState(true)
  const [isClosed, setIsClosed] = useState(false)

  const onBuffer = useCallback((state) => {
    Logger.info('state', state)
    if (state?.isBuffering === true) {
      setIsBuffering(true)
    } else if (state?.isBuffering === false) {
      setIsBuffering(false)
    }
  }, [])

  const onError = useCallback((error) => {
    Logger.info('error', error)
  }, [])

  const onVideoProgress = useCallback((progress) => {
    Logger.info('progress', progress)
  }, [])

  const onFullScreen = () => {
    videoRef?.current.presentFullscreenPlayer()
    videoRef?.current.seek(0)
  }

  if (isClosed) {
    return null
  }

  return (
    <View style={styles.VideoContainer}>
      <Video source={{ uri: "https://mobile.alphabetabox.com/config/assets/videos/brand-video.mp4" }} // Can be a URL or a local file.
        ref={videoRef} // Store reference
        onBuffer={onBuffer} // Callback when remote video is buffering
        onError={onError} // Callback when video cannot be loaded
        onVideoProgress={onVideoProgress}
        style={styles.VideoStyle}
        paused={false}
        muted={false}
        repeat={true}
        pictureInPicture={true}
      />
      <CustomTouchableOpacity style={styles.PlayStyle} onPress={() => setIsClosed(true)}>
        <CloseIcon width={18} height={18} />
      </CustomTouchableOpacity>
      <CustomTouchableOpacity style={styles.SoundStyle} onPress={onFullScreen}>
        <FullScreenIcon width={24} height={24} />
      </CustomTouchableOpacity>
      {isBuffering
        ? <View style={styles.LoaderContainer}>
            <ActivityIndicator size={'large'} color={colors.palette.white}/>
          </View>
        : null
      }
    </View>
  )
}
