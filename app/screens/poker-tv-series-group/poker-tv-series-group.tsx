import React, { useEffect, useRef, useState } from 'react'
import { CustomText, CustomView, PokerTvNetworkError, ReanimatedScrollView, ScreenHeader } from '@components'
import { styles, HEADER_CAROUSEL_HEIGHT, HEADER_CONTENT_HEIGHT } from './poker-tv-series-group.styles'
import { AUTOPAUSE_VIDEO_OFFSET, POKER_TV_SERIES_LISTING_TABS, POKER_TV_TABS } from '@constants'
import {
  PokerTvSeriesGroupTopBanner,
  TabBarTabs,
  TabItem,
  PokerTvSeriesGroupTabScreens,
  SubseriesModalComponent,
  FooterComponent
} from './components'
import { useStores } from '@models'
import { Logger } from '@services'
import { PokerTvError } from '../poker-tv-home/components'
import { ExpoAudioPlayer, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ListingGroupLoader } from '../poker-tv-home/components/loader'
import { observer } from 'mobx-react-lite'
import Animated, {
  runOnJS,
  interpolate,
  interpolateColor,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated'
import { palette } from '@theme'
import { translate } from '@translate'

interface PokerTvSeriesGroupProps {
  route: {
    params: {
      groupId: number
      title: string
      from: 'poker_tv' | 'learn'
      groupType?: 'category' | 'player' | 'tag'
      tab: 'ShortsSeries' | 'VideosSeries'
      defaultSeriesId?: number
      defaultSubSeriesId?: number
    }
  }
}

const PokerTVSeriesGroupTitle: React.FC<{ title: string; scrollY: SharedValue<number> }> = (props) => {
  const { title = '' } = props
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(props.scrollY?.value, [0, HEADER_CAROUSEL_HEIGHT, HEADER_CONTENT_HEIGHT], [0, 0, 1])
  }))
  return (
    <Animated.View style={style}>
      <CustomText style={styles.Title}>{title}</CustomText>
    </Animated.View>
  )
}
const tabs: TabItem[] = [
  { name: POKER_TV_SERIES_LISTING_TABS.videos.name, label: POKER_TV_SERIES_LISTING_TABS.videos.label },
  { name: POKER_TV_SERIES_LISTING_TABS.shorts.name, label: POKER_TV_SERIES_LISTING_TABS.shorts.label }
]
export const PokerTvSeriesGroup: React.FC<PokerTvSeriesGroupProps> = observer((props) => {
  const { groupId, title = '', groupType = 'category', from = 'poker_tv', tab = 'VideosSeries', defaultSeriesId, defaultSubSeriesId } = props.route.params || {}

  const store = useStores()
  const {
    fetchPokerTvSeriesGroupData,
    setSeriesSelectedFilterId,
    setSeriesSelectedFilterTabName,
    seriesSelectedFilterTabName
  } = store.PokerTvStore
  const [selectedTab, setSelectedTab] = useState(tabs[0])
  const [isSubseriesModalVisible, setIsSubseriesModalVisible] = useState<boolean>(false)
  const [groupData, setGroupData] = useState<null | ObjectType>(null)
  const [isLoading, setisLoading] = useState(true)
  const [seriesId, setSeriesId] = useState<number|null>(null)
  const [subSeriesId, setSubSeriesId] = useState<number|null>(null)
  const [selectedSeries, setSelectedSeries] = useState<null | ObjectType>(null)
  const [shouldAutoPause, setShouldAutoPause] = useState(false)
  const [defaultSubSeriesIdForShare, setDefaultSubSeriesIdForShare] = useState(defaultSubSeriesId as number)
  const scrollY = useSharedValue(0)
  const prevScrollY = useSharedValue(0)
  const tabSelectedIndex = tabs.findIndex((i) => selectedTab.name === i.name)

  const onScroll = useAnimatedScrollHandler({
    onScroll: (ev) => {
      scrollY.value = ev.contentOffset.y
      if (scrollY.value > AUTOPAUSE_VIDEO_OFFSET && prevScrollY.value < AUTOPAUSE_VIDEO_OFFSET) {
        runOnJS(setShouldAutoPause)(true)
      } else if (scrollY.value < AUTOPAUSE_VIDEO_OFFSET && prevScrollY.value > AUTOPAUSE_VIDEO_OFFSET) {
        runOnJS(setShouldAutoPause)(false)
      }
      prevScrollY.value = scrollY.value
    }
  })

  const animatedHeaderBackgroundStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      scrollY.value,
      [0, HEADER_CAROUSEL_HEIGHT, HEADER_CONTENT_HEIGHT],
      ['transparent', 'transparent', palette.black00]
    )
  }))

  const hideSubseriesModal = (): void => {
    setIsSubseriesModalVisible(false)
  }

  const updateIdsFromData = (data: ObjectType, index: number): void => {
    if (groupType === 'player' || groupType === 'tag') {
      setSeriesId(data?.id as number)
      /** NOTE: default subseries id will only come from deeplink */
      setSubSeriesId(defaultSubSeriesId || data?.id as number)
      return
    }

    const selectedSeries = data?.series?.[index || 0]
    if (!selectedSeries) {
      return
    }

    setSelectedSeries(selectedSeries) // for header
    setSeriesId(selectedSeries?.id as number)
    /** NOTE: default subseries id will only come from deeplink */
    setSubSeriesId(defaultSubSeriesId || selectedSeries?.subSeriesId as number)
  }

  const initialSetup = (): void => {
    store.PokerTvStore.setSelectedTab(from === 'learn' ? POKER_TV_TABS.learn.name : POKER_TV_TABS.pokerTv.name)
  }

  const fetchData = async (): Promise<void> => {
    try {
      setisLoading(true)
      const tabParam = from === 'learn' ? 'learn' : 'poker-tv'
      const response = await fetchPokerTvSeriesGroupData(groupId, groupType, tabParam, store.AppStateStore.appLanguage)

      // setting default based on defaultSeriesId passed on navigation
      const defaultSeriesIndex = Math.max(0, response?.series?.findIndex?.(item => item.id === defaultSeriesId))
      updateIdsFromData(response, defaultSeriesIndex)

      // setting default tab based on video/series counts
      const goToTab = (tab === 'ShortsSeries' || response?.videoCount === 0) && response?.shortCount !== 0 ? 'ShortsSeries' : 'VideosSeries'
      const selectedTab = tabs.find(item => item.name === goToTab) || tabs[0]
      setSelectedTab(selectedTab)

      setGroupData(response)
      setisLoading(false)
    } catch (e) {
      setisLoading(false)
      Logger.log('[poker-tv] [series-group] - fetchData:', JSON.stringify(e))
      !store?.PokerTvStore?.hasInternet && Logger.log('[poker-tv] [series-group] - fetchData: internet not connected')
    }
  }

  const reloadData = (): void => {
    setisLoading(true)
    fetchData()
  }

  const stopAppLaunchSound = async (): Promise<void> => {
    try {
      await ExpoAudioPlayer.pauseAllSounds()
    } catch (e) {
      Logger.log('Error in stopping audio', JSON.stringify(e))
    }
  }

  const onPressTabs = (i: number): void => {
    setSelectedTab(tabs[i])
  }

  const clearSelectedSubSeriesStored = (): void => {
    setSeriesSelectedFilterId(null)
  }

  const clearSelectedFilterTabNameStored = useRef((): void => {
    setSeriesSelectedFilterTabName(null)
  }).current

  const handleSubSeriesSelectionModal = (index): void => {
    hideSubseriesModal()
    updateIdsFromData(groupData as ObjectType, index)
    const focusedSubSeries = groupData?.series && groupData?.series?.[index]
    focusedSubSeries &&
      trackEventCleverTap(TRACK_EVENTS.SERIES_DROPDOWN_CLICKED, store.AuthStore, {
        series_name: focusedSubSeries?.title || '',
        series_id: focusedSubSeries?.id || ''
      })
  }

  useEffect(() => {
    if (seriesSelectedFilterTabName && groupData?.id) {
      // Note: groupData?.id check ensures, that this effect only works when this screen is backnavigated.
      const selectedSeries = tabs.find(item => item.name === seriesSelectedFilterTabName) || tabs[0]
      setSelectedTab(selectedSeries)
      clearSelectedFilterTabNameStored()
    }
  }, [seriesSelectedFilterTabName])

  useEffect(() => {
    initialSetup()
    fetchData()
    store.AudioPlayerStore.setPlayHomeLaunchSound(false)
    stopAppLaunchSound()
    return (): void => {
      clearSelectedSubSeriesStored()
      clearSelectedFilterTabNameStored()
      scrollY.value = 0
    }
  }, [groupId, title, groupType])

  if (!groupId) {
    return <PokerTvError />
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      {isLoading
        ? (
          <ListingGroupLoader />
        )
        : !groupData?.id
          ? (
            store?.PokerTvStore?.hasInternet
              ? (
                <PokerTvError buttonTitle={translate('pokerTv.reload')} onPress={reloadData} showHeader={true} />
              )
              : (
                <PokerTvNetworkError onRetry={reloadData} />
              )
          )
          : (
            <>
              {seriesId && subSeriesId
                ? (
                  <CustomView style={styles.ScreenContainer}>
                    <ReanimatedScrollView onScroll={onScroll} style={styles.ScreenContainer} contentContainerStyle={styles.ContentContainerStyle}>
                      <PokerTvSeriesGroupTopBanner
                        setIsSubseriesModalVisible={setIsSubseriesModalVisible}
                        title={String(groupData?.name) || title}
                        groupId={Number(groupData?.id) || groupId}
                        defaultSubSeriesId={defaultSubSeriesIdForShare}
                        tab={selectedTab.name}
                        groupData={groupData}
                        groupType={groupType}
                        selectedSeries={selectedSeries}
                        shouldAutoPause={shouldAutoPause}
                        hasLiked={groupData?.hasLiked}
                        totalLikeCount={groupData?.likeCount}
                        fallbackShareLink={groupData?.url}
                      />
                      <CustomView>
                        <TabBarTabs groupType={groupType} tabs={tabs} onPressTab={onPressTabs} selectedIndex={tabSelectedIndex} />
                        <PokerTvSeriesGroupTabScreens
                          setDefaultSubSeriesIdForShare={setDefaultSubSeriesIdForShare}
                          tabName={selectedTab.name}
                          groupName={String(groupData?.name) || title}
                          groupId={groupId}
                          groupType={groupType}
                          section={from}
                          seriesId={seriesId}
                          subSeriesId={subSeriesId}
                        />
                      </CustomView>
                      <FooterComponent from={from} groupData={groupData} groupType={groupType} groupId={groupId} />
                    </ReanimatedScrollView>
                    <Animated.View style={[styles.InititalHeaderStyles, animatedHeaderBackgroundStyle]}>
                      <ScreenHeader
                        centerComponent={<PokerTVSeriesGroupTitle scrollY={scrollY} title={String(groupData?.name) || title} />}
                        containerStyle={styles.ScreenHeaderContainerStyles}
                      />
                    </Animated.View>
                  </CustomView>
                )
                : (
                  <PokerTvError />
                )}
            </>
          )}
      {!!groupData?.id && (
        <SubseriesModalComponent
          isVisible={isSubseriesModalVisible}
          hideModal={hideSubseriesModal}
          selectedSubseries={selectedSeries as ObjectType}
          setSelectedSubseries={handleSubSeriesSelectionModal}
          data={groupData}
        />
      )}
    </CustomView>
  )
})
