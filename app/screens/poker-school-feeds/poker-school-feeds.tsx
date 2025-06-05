import React, { FunctionComponent, useEffect, useRef, useState, JSX } from 'react'
import { View, FlatList, RefreshControl } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, StatusBar, CustomYoutubeIframe, FilterButtonsMultiple, GenericErrorLottie, HeaderAddCashButton, CustomTouchableOpacity, CustomText } from '@components'
import { images, trackPokerSchoolEvent, randomNumberGenerator, TRACK_EVENTS, trackCustomBranchEvent, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import { styles } from './poker-school-feeds.style'

const screenId = 'PokerSchoolFeeds'

export const PokerSchoolFeeds: FunctionComponent<React.PropsWithChildren<object>> = observer(() => {
  const isFocused = useIsFocused()
  const store = useStores()
  const navigation = useNavigation()
  const { avatarImage, avatarExternalImage, activeAvatar } = store.AuthStore

  const [isLoading, setIsLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [onVideoError, setOnVideoError] = useState(false)
  const randomNumberRef = useRef(randomNumberGenerator())

  const { filteredFeeds, feedFilters } = store.PokerSchoolStore.Feeds

  const fetchData = async (): Promise<void> => {
    setIsLoading(true)
    await store.PokerSchoolStore.Feeds.fetchFeeds()
    setIsLoading(false)
  }

  useEffect(() => {
    if (isFocused) {
      store.PokerSchoolStore.Courses.resetCourseFilters()
      if (filteredFeeds.length === 0) {
        (async (): Promise<void> => {
          await fetchData()
        })()
      }
    }
  }, [isFocused])

  const onRefresh = async (): Promise<void> => {
    setRefreshing(true)
    await store.PokerSchoolStore.Feeds.fetchFeeds()
    setRefreshing(false)
  }

  const getDataFilter = (selectedFilter): void => {
    store.PokerSchoolStore.Feeds.getFilteredFeeds(selectedFilter)
  }

  const onChange = (event, index, item): void => {
    if (event === 'playing') {
      setPlaying(index)
      trackEventCleverTap(TRACK_EVENTS.VIDEO_CLICKED, { video_source: screenId, videoId: item.feedId, videoTitle: item.title }, true)
      trackCustomBranchEvent(TRACK_EVENTS.VIDEO_CLICKED, { video_source: screenId, videoId: item.feedId, videoTitle: item.title })
    } else if (event === 'ended') {
      setPlaying(null)
    }
  }

  const onErrorCustom = (): void => {
    setOnVideoError(true)
  }

  const onVideoReload = async (): Promise<void> => {
    await fetchData()
    setOnVideoError(false)
  }

  const onVideoErrorComponent = (): JSX.Element => (
    <GenericErrorLottie
      detail={translate('pokerSchoolEmptyMessage.noVideoAvailable')}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={false}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )

  const renderFeeds = ({ item, index }): JSX.Element => {
    const onVideoCustomFeedsEvent = ({ eventElapsedSec, videoDurationPercentage }) => {
      if (Math.round(videoDurationPercentage * 100) === eventElapsedSec) {
        trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_100, store.AuthStore, {
          video_source: screenId,
          videoId: item.feedId
        })
      } else if (Math.round(videoDurationPercentage * 75) === eventElapsedSec) {
        trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_75, store.AuthStore, {
          video_source: screenId,
          videoId: item.feedId
        })
      } else if (Math.round(videoDurationPercentage * 50) === eventElapsedSec) {
        trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_50, store.AuthStore, {
          video_source: screenId,
          videoId: item.feedId
        })
      } else if (Math.round(videoDurationPercentage * 25) === eventElapsedSec) {
        trackPokerSchoolEvent(TRACK_EVENTS.VIDEO_VIEW_25, store.AuthStore, {
          video_source: screenId,
          videoId: item.feedId
        })
      }
    }
    return (
      <View style={styles.Container}>
        <View style={styles.IframeContainer}>
          <CustomYoutubeIframe
            videoId={item.videoId}
            title={screenId}
            onChangeStateCustom={(event) => onChange(event, index, item)}
            play={index === playing}
            onErrorCustom = {onErrorCustom}
            onVideoProgress={onVideoCustomFeedsEvent}
          />
        </View>

        <View style={styles.DescriptionContainer}>
          <CustomText numberOfLines={2} lineBreakMode={'tail'}>{item.title}</CustomText>
        </View>
      </View>
    )
  }

  const listEmptyComponent = (): JSX.Element => (
    <GenericErrorLottie
      detail={translate('pokerSchoolEmptyMessage.noDataFound')}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
    />
  )

  const getRightComponent = (): JSX.Element => (
    <CustomTouchableOpacity style={styles.HeaderRightComponentContainer} onPress={() => navigation.navigate('Cashier')}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>

      <ScreenHeader
        rightComponent={getRightComponent()}
        avatarImage={avatarImage}
        activeAvatar={activeAvatar}
        avatarExternalImage={avatarExternalImage}
        showUsername={false}
        leftContainerStyle={styles.LeftContainerLarge}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {filteredFeeds?.length > 0 &&
      <FilterButtonsMultiple filters={feedFilters} style={styles.Filter} setDataFilter={getDataFilter} reloading={refreshing} focused={isFocused} onFilterSelected={() => trackPokerSchoolEvent(TRACK_EVENTS.FEEDS_FILTER_CLICKED, store.AuthStore)}/>}
      {isLoading
        ? <LoadProgress visible={true} containerStyle={styles.AbsoluteLoader}/>
        : onVideoError
          ? <View style={styles.AbsoluteLoader}>{onVideoErrorComponent()}</View>
          : <FlatList
            keyExtractor={(item, index) => String(index)}
            data={filteredFeeds}
            renderItem={renderFeeds}
            contentContainerStyle={styles.ContentContainer}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            ListEmptyComponent={listEmptyComponent}
          />}
    </View>
  )
})
