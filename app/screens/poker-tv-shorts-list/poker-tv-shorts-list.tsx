import React, { useCallback, useRef, useState, useEffect } from 'react'
import { CollapsibleText, CustomFlatList, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { styles } from './poker-tv-shorts-list.styles'
import { PokerTvShortsThumbnail } from './components/poker-tv-shorts-thumbnail'
import { RefreshControl, ViewStyle } from 'react-native'
import { POKER_TV_SECTIONS, POKER_TV_SERIES_CONTENT_TYPE, POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { PokerTvFilterRow } from '../poker-tv-series-details/components'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'
import { HEADER_HEIGHT } from '@constants'

import { PokerTvEmptyListComponent } from '../poker-tv-home/components'

interface PokerTvSeriesInterface {
  route: {
    params: {
      getSeriesData?: FunctionType
      seriesId?: number
      subSeriesId?: number
      navigationType?: POKER_TV_SERIES_NAVIGATION_TYPE
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
}

export const PokerTvShortsList = observer((props: PokerTvSeriesInterface) => {
  const navigation = useNavigation()
  const { showHeader = true, listStyle } = props
  const store = useStores()
  const { pokerTvSeriesShortsList } = store.PokerTvStore
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const { getSeriesData, seriesId, subSeriesId, navigationType } = props.route.params

  useFocusEffect(
    useCallback(() => {
      (async () => {
        !isInitialDataFetched.current && setLoading(true)
        if (navigationType === POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES) {
          const response = await store.PokerTvStore?.fetchSubSeriesData(
            subSeriesId,
            'sub_series',
            store.AppStateStore.appLanguage,
            store.PokerTvStore?.selectedTab
          )
          setSelectedSubSeries(response)
        } else {
          await getSeriesData(seriesId, POKER_TV_SECTIONS.pokerTv, POKER_TV_SERIES_CONTENT_TYPE.SHORTS)
        }
        isInitialDataFetched.current = true
        setLoading(false)
      })()
    }, [])
  )

  useEffect(() => {
    const selected = pokerTvSeriesShortsList?.shortsList?.find((item) => item?.id === subSeriesId)
    setSelectedSubSeries(selected || pokerTvSeriesShortsList?.shortsList?.[0])
  }, [pokerTvSeriesShortsList])

  const onFilterPress = (item) => {
    setSelectedSubSeries(item)
  }

  const onPressShortsItem = useCallback(
    (item) => {
      navigation.navigate('PokerTvShorts', {
        shortsItem: item,
        subSeriesId: selectedSubSeries?.id,
        subSeriesName: selectedSubSeries?.title,
        seriesName: pokerTvSeriesShortsList?.title
      })
    },
    [selectedSubSeries]
  )

  const renderItem = useCallback(
    ({ item }) => <PokerTvShortsThumbnail key={item.id} shortsData={item} onPress={() => onPressShortsItem(item)} />,
    [selectedSubSeries?.shorts, onPressShortsItem]
  )

  const ListHeaderComponent = () => (
    <CustomView style={styles.DescriptionContainer}>
      {navigationType !== POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES && (
        <PokerTvFilterRow
          selectedSubSeriesId={selectedSubSeries?.id}
          filterData={pokerTvSeriesShortsList?.shortsList}
          onFilterPress={onFilterPress}
        />
      )}
      <CollapsibleText
        numberOfLines={5}
        expandButtonText={'Read More'}
        collapseButtonText={'Read Less'}
        textStyle={styles.DescriptionStyle}
        text={selectedSubSeries?.description}
        collapseButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
        expandButtonTextStyle={{ ...styles.DescriptionStyle, ...styles.ReadMoreStyle }}
      />
    </CustomView>
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getSeriesData(seriesId, POKER_TV_SECTIONS.pokerTv, POKER_TV_SERIES_CONTENT_TYPE.SHORTS)
    setRefreshing(false)
  }).current

  return (
    <CustomView style={styles.Container}>
      {showHeader && <ScreenHeader title={selectedSubSeries?.title} containerStyle={styles.HeaderContainerStyle} isModal={false} />}
      {isLoading
        ? (
          <LoadProgress />
        )
        : (
          <CustomFlatList
            numColumns={3}
            ListHeaderComponent={ListHeaderComponent}
            contentContainerStyle={styles.ListContentContainer}
            data={selectedSubSeries?.shorts}
            columnWrapperStyle={styles.ListContainer}
            renderItem={renderItem}
            style={listStyle}
            ListEmptyComponent={
              <PokerTvEmptyListComponent
                lottieSource={images.image_poker_tv_no_content}
                errorInfo={translate('pokerTv.noContentAvailable')}
              />
            }
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
          />
        )}
    </CustomView>
  )
})
