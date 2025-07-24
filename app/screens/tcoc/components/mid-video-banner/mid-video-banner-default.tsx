import React, { useMemo, useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, CustomFastText, CustomLinearGradient, CustomPressable, CustomText, CustomImageBackground } from '@components'
import { Video as ExpoVideo, ResizeMode, VideoFullscreenUpdate, VideoFullscreenUpdateEvent } from 'expo-av'
import { getImage, SVGS } from '@assets'
import { palette } from '@theme'
import { styles } from './mid-video-banner.styles'
import { useIsFocused } from '@react-navigation/native'
import { Device } from '@utils'
import { Season, VideoBannerInterface } from './mid-video-banner-props'
import { Portal } from '@gorhom/portal'
import Animated, { FadeOut } from 'react-native-reanimated'

export interface TabItem {
  tabId: string
  tabText: string
  bannerLink: string
  bsTabText: string
  bsBannerLink: string
}

export interface TabProps {
  item: Season
  onPress: () => void
  isSelected?: boolean
}

const Tab: React.FC<TabProps> = ({ item, onPress, isSelected = false }) => (
  <CustomPressable
    onPress={onPress}
    style={[styles.TabCont, isSelected && styles.TabContSelected]}
  >
    <CustomText style={[styles.TabText, isSelected && styles.TabTextSelected]}>
      {item.id}
    </CustomText>
  </CustomPressable>
)

export const MidBannerDefault: React.FC<VideoBannerInterface> = (props) => {

  const isFocused = useIsFocused()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMute, setIsMute] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isFullscreenOverlayVisible, setIsFullscreenOverlayVisible] = useState(false)

  const { seasons } = props

  const [currentSelectedId, setCurrentSelectedId] = useState(() => seasons?.[0]?.id || '')

  const currentSeasonData = useMemo(() => seasons.find((item) => item.id == currentSelectedId), [currentSelectedId])

  const videoRef = useRef<ExpoVideo>(null)
  const shouldPlay = isFocused && isPlaying && props?.isMidVideoBannerVisible

  const playbackStatusRef = useRef<boolean>(false)
  const [playbackStatus, setPlaybackStatus] = useState<boolean>(false)

  const handleZoom = (): void => {
    if (videoRef.current) {
      videoRef.current.presentFullscreenPlayer()
    }
  }

  const onPlaybackStatusUpdate = (e): void => {
    playbackStatusRef.current = !!e?.isPlaying
  }

  const handleFullscreenUpdate = (event: VideoFullscreenUpdateEvent): void => {
    switch (event.fullscreenUpdate) {
      case VideoFullscreenUpdate.PLAYER_WILL_PRESENT:
        Device.isAndroid && setIsFullscreenOverlayVisible(true)
        break
      case VideoFullscreenUpdate.PLAYER_WILL_DISMISS:
        Device.isAndroid && setIsFullscreenOverlayVisible(false)
        setPlaybackStatus(!!playbackStatusRef.current)
        break
      case VideoFullscreenUpdate.PLAYER_DID_DISMISS:
        Device.isAndroid && setIsFullscreenOverlayVisible(false)
        if (videoRef.current && shouldPlay) {
          if (playbackStatus) {
            videoRef.current?.playAsync()
            setIsPlaying(true)
          } else {
            videoRef.current?.pauseAsync()
            setIsPlaying(false)
          }
        }
        break
      default:
        break
    }
  }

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
    () => <CustomImage source={{ uri: currentSeasonData?.thumbnailUri || '' }} style={StyleSheet.absoluteFillObject} />,
    [currentSeasonData?.thumbnailUri]
  )

  if (!currentSeasonData?.videoUri) {return null}
  return (
    <CustomView testID={props.testID} style={styles.SectionContainer}>
      <CustomImage resizeMode='stretch' source={getImage('image_tcoc_circuit_hall_of_fame')} style={StyleSheet.absoluteFillObject} />
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.SectionTitle}>{props.title || ''}</CustomFastText>
        <CustomFastText style={styles.SectionDesc}>{props.description || ''}</CustomFastText>
      </CustomView>
      <CustomView style={styles.TabsContainer}>
        {seasons.map(item => (
          <Tab
            key={item.id}
            item={item}
            onPress={() => { setCurrentSelectedId(item.id) }}
            isSelected={currentSelectedId == item.id}
          />
        ))}
      </CustomView>
      <CustomView style={styles.PlayerContainer}>
        <ExpoVideo
          ref={videoRef}
          source={{ uri: currentSeasonData.videoUri }}
          style={styles.Player}
          useNativeControls={false}
          resizeMode={ResizeMode.CONTAIN}
          isLooping
          shouldPlay={shouldPlay}
          isMuted={isMute}
          onLoad={onLoad}
          usePoster
          PosterComponent={PosterComponent}
          onFullscreenUpdate={handleFullscreenUpdate}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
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
            <CustomFastText style={styles.OverlayTitle} numberOfLines={1}>{currentSeasonData?.title || ''}</CustomFastText>
          </CustomView>
          <CustomTouchableOpacity onPress={handleMute} style={styles.MuteButtonContainer}>
            {isMute ? <SVGS.Mute width={24} height={24} /> : <SVGS.UnMute width={24} height={24} />}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={handleZoom} style={styles.ZoomButtonContainer}>
            { <SVGS.ExpandIcon width={22} height={22} />}
          </CustomTouchableOpacity>
        </CustomView>
        {Device.isAndroid && isFullscreenOverlayVisible && (
          <Portal name='fullscreen-background-overlay'>
            <CustomView style={styles.FullScreenBackgroundOverlay} pointerEvents="none">
              <Animated.View style={styles.BlackBackgroundScreen} exiting={FadeOut.duration(150)} />
            </CustomView>
          </Portal>
        )}
      </CustomView>

      <CustomView style={styles.BottomCont}>
        <CustomText style={styles.PlayerName}>{currentSeasonData.playerName}</CustomText>
        <CustomView style={styles.BottomTextCont}>
          <CustomText style={styles.Text1}>Location: <CustomText style={styles.Text2}>{currentSeasonData.playerLocation}</CustomText></CustomText>
          <CustomText style={styles.Text3}>•</CustomText>
          <CustomText style={styles.Text1}>Prize Pool: <CustomText  style={styles.Text2}>{currentSeasonData.prizePoolWon}</CustomText></CustomText>
        </CustomView>
        <CustomImageBackground style={styles.WonImageBg} source={getImage('image_tcoc_winning_amount_bg')}>
          <CustomText style={styles.Text4}>{`WON  -   ${currentSeasonData.wonAmount}`}</CustomText>
        </CustomImageBackground>
      </CustomView>

    </CustomView>
  )
}
