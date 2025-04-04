import React, { useEffect, useState } from 'react'
import { CustomText, CustomView, PokerTvNetworkError, ReanimatedScrollView, ScreenHeader } from '@components'
import { styles, HEADER_CAROUSEL_HEIGHT, HEADER_CONTENT_HEIGHT } from './poker-tv-series-group.styles'
import { AUTOPAUSE_VIDEO_OFFSET, CARD_LAYOUT_TYPE, POKER_TV_SERIES_LISTING_TABS, POKER_TV_TABS } from '@constants'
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
import * as Loader from '../poker-tv-home/components/loader/loader'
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

interface PokerTvSeriesGroupProps {
  route: {
    params: {
      groupId: number
      title: string
      from: 'poker_tv' | 'learn'
      groupType?: 'category' | 'player' | 'tag'
      tab: 'ShortsSeries' | 'VideosSeries'
    }
  }
}
interface Route {
  params: {
    tab: 'ShortsSeries' | 'VideosSeries'
    seriesId: number
    subSeriesId: number
    sectionType: 'poker_tv' | 'learn'
    cardLayout?: CARD_LAYOUT_TYPE
    seriesTitle?: string
    setScrollY?: (n: number) => void
    FooterComponent: React.FC
    groupType: 'category' | 'player' | 'tag'
    groupId: number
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
  { name: POKER_TV_SERIES_LISTING_TABS.shorts.name, label: POKER_TV_SERIES_LISTING_TABS.shorts.label },
]

export const PokerTvSeriesGroup: React.FC<PokerTvSeriesGroupProps> = observer((props) => {
  const params = props.route.params || {}
  Logger.log(`[poker_tv] : ${JSON.stringify(params)}`)

  const [selectedTab, setSelectedTab] = useState(tabs[0])
  const { groupId, title = '', groupType = 'category', from = 'poker_tv', tab = 'VideosSeries' } = params
  const store = useStores()

  const [isSubseriesModalVisible, setIsSubseriesModalVisible] = useState<boolean>(false)
  const [groupData, setGroupData] = useState<null | ObjectType>(null)
  const [isLoading, setisLoading] = useState(true)
  const [route, setRoute] = useState<null | Route>(null)
  const [selectedSeries, setSelectedSeries] = useState<null | ObjectType>(null)
  const [shouldAutoPause, setShouldAutoPause] = useState(false)
  const scrollY = useSharedValue(0)
  const prevScrollY = useSharedValue(0)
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

  const tabSelectedIndex = tabs.findIndex((i) => selectedTab.name === i.name)
  const hideSubseriesModal = (): void => {
    setIsSubseriesModalVisible(false)
  }

  const updateRoute = (data: ObjectType, index: number): void => {
    /** default redirection is to videos of videoseries, it changes if either the tab was passed or videos count was 0*/
    const goToTab = (tab === 'ShortsSeries' || data.videoCount === 0) && data.shortCount !== 0 ? 'ShortsSeries' : 'VideosSeries'
    if (groupType === 'player' || groupType === 'tag') {
      setRoute({
        params: {
          tab: goToTab,
          seriesId: data?.id as number,
          subSeriesId: data?.id as number,
          seriesTitle: data?.name as string,
          sectionType: from,
          groupId,
          groupType,
          cardLayout: CARD_LAYOUT_TYPE.TINY_THUMBNAIL,
          setScrollY: () => {},
          FooterComponent: () => <FooterComponent from={from} groupData={data} groupType={groupType} />
        }
      })
    } else {
      const selectedSeries = data?.series?.[index || 0]
      if (!selectedSeries) {
        return
      }
      setSelectedSeries(selectedSeries) // for header
      setRoute({
        params: {
          tab: goToTab,
          seriesId: selectedSeries?.id,
          subSeriesId: selectedSeries?.subSeriesId,
          sectionType: from,
          seriesTitle: data?.name as string,
          groupType,
          groupId,
          cardLayout: CARD_LAYOUT_TYPE.TINY_THUMBNAIL,
          setScrollY: () => {},
          FooterComponent: () => <FooterComponent from={from} groupData={data} groupType={groupType} />
        }
      })
    }
  }

  const fetchData = async (): Promise<void> => {
    try {
      setisLoading(true)
      const tabParam = from === 'learn' ? 'learn' : 'poker-tv'
      const response = await store.PokerTvStore.fetchPokerTvSeriesGroupData(groupId, groupType, tabParam, store.AppStateStore.appLanguage)
      updateRoute(response, 0)
      // setting default tab based on video/series counts
      const goToTab = (tab === 'ShortsSeries' || response?.videoCount === 0) && response?.shortCount !== 0 ? 'ShortsSeries' : 'VideosSeries'
      const selectedTab = tabs.find(item => item.name === goToTab) || tabs[0]
      setSelectedTab(selectedTab)

      setGroupData(response)
      setisLoading(false)
    } catch (e) {
      setisLoading(false)
      Logger.log('[poker-tv] [series-group] - fetchData:', JSON.stringify(e))
      !store.isLobbyConnected && Logger.log('[poker-tv] [series-group] - fetchData: internet not connected')
    }
  }

  const stopAppLaunchSound = async () => {
    await ExpoAudioPlayer.stop()
    await ExpoAudioPlayer.stopAllLocalSounds()
  }
  const initialSetup = (): void => {
    // setScrollY(0)
    store.PokerTvStore.setSelectedTab(from === 'learn' ? POKER_TV_TABS.learn.name : POKER_TV_TABS.pokerTv.name)
  }

  const onPressTabs = (i: number): void => {
    setSelectedTab(tabs[i])
  }

  const clearSelectedSubSeriesStored = () => {
    store.PokerTvStore.setSeriesSelectedFilterId(null)
  }

  useEffect(() => {
    initialSetup()
    fetchData()
    store.AudioPlayerStore.setPlayHomeLaunchSound(false)
    stopAppLaunchSound()
    return () => {
      clearSelectedSubSeriesStored()
      scrollY.value = 0
    }
  }, [groupId, title, groupType])

  if (!groupId) {
    return <PokerTvError />
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      {isLoading ? (
        <Loader.ListingGroupLoader />
      ) : !groupData?.id ? (
        !store.isLobbyConnected ? (
          <PokerTvNetworkError isFlex={false} onRetry={fetchData} />
        ) : (
          <PokerTvError />
        )
      ) : (
        <>
          {route?.params?.seriesId ? (
            <CustomView style={styles.ScreenContainer}>
              <ReanimatedScrollView onScroll={onScroll} style={styles.ScreenContainer} contentContainerStyle={styles.ContentContainerStyle}>
                <PokerTvSeriesGroupTopBanner
                  setIsSubseriesModalVisible={setIsSubseriesModalVisible}
                  title={String(groupData?.name) || title}
                  groupId={Number(groupData?.id) || groupId}
                  groupData={groupData}
                  groupType={groupType}
                  selectedSeries={selectedSeries}
                  updateRoute={updateRoute}
                  shouldAutoPause={shouldAutoPause}
                />
                <CustomView>
                  <TabBarTabs groupType={groupType} tabs={tabs} onPressTab={onPressTabs} selectedIndex={tabSelectedIndex} />
                  <PokerTvSeriesGroupTabScreens
                    tabName={selectedTab.name}
                    groupName={String(groupData?.name) || title}
                    groupId={groupId}
                    groupType={groupType}
                    section={from}
                    seriesId={route?.params?.seriesId}
                    subSeriesId={route?.params?.subSeriesId}
                  />
                </CustomView>
                <FooterComponent from={from} groupData={groupData} groupType={groupType} />
              </ReanimatedScrollView>
              <Animated.View style={[styles.InititalHeaderStyles, animatedHeaderBackgroundStyle]}>
                <ScreenHeader
                  centerComponent={<PokerTVSeriesGroupTitle scrollY={scrollY} title={String(groupData?.name) || title} />}
                  containerStyle={styles.ScreenHeaderContainerStyles}
                />
              </Animated.View>
            </CustomView>
          ) : (
            <PokerTvError />
          )}
        </>
      )}
      {!!groupData?.id && (
        <SubseriesModalComponent
          isVisible={isSubseriesModalVisible}
          hideModal={hideSubseriesModal}
          selectedSubseries={selectedSeries as ObjectType}
          setSelectedSubseries={(index) => {
            hideSubseriesModal()
            updateRoute(groupData as ObjectType, index)
            const focusedSubSeries = groupData?.series && groupData?.series?.[index]
            focusedSubSeries &&
              trackEventCleverTap(TRACK_EVENTS.SERIES_DROPDOWN_CLICKED, store.AuthStore, {
                series_name: focusedSubSeries?.title || '',
                series_id: focusedSubSeries?.id || ''
              })
          }}
          data={groupData}
        />
      )}
    </CustomView>
  )
})
