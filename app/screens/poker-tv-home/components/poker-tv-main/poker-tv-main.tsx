import React, { useCallback, useRef, useState } from 'react'
import { CustomPlotlineWidget, CustomView, ScreenHeaderBlurView } from '@components'
import { PokerTvHeaderCarousal } from '../poker-tv-header-carousal/poker-tv-header-carousal'
import { PokerTvListHeader } from '../poker-tv-list-header/poker-tv-list-header'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { HEADER_HEIGHT } from '@constants'
import { PokerTvSeries } from '../poker-tv-series/poker-tv-series'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList, RefreshControl } from 'react-native'
import { colors } from '@theme'
import { Loader } from '../loader/loader'
import { POKER_TV_SECTION_TYPES, POKER_TV_SECTIONS, POKER_TV_TABS } from '@constants'
import { PokerTvEmptyListComponent } from '../poker-tv-empty-list-component'

export interface PokerTvMainInterface {
  route: {
    params: {
      getHomeScreenData: FunctionType
    }
  }
}

export const PokerTvMain = observer((props: PokerTvMainInterface) => {
  const { getHomeScreenData } = props.route.params
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const store = useStores()
  const { pokerTvSectionData } = store.PokerTvStore

  const keyExtractor = (item: { id: number }) => `poker-tv-item-${item.id}`

  const renderItem = useCallback(
    ({ item, index }) => {
      const backgroundColor = index !== 0 && index % 2 === 0 ? colors.palette.black1619 : colors.transparent
      const carouselPaddingStyle = { paddingVertical: index === 0 && item?.sectionType === POKER_TV_SECTION_TYPES.carousel ? 0 : 12 }
      return (
        <>
          <CustomPlotlineWidget testID={`poker_tv_section_top_1_${item?.id}`} />
          <CustomPlotlineWidget testID={`poker_tv_section_top_2_${item?.id}`} />
          <CustomView style={[styles.SectionContainerStyle, { backgroundColor, ...carouselPaddingStyle }]}>
            {(item?.sectionType === POKER_TV_SECTION_TYPES.carousel)
              ? (
                <PokerTvHeaderCarousal tab={POKER_TV_TABS.pokerTv.name} key={index} items={item?.banners} />
              )
              : null}
            {(item?.sectionType === POKER_TV_SECTION_TYPES.series)
              ? (
                <PokerTvSeries key={`poker-tv-series-${index}`} tab={POKER_TV_TABS.pokerTv.name} series={item} />
              )
              : null}
          </CustomView>
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_1_${item?.id}`} />
          <CustomPlotlineWidget testID={`poker_tv_section_bottom_2_${item?.id}`} />
        </>
      )
    },
    [pokerTvSectionData]
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getHomeScreenData(POKER_TV_SECTIONS.pokerTv)
    setRefreshing(false)
  }).current

  const tabFocusedToPokerTv = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.pokerTv.name
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.pokerTv.name)
  }

  useFocusEffect(
    useCallback(() => {
      (async (): Promise<void> => {
        !isInitialDataFetched.current && setLoading(true)
        await getHomeScreenData(POKER_TV_SECTIONS.pokerTv)
        isInitialDataFetched.current = true
        setLoading(false)
      })()
      tabFocusedToPokerTv()
    }, [])
  )

  return (
    <>
      {!isLoading
        ? (
          <FlatList
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
            data={pokerTvSectionData}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            style={styles.FlatList}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <PokerTvEmptyListComponent
                errorInfo={translate('pokerTv.noContentAvailable')}
                lottieSource={images.image_poker_tv_no_content}
              />
            }
            contentContainerStyle={styles.PaddingBottom}
            ListHeaderComponent={<PokerTvListHeader testID1={'poker_tv_header_bottom_1'} testID2={'poker_tv_header_bottom_2'} />}
          />
        )
        : (
          <Loader />
        )}
      <ScreenHeaderBlurView />
    </>
  )
})
