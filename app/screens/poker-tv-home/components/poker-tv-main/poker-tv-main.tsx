import React, { memo, useCallback, useRef, useState } from 'react'
import { CustomPlotlineWidget, CustomView, GenericErrorLottie, HEADER_HEIGHT, ScreenHeaderBlurView } from '@components'
import { PokerTvHeaderCarousal } from '../poker-tv-header-carousal/poker-tv-header-carousal'
import { PokerTvListHeader } from '../poker-tv-list-header/poker-tv-list-header'
import { styles } from '../../poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerTvSeries } from '../poker-tv-series/poker-tv-series'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { useFocusEffect } from '@react-navigation/native'
import { FlatList, RefreshControl } from 'react-native'
import { colors } from '@theme'
import { Loader } from '../loader/loader'
import { POKER_TV_SECTION_TYPES, POKER_TV_SECTIONS, POKER_TV_TABS } from '@constants'

const ListEmptyComponent = memo(() => {
  return (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate(`pokerTv.emptyListMessage`)}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )
})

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

  const keyExtractor = (item) => `poker-tv-item-${item.id}`
  const store = useStores()
  const { pokerTvSectionData } = store.PokerTvStore

  const renderItem = useCallback(({ item, index }) => {
    const backgroundColor = index !== 0 && index % 2 === 0 ? colors.palette.black1619 : colors.transparent
    const carouselPaddingStyle = { paddingVertical: index === 0 && item?.sectionType === POKER_TV_SECTION_TYPES.carousel ? 0 : 12 }
    return (
      <>
        <CustomPlotlineWidget testID={`poker_tv_section_top_1_${item?.id}`}/>
        <CustomPlotlineWidget testID={`poker_tv_section_top_2_${item?.id}`}/>
        <CustomView style={[styles.SectionContainerStyle, { backgroundColor, ...carouselPaddingStyle }]}>
          {
            item?.sectionType === POKER_TV_SECTION_TYPES.carousel
              ? <PokerTvHeaderCarousal tab={POKER_TV_TABS.pokerTv.name} key={index} items={item?.banners} /> : <></>
          }
          {
            item?.sectionType === POKER_TV_SECTION_TYPES.series
              ? <PokerTvSeries tab={POKER_TV_TABS.pokerTv.name} item={item} /> : <></>
          }
        </CustomView>
        <CustomPlotlineWidget testID={`poker_tv_section_bottom_1_${item?.id}`}/>
        <CustomPlotlineWidget testID={`poker_tv_section_bottom_2_${item?.id}`}/>
      </>
    )
  }, [pokerTvSectionData])

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    getHomeScreenData(POKER_TV_SECTIONS.pokerTv)
    setRefreshing(false)
  }).current

  const tabFocusedToPokerTv = () => {
    trackEventCleverTap(TRACK_EVENTS.TAB_CHANGED, store.AuthStore, {
      tab_name: POKER_TV_TABS.pokerTv.name
    })
    store.PokerTvStore.setSelectedTab(POKER_TV_TABS.pokerTv.name)
  }

  useFocusEffect(
    useCallback(() => {
      (async () => {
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
          <>
            <FlatList
              refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} progressViewOffset={HEADER_HEIGHT} tintColor={colors.palette.white} />}
              data={pokerTvSectionData}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              style={styles.FlatList}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={ListEmptyComponent}
              contentContainerStyle={styles.PaddingBottom}
              ListHeaderComponent={<PokerTvListHeader testID1={`poker_tv_header_bottom_1`} testID2={`poker_tv_header_bottom_2`} />}
            />
          </>
          )
        : <Loader />
      }
      <ScreenHeaderBlurView />
    </>
  )
})
