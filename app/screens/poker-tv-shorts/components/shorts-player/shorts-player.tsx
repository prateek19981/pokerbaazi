import React, { useEffect, useRef, useState, forwardRef, ForwardedRef } from 'react'
import { ActivityIndicator, FlatList, Pressable, TouchableOpacity, View, AppState } from 'react-native'

import RNShare from 'react-native-share'
import { StackActions, useNavigation } from '@react-navigation/core'
import YoutubeIframe, { YoutubeIframeRef } from 'react-native-youtube-iframe'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

import { colors } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { styles } from './shorts-player.styles'
import { CustomFastText, CustomImage, CustomLottieView, CustomPressable, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { ShortsPlayerProps, TagsRowProps } from '../../poker-tv-shorts.props'
import { ExpoAudioPlayer, Logger, REDIRECTION_TYPE, TRACK_EVENTS, convertNumberToCommasKLC, generateBranchObjectLink, images, trackEventCleverTap } from '@utils'
import { SNACKBAR_STATUS, YOUTUBE_SHORTS_FRAME_HEIGHT, shareTemplate, webViewConfig, POKER_TV_SERIES_NAVIGATION_TYPE, shareNpsTemplate } from '@constants'
import { getImage, Lotties } from '@assets'
import { RadialBlackFade } from '../radial-black-fade'

const TagsRow: React.FC<TagsRowProps> = (props) => {
  const { tagsData = [], seriesName, subSeriesId, title, selectedTab } = props
  const navigation = useNavigation()
  const store = useStores()
  if (!tagsData.length || !tagsData[0]?.name) {
    return <></>
  }
  return (
    <CustomScrollView
      style={styles.TagsScrollContainer}
      contentContainerStyle={styles.TagsContentContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {tagsData.map((item, index) => {
        const onPress = (): void => {
          trackEventCleverTap(TRACK_EVENTS.HASHTAGS_CLICKED, store?.AuthStore, {
            series_name: seriesName,
            sub_series_id: subSeriesId,
            screen_name: 'PokerTvVideoDetails',
            video_name: title,
            hash_tag: item?.name
          })

          item?.id && navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
            groupId: item?.id,
            from: selectedTab,
            groupType: 'tag',
            title: item?.name
          }))
        }
        return (
          <CustomTouchableOpacity key={`${item?.id}-${index}`} style={styles.SingleTagContainer} onPress={onPress}>
            <CustomText style={styles.Tag}>{item?.name}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
}
// NOTE: In this component, we are using state and ref both to handle play pause state as there are issues with the library frocessing the state variables.
// We have added our own patch to expose webview js injections.

export const ShortsPlayer = forwardRef<FlatList, ShortsPlayerProps>(
  (
    {
      item,
      index,
      isCurrentlyVisible,
      selectedTab,
      mute,
      subSeriesName,
      mappedSubSeriesName,
      totalItems,
      setMute,
      onError,
      subSeriesId,
      mappedSeriesName,
      isFromNps,
      groupId,
      groupType
    },
    ref: ForwardedRef<FlatList>
  ) => {
    const store = useStores()
    const playerRef = useRef<YoutubeIframeRef | null>(null)
    const branchLinkRef = useRef<null | string>(null)
    const navigation = useNavigation()

    const [loading, setLoading] = useState<boolean>(index === 0)
    const [shouldPlay, setShouldPlay] = useState<boolean>(true)
    const [showFireLottie, setShowFireLottie] = useState(false)
    const [fireCount, setFireCount] = useState(item?.fireCount || 0)
    const [isBackgroudState, setIsBackgroudState] = useState(false)
    const minimumLikeCount = store.AppStaticConfigStore.pokerTvConfig?.minimumLikeCount || 100
    const tagsData = (item?.tags || []).slice(0, 3)
    const isVisibleOnPause = Boolean(!shouldPlay && !loading && isCurrentlyVisible)

    const { postShortUserActivity } = store.PokerTvStore

    const appStateChangeHandler = (e): void => {
      if (e === 'background' || e === 'inactive'){
        setIsBackgroudState(true)
      } else {
        setIsBackgroudState(false)
      }
      setShouldPlay(false)
      playerRef?.current?.pauseVideo?.()
    }

    const handleFinishPlaying = (): void => {
      if (index !== totalItems - 1)
        ref?.current?.scrollToIndex({
          index: index + 1
        })
      else playerRef?.current?.seekTo(0, true)
    }

    const stopHomeAudio = async (state): Promise<void> => {
      try {
        if (state === 'buffering' || state === 'unstarted' || state === 'playing') {
          await ExpoAudioPlayer.stop()
          await ExpoAudioPlayer.stopAllLocalSounds()
        }
      } catch (e) {
        Logger.log('[poker tv] shorts player, audio stopping error', JSON.stringify(e))
      }
    }

    const onStateChange = (state): void => {
      // stopping any background audio , in case of deeplink navigation.
      stopHomeAudio(state)
      if (isBackgroudState){
        playerRef?.current?.pauseVideo?.()
        setShouldPlay(false)
      }
      else if (state === 'ended') {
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
    const handleFire = async (): Promise<void> => {
      if (!showFireLottie) {
        trackEventCleverTap(TRACK_EVENTS.FIRE_BUTTON_CLICKED, store?.AuthStore, {
          mapped_series_name: mappedSeriesName || null,
          mapped_sub_series_name: mappedSubSeriesName || null,
          shorts_name: item?.title || item?.name || null,
          hashtag: tagsData?.map?.(item => item?.name)?.join?.(',') || null,
          source: selectedTab
        })
        const response = await store.PokerTvStore.postPokerTvShortsFired(item?.id)

        if (response?.fireCount){
          setShowFireLottie(true)
          setFireCount(response?.fireCount)
        }
      }
    }

    const handleCategoryRedirect = (): void => {
      const params = {
        navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES,
        groupId,
        groupType,
        subSeriesId,
        seriesId: groupId
      }
      navigation?.replace?.('PokerTvShortsList', params)
    }

    const onPlayerReady = (): void => {
      setLoading(false)
    }

    const referShareCustomMetadata = {
      redirection_type: REDIRECTION_TYPE.SCREEN,
      redirection_url: 'PokerTvShorts',
      extra_params: JSON.stringify({
        shortsItem: item,
        groupId,
        subSeriesId,
        groupType,
        selectedTabSection: selectedTab
      })
    }

    const getBranchData = async (): Promise<void> => {
      if (!branchLinkRef.current) {
        try {
          const webUrl = item?.url
          let customControlParams
          if (webUrl) {
            customControlParams = {
              $fallback_url: webUrl,
              $desktop_url: webUrl ?? translate('inviteAndEarn.branchShareReferDesktopUrl')
            }
          }
          const branchLinkData = await generateBranchObjectLink(
            shareTemplate.shareTitle,
            shareTemplate.shareTitle,
            referShareCustomMetadata,
            translate('inviteAndEarn.branchShareReferFeature'),
            translate('inviteAndEarn.branchShareReferGenericChannel'),
            translate('inviteAndEarn.branchShareReferCampaign'),
            translate('inviteAndEarn.branchShareReferDesktopUrl'),
            '',
            customControlParams
          )
          if (branchLinkData.url) {
            branchLinkRef.current = branchLinkData.url
          }
        } catch (e) {
          Logger.log('Error', e)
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
        message: shareData.shareMessage
          .replace('__VIDEO_TITLE__', item?.title || item?.name)
          .replace('__LINK__', branchLinkRef.current || ''),
        failOnCancel: false
      }
      try {
        const response = await RNShare.open(shareOptions)
        if (response?.success) {
          trackEventCleverTap(TRACK_EVENTS.SHORTS_SHARED, store.AuthStore, {
            series_name: mappedSeriesName,
            subseries_name: mappedSubSeriesName,
            video_name: item?.title || item?.name
          })
        }
      } catch (e) {
        Logger.log(e)
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorSharing'
        })
      }
    }

    useEffect(() => {
      if (isCurrentlyVisible) {
        trackEventCleverTap(TRACK_EVENTS.SHORTS_VIEWED, store.AuthStore, {
          series_name: mappedSeriesName,
          subseries_name: mappedSubSeriesName,
          video_name: item?.title,
          shorts_name: item?.title || item?.name,
          shorts_url: item?.url,
          screen_name: 'PokerTvShorts'
        })
        postShortUserActivity(item?.id)
        playerRef?.current?.playVideo?.()
        setShouldPlay(true)
      } else if (!isCurrentlyVisible) playerRef?.current?.seekTo(0, true)
    }, [isCurrentlyVisible])

    useEffect(() => {
      const subscription = AppState.addEventListener('change', appStateChangeHandler)
      return (): void => {
        subscription.remove()
      }
    }, [])

    return (
      <Pressable disabled={loading || isBackgroudState} onPress={handlePlayPause}>
        <View pointerEvents="none">
          <YoutubeIframe
            ref={playerRef}
            play={shouldPlay}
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
          {loading && (
            <CustomView style={styles.LoaderBackground}>
              <CustomImage source={{ uri: item?.thumbnailUrl }} contentFit={'contain'} style={styles.ThumbnailImage} />
              <View style={styles.Loader}>
                <ActivityIndicator color={'white'} size="large" />
              </View>
            </CustomView>
          )}
        </View>
        {/* Fire Click Lottie */}
        {showFireLottie && (
          <CustomLottieView
            source={Lotties.PokerTvShortsFire}
            autoPlay={true}
            loop={false}
            style={fireCount >= minimumLikeCount ? styles.FireLottieWithText : styles.FireLottieWithText}
            onAnimationFinish={() => {
              setShowFireLottie(false)
            }}
          />
        )}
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
        {/* Like and Mute Button */}
        {Boolean(!loading && isCurrentlyVisible) && (
          <CustomView style={styles.FireSoundContainer}>
            {/* Fire Button */}
            <CustomPressable
              debounceDelay={500}
              hitSlop={{ bottom: 20, left: 25, right: 20, top: 20 }}
              onPress={handleFire}
              style={styles.FireButton}
            >
              <CustomImage source={getImage('poker_tv_shorts_fire')} style={styles.FireBtnStyle}/>
              {fireCount >= minimumLikeCount && (
                <CustomText style={styles.FireCountText}>{convertNumberToCommasKLC(fireCount, true, false, true, true, true)}</CustomText>
              )}
            </CustomPressable>
            {/* Mute Button */}
            <TouchableOpacity hitSlop={{ bottom: 20, left: 25, right: 20, top: 5 }} onPress={handleMute} style={styles.MuteButton}>
              <Icon size={28} color={colors.palette.greyE9E} name={mute ? 'sound-off' : 'sound-on'} />
            </TouchableOpacity>
          </CustomView>
        )}
        {/* Category Button */}
        {isVisibleOnPause && (
          <CustomView style={styles.NameTagDataContainer}>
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
            <TagsRow
              tagsData={tagsData}
              seriesName={mappedSeriesName}
              subSeriesId={subSeriesId}
              title={item?.title}
              selectedTab={selectedTab}
            />
          </CustomView>
        )}
        {/* Share Button */}
        {Boolean(!loading && isCurrentlyVisible) && (
          <CustomTouchableOpacity
            hitSlop={{ bottom: 2, left: 10, right: 10, top: 10 }}
            onPress={handleShareShorts}
            style={styles.ShareButton}
            debounceDelay={2000}
          >
            <CustomView style={styles.ShareBackgroundContainer} >
              <RadialBlackFade/>
            </CustomView>
            <Icon name="line-share" size={24} color='white' style={styles.ShareIcon}/>
          </CustomTouchableOpacity>
        )}
      </Pressable>
    )
  }
)
