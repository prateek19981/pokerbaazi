import React, { useEffect, useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, Icon } from '@components'
import { Video as ExpoVideo, ResizeMode } from 'expo-av'
import { SVGS } from '@assets'
import { styles } from './poker-tv-series-group-video-banner.styles'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface VideoBannerInterface {
  logParams: ObjectType
  videoUri: string
  thumbnailUri: string
  testID: string
  shouldAutoPause?: boolean
}

export const PokerTvSeriesGroupVideoBanner: React.FC<VideoBannerInterface> = (props) => {
  const logParams = props.logParams || {}
  const [isLoaded, setIsLoaded] = useState(false)
  const store = useStores()
  const [isMute, setIsMute] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const isInitialEventLogged = useRef(false)

  const logEvents = (soundMode: 'enable'|'disable', playMode: 'auto'|'manual' ) => {
    trackEventCleverTap(TRACK_EVENTS.TOP_VIDEO_PLAY_ACTION, store.AuthStore, {
      sound_mode: soundMode,
      play_mode: playMode,
      ...logParams
    })
  }
  const onLoad = (): void => { setIsLoaded(true)}

  const handlePlay = (): void => {
    if (isLoaded) {
      logEvents(isMute ? 'disable' : 'enable', 'manual')
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = (): void => {
    const newVal = !isMute
    setIsMute(newVal)
    logEvents(newVal ? 'disable' : 'enable', 'manual')
  }

  const handleBack = () => {
    navigation.goBack()
  }

  const PosterComponent = React.useCallback(() => <CustomImage source={{ uri: props.thumbnailUri }} style={StyleSheet.absoluteFillObject} />, [props.thumbnailUri])

  useEffect(() => {
    if (!isInitialEventLogged.current) {
      logEvents(isMute ? 'disable' : 'enable', 'auto')
      isInitialEventLogged.current = true
    }
  }, [])

  return (
    <CustomView testID={props.testID} style={styles.PlayerContainer}>
      <ExpoVideo
        source={{ uri: props.videoUri }}
        style={styles.PlayerContainer}
        useNativeControls={false}
        resizeMode={ResizeMode.COVER}
        isLooping
        shouldPlay={isFocused && isPlaying && !props?.shouldAutoPause}
        isMuted={isFocused && isMute}
        onLoad={onLoad}
        usePoster
        PosterComponent={PosterComponent}
      />
      <CustomView style={StyleSheet.absoluteFillObject}>
        <CustomTouchableOpacity onPress={handlePlay} style={styles.PlayButtonContainer}>
          { isPlaying ? <SVGS.TvPause width={40} height={40} /> : <SVGS.TvPlay width={40} height={40} />}
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={handleMute} style={styles.MuteButtonContainer}>
          { isMute ? <SVGS.Mute width={22} height={22} /> : <SVGS.UnMute width={22} height={22} />}
        </CustomTouchableOpacity>
      </CustomView>
    </CustomView>
  )
}
