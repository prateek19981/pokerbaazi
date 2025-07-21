import React, { useEffect, useRef, useState } from 'react'
import { AppState, StyleSheet } from 'react-native'
import { CustomView, CustomImage, CustomTouchableOpacity, Icon, CustomFastText } from '@components'
import { palette } from '@theme'
import { PLAYER_WIDTH, PLAYER_YT_HEIGHT, styles } from './mid-video-banner.styles'
import { StackActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import YoutubeIframe, { PLAYER_STATES, YoutubeIframeRef } from 'react-native-youtube-iframe'
import { VideoBannerInterface } from './mid-video-banner-props'

export const MidBannerYT: React.FC<VideoBannerInterface> = (props) => {
  const navigation = useNavigation()
  const store = useStores()
  const videoRef = useRef<YoutubeIframeRef|null>(null)
  const isFocused = useIsFocused()
  const [isLoaded, setIsLoaded] = useState(false)
  const ytVideoId = props?.ytVideo?.videoId || ''
  const ytVideoThumbnail = props?.ytVideo?.thumbnailUri || ''

  const [isPlaying, setIsPlaying] = useState(true)

  const shouldPlay = isFocused && isPlaying && props?.isMidVideoBannerVisible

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
    props.params?.screenName && navigation.dispatch(StackActions.push(props.params?.screenName, { ...props.params.extraParams }))
  }

  const onLoad = (): void => {
    setIsLoaded(true)
  }

  const appStateChangeHandler = (e): void => {
    console.log('listner called.')
    if (e === 'background' || e === 'inactive'){
      setIsPlaying(false)
    } else {
      setIsPlaying(true)
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', appStateChangeHandler)
    return (): void => {
      subscription.remove()
    }
  }, [])

  return (
    <CustomView testID={props.testID} style={styles.SectionContainer}>
      <CustomImage source={{ uri: props.backgroundImage }} style={StyleSheet.absoluteFillObject} />
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.SectionTitle}>{props.title || ''}</CustomFastText>
        <CustomFastText style={styles.SectionDesc}>{props.description || ''}</CustomFastText>
      </CustomView>
      <CustomView style={styles.PlayerContainerYT}>
        <CustomView style={styles.PlayerYT}>
          <YoutubeIframe
            ref={videoRef}
            videoId={ytVideoId}
            width={PLAYER_WIDTH}
            height={PLAYER_YT_HEIGHT}
            play={shouldPlay}
            onReady={onLoad}
            mute={true}
            onChangeState={e => e === PLAYER_STATES.ENDED && videoRef.current?.seekTo(0, true)}
            initialPlayerParams={{
              loop: true,
              rel: false
            }}
          />
          {!isLoaded && <CustomImage contentFit='contain' source={{ uri: ytVideoThumbnail }} style={StyleSheet.absoluteFillObject} />}
        </CustomView>
      </CustomView>
      <CustomTouchableOpacity style={styles.ViewMoreContainer} onPress={onViewMore}>
        <CustomFastText style={styles.ViewMoreText} numberOfLines={1}>
          {translate('pokerTv.viewMore')}
        </CustomFastText>
        <Icon name="ios-arrow-forward" size={16} color={palette.white} />
      </CustomTouchableOpacity>
    </CustomView>
  )
}