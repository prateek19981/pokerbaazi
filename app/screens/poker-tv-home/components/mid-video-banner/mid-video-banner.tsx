import React, { useState } from 'react'
import { StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, Icon, CustomFastText, CustomLinearGradient } from '@components'
import { Video as ExpoVideo, ResizeMode } from 'expo-av'
import { SVGS } from '@assets'
import { palette } from '@theme'
import { Logger } from '@services'
import { styles } from './mid-video-banner.styles'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

interface VideoBannerInterface {
  source: string
  testID: string
  video: {
    thumbnailUri: string
    title: string
    videoUri: string
  }
  title: string
  description: string
  backgroundImage: string
  isMidVideoBannerVisible: boolean
  params: {
    screenName: string
    extraParams: ObjectType
  }
}

export const MidBanner: React.FC<VideoBannerInterface> = (props) => {
  const store = useStores()
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMute, setIsMute] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)

  const shouldPlay = isFocused && isPlaying && props?.isMidVideoBannerVisible

  const onLoad = (): void => {
    setIsLoaded(true)
  }

  const handlePlay = (): void => {
    if (isLoaded) {
      setIsPlaying(!isPlaying)
    }
  }

  const handleMute = (): void => {
    setIsMute(!isMute)
  }

  const PosterComponent = React.useCallback(
    () => <CustomImage source={{ uri: props.video?.thumbnailUri }} style={StyleSheet.absoluteFillObject} />,
    [props.video.thumbnailUri]
  )

  const onViewMore = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: props?.source,
      section: 'Mid Video Banner',
      section_title: props.title
    })
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: props?.source,
      section: 'Mid Video Banner',
      section_title: props.title
    })
    props.params?.screenName && navigation.navigate(props.params?.screenName, { ...props.params.extraParams })
  }

  Logger.log(`[pokerTv] [videoBanner] playingState ${JSON.stringify({ isMute, isPlaying })}`)
  if (!props.video) {return null}
  return (
    <CustomView testID={props.testID} style={styles.SectionContainer}>
      <CustomImage source={{ uri: props.backgroundImage }} style={StyleSheet.absoluteFillObject} />
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.SectionTitle}>{props.title || ''}</CustomFastText>
        <CustomFastText style={styles.SectionDesc}>{props.description || ''}</CustomFastText>
      </CustomView>
      <CustomView style={styles.PlayerContainer}>
        <ExpoVideo
          source={{ uri: props.video?.videoUri }}
          style={styles.Player}
          useNativeControls={false}
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          shouldPlay={shouldPlay}
          isMuted={isMute}
          onLoad={onLoad}
          usePoster
          PosterComponent={PosterComponent}
        />
        <CustomLinearGradient
          colors={[palette.blackTransparent, palette.black00]}
          style={styles.Gradient}
        />
        <CustomView style={styles.VideoOverlayContainer} >
          <CustomTouchableOpacity onPress={handlePlay} style={styles.PlayButtonContainer}>
            {isPlaying ? <SVGS.TvPause width={32} height={32} /> : <SVGS.TvPlay width={32} height={32} />}
          </CustomTouchableOpacity>
          <CustomView style={styles.OverlayTitleContainer}>
            <CustomFastText style={styles.OverlayTitle} numberOfLines={1}>{props?.video?.title || ''}</CustomFastText>
          </CustomView>
          <CustomTouchableOpacity onPress={handleMute} style={styles.MuteButtonContainer}>
            {isMute ? <SVGS.Mute width={24} height={24} /> : <SVGS.UnMute width={24} height={24} />}
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
      <CustomTouchableOpacity style={styles.ViewMoreContainer} onPress={onViewMore}>
        <CustomFastText style={styles.ViewMoreText} numberOfLines={1}>{translate('pokerTv.viewMore')}</CustomFastText>
        <Icon name='ios-arrow-forward' size={16} color={palette.white}/>
      </CustomTouchableOpacity>
    </CustomView>
  )
}
