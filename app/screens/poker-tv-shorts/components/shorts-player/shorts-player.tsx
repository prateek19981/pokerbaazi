import React, { useEffect, useRef, useState, forwardRef, ForwardedRef } from 'react'
import { ActivityIndicator, FlatList, Pressable, TouchableOpacity, View, AppState } from 'react-native'

import RNShare from 'react-native-share'
import { useNavigation } from '@react-navigation/core'
import YoutubeIframe from 'react-native-youtube-iframe'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { styles } from './shorts-player.styles'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, Icon } from '@components'
import { ShortsPlayerProps } from '../../poker-tv-shorts.props'
import { ExpoAudioPlayer, REDIRECTION_TYPE, TRACK_EVENTS, generateBranchObjectLink, images, trackEventCleverTap } from '@utils'
import { SNACKBAR_STATUS, YOUTUBE_SHORTS_FRAME_HEIGHT, shareTemplate, webViewConfig, POKER_TV_SERIES_NAVIGATION_TYPE, shareNpsTemplate } from '@constants'

// NOTE: In this component, we are using state and ref both to handle play pause state as there are issues with the library frocessing the state variables.
// We have added our own patch to expose webview js injections.

export const ShortsPlayer = forwardRef<FlatList, ShortsPlayerProps>(
  (
    { item, index, isCurrentlyVisible, mute, subSeriesName, totalItems, setMute, onError, subSeriesId, seriesName, isFromNps },
    ref: ForwardedRef<FlatList>
  ) => {
    const store = useStores()
    const playerRef = useRef(null)
    const branchLinkRef = useRef<null|string>(null)
    const navigation = useNavigation()

    const [loading, setLoading] = useState<boolean>(index === 0)
    const [shouldPlay, setShouldPlay] = useState<boolean>(true)

    useEffect(() => {
      if (isCurrentlyVisible) {
        trackEventCleverTap(TRACK_EVENTS.SHORTS_VIEWED, store.AuthStore, {
          series_name: seriesName,
          subseries_name: subSeriesName,
          video_name: item?.title,
          shorts_name: item?.title || item?.name,
          shorts_url: item?.url,
          screen_name: 'PokerTvShorts'
        })
        playerRef?.current?.playVideo?.()
        setShouldPlay(true)
      } else if (!isCurrentlyVisible) playerRef?.current?.seekTo(0)
    }, [isCurrentlyVisible])

    const appStateChangeHandler = (): void => {
      setShouldPlay(false)
      playerRef?.current?.pauseVideo?.()
    }

    useEffect(() => {
      const subscription = AppState.addEventListener('change', appStateChangeHandler)
      return (): void => {
        subscription.remove()
      }
    }, [])

    const handleFinishPlaying = (): void => {
      if (index !== totalItems - 1)
        ref?.current?.scrollToIndex({
          index: index + 1
        })
      else playerRef?.current?.seekTo(0)
    }

    const stopHomeAudio = async (state): Promise<void> => {
      try {
        if (state === 'buffering' || state === 'unstarted' || state === 'playing') {
          await ExpoAudioPlayer.stop()
          await ExpoAudioPlayer.stopAllLocalSounds()
        }
      } catch (e) {
        console.log('[poker tv] shorts player, audio stopping error', JSON.stringify(e))
      }
    }
    const onStateChange = (state): void => {
      // stopping any background audio , in case of deeplink navigation.
      stopHomeAudio(state)
      if (state === 'ended') {
        handleFinishPlaying()
      } else if (!isCurrentlyVisible) {
        playerRef?.current?.pauseVideo?.()
        setShouldPlay(false)
      }
    }

    const handlePlayPause = (): void => {
      setShouldPlay((prev) => !prev)
    }

    const handleBack = useRef(() => {
      navigation.goBack()
    }).current

    const handleMute = (): void => {
      setMute((prev) => !prev)
    }

    const handleCategoryRedirect = (): void => {
      isFromNps
        ? navigation.replace('NpsStoriesList', { subSeriesId })
        : navigation.replace('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId })
    }

    const onPlayerReady = (): void => {
      setLoading(false)
    }

    const referShareCustomMetadata = {
      redirection_type: REDIRECTION_TYPE.SCREEN,
      redirection_url: 'PokerTvShorts',
      extra_params: JSON.stringify({
        shortsItem: item,
        subSeriesId,
        subSeriesName,
        seriesName
      })
    }
    const getBranchData = async (): Promise<void> => {
      if (!branchLinkRef.current) {
        try {
          const branchLinkData = await generateBranchObjectLink(
            shareTemplate.shareTitle,
            shareTemplate.shareTitle,
            referShareCustomMetadata,
            translate('inviteAndEarn.branchShareReferFeature'),
            translate('inviteAndEarn.branchShareReferGenericChannel'),
            translate('inviteAndEarn.branchShareReferCampaign'),
            translate('inviteAndEarn.branchShareReferDesktopUrl')
          )
          if (branchLinkData.url) {
            branchLinkRef.current = branchLinkData.url
          }
        } catch (e) {
          console.log('Error', e)
        }
      }
    }

    const handleShareShorts = async (): Promise<void> => {
      const shareData = isFromNps ? shareNpsTemplate : shareTemplate
      playerRef?.current?.pauseVideo?.()
      setShouldPlay(false)
      await getBranchData()
      const shareOptions = {
        title: shareData.shareTitle,
        message: shareData.shareMessage.replace('__VIDEO_TITLE__', item?.title || item?.name).replace('__LINK__', branchLinkRef.current || ''),
        failOnCancel: false
      }
      try {
        const response = await RNShare.open(shareOptions)
        if (response?.success) {
          trackEventCleverTap(TRACK_EVENTS.SHORTS_SHARED, store.AuthStore, {
            series_name: seriesName,
            subseries_name: subSeriesName,
            video_name: item?.title || item?.name
          })
        }
      } catch (e) {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorSharing'
        })
      }
    }

    const isVisibleOnPause = Boolean(!shouldPlay && !loading && isCurrentlyVisible)

    return (
      <Pressable disabled={loading} onPress={handlePlayPause}>
        <View pointerEvents="none">
          {loading && (
            <CustomImageBackground source={{ uri: item?.thumbnailUrl }} style={styles.LoaderBackground} contentFit={'contain'}>
              <View style={styles.Loader}>
                <ActivityIndicator color={'white'} size="large" />
              </View>
            </CustomImageBackground>
          )}

          <YoutubeIframe
            ref={playerRef}
            play={shouldPlay}
            forceAndroidAutoplay={shouldPlay}
            videoId={item?.youtubeId}
            webViewStyle={styles.WebViewContent}
            webViewProps={webViewConfig}
            initialPlayerParams={{ preventFullScreen: false, rel: false, controls: false }}
            height={YOUTUBE_SHORTS_FRAME_HEIGHT}
            onChangeState={onStateChange}
            mute={mute}
            onError={onError}
            onReady={onPlayerReady}
            useLocalHTML={true}
          />
        </View>
        {/* Back Cross Button */}
        {isVisibleOnPause && (
          <TouchableOpacity hitSlop={{ bottom: 10, left: 10, right: 10, top: 5 }} onPress={handleBack} style={styles.BackButton}>
            <Icon size={28} color={colors.palette.greyE9E} name="header-cross-filled" />
          </TouchableOpacity>
        )}
        {/* Play Button */}
        {isVisibleOnPause && (
          <Animated.View style={styles.PlayPauseButton} entering={FadeIn} exiting={FadeOut}>
            <CustomImage height={72} width={72} source={images.image_poker_shorts_play} />
          </Animated.View>
        )}
        {/* Mute Button */}
        {Boolean(!loading && isCurrentlyVisible) && (
          <TouchableOpacity hitSlop={{ bottom: 20, left: 25, right: 20, top: 20 }} onPress={handleMute} style={styles.MuteButton}>
            <Icon size={20} color={colors.palette.greyE9E} name={mute ? 'sound-off' : 'sound-on'} />
          </TouchableOpacity>
        )}
        {/* Category Button */}
        {isVisibleOnPause && (
          <TouchableOpacity
            hitSlop={{ bottom: 20, left: 20, right: 20, top: 20 }}
            onPress={handleCategoryRedirect}
            style={styles.CategoryButton}
          >
            <CustomFastText ellipsizeMode="tail" numberOfLines={1} style={styles.CategoryTitle}>
              {subSeriesName}
            </CustomFastText>
            <Icon name="more-arrow" size={16} color={colors.palette.greyE9E} />
          </TouchableOpacity>
        )}
        {/* Share Button */}
        {Boolean(!loading && isCurrentlyVisible) && (
          <CustomTouchableOpacity
            hitSlop={{ bottom: 2, left: 10, right: 10, top: 10 }}
            onPress={handleShareShorts}
            style={styles.ShareButton}
            debounceDelay={1500}
          />
        )}
      </Pressable>
    )
  }
)
