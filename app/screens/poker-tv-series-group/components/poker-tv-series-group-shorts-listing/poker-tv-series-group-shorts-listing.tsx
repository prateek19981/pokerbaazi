import React, { useCallback, useEffect, useRef, useState } from 'react'
import { CustomView, PokerTvNetworkError } from '@components'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { PokerTvShortsListCard } from '../../../poker-tv-home/components'
import { POKER_TV_SERIES_CONTENT_TYPE } from '@constants'
import { styles } from './poker-tv-series-group-shorts-listing.styles'
import { ListingLoaderScreen } from '../../../poker-tv-home/components/loader'
import { PokerTvNoContent } from '../../../poker-tv-videos-list/components'
import { ListFilterComponent } from '../poker-tv-series-group-list-filter'
import { ViewMoreWithFooter } from '../view-more-with-footer'
import { observer } from 'mobx-react-lite'

export interface ShortsSeriesProps {
  groupType: 'category' | 'tag' | 'player'
  groupName: string
  groupId: number
  seriesId: number
  subSeriesId: number
  section: 'poker_tv' | 'learn'
  setDefaultSubSeriesIdForShare: React.Dispatch<React.SetStateAction<number>>
}

export const ShortsSeries: React.FC<ShortsSeriesProps> = observer((props) => {
  const navigation = useNavigation()
  const { groupType, groupId, seriesId, subSeriesId, section, groupName, setDefaultSubSeriesIdForShare } = props

  const store = useStores()
  const { seriesSelectedFilterId = null } = store.PokerTvStore
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  const [pokerTvSeriesShortsList, setPokerTvSeriesShortsList] = useState({})
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)
  const isFilterPresent = !!selectedSubSeries?.shorts?.length

  const videoData = selectedSubSeries?.shorts ? (selectedSubSeries?.shorts || []).slice(0, 4) : []

  const getInitialData = async () => {
    !isInitialDataFetched.current && setLoading(true)
    const response = await store.PokerTvStore?.fetchPokerTvSeriesDetailsV2(
      seriesId,
      section,
      store.AppStateStore.appLanguage,
      POKER_TV_SERIES_CONTENT_TYPE.SHORTS,
      groupType,
      subSeriesId
    )
    const initialSubSeries = response?.shortsList?.[0]
    setPokerTvSeriesShortsList(response)
    setSelectedSubSeries(initialSubSeries)

    isInitialDataFetched.current = true
    setLoading(false)
  }

  const onFilterPress = (item) => {
    setSelectedSubSeries(item)
  }

  const onRefresh = async () => {
    selectedSubSeriesRef.current = selectedSubSeries
    await getInitialData()
  }

  const onPressShortsItem = useCallback(
    (item) => {
      navigation.dispatch(StackActions.push('PokerTvShorts', {
        shortsItem: item,
        groupType: groupType,
        groupId: groupId,
        subSeriesId: selectedSubSeries?.id,
        subSeriesName: selectedSubSeries?.title,
        seriesName: pokerTvSeriesShortsList?.title
      }))
    },
    [selectedSubSeries]
  )

  const onPressViewMore = () => {
    const params = {
      navigationType: 'series',
      tab: 'ShortsSeries',
      groupType, // this is specific to handle player and tag list.
      groupId,
      seriesId,
      seriesTitle: groupName,
      section: section,
      subSeriesId: selectedSubSeries?.id,
      showViewLess: true
    }
    const pushAction = StackActions.push('PokerTvSeriesDetails', params)
    navigation.dispatch(pushAction)
  }

  const renderItem = useCallback(
    (item) => <PokerTvShortsListCard key={item.id} shortsData={item} onPress={() => onPressShortsItem(item)} isFromNpsHome={false} />,
    [selectedSubSeries?.shorts, onPressShortsItem]
  )

  useEffect(() => {
    selectedSubSeries?.id && setDefaultSubSeriesIdForShare(selectedSubSeries?.id)
  }, [selectedSubSeries])

  useEffect(() => {
    getInitialData()
  }, [seriesId])

  useEffect(() => {
    const data = pokerTvSeriesShortsList?.shortsList || []
    if (data?.length) {
      // done to prevent the re-initialization of filter
      const selectedCachedFilter = data?.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selectedChildFilter = data?.find((item) => item?.id === seriesSelectedFilterId)
      const selected = data?.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries(selectedChildFilter || selectedCachedFilter || selected || data?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesShortsList, seriesSelectedFilterId])

  if (isInitialDataFetched.current && !store?.PokerTvStore?.hasInternet && !videoData?.length) {
    return (
      <PokerTvNetworkError
        onRetry={onRefresh}
        showHeader={false}
        isFlex={true}
        style={styles.MinHeightContainer}
      />
    )
  }

  return (
    <CustomView style={styles.Container}>
      {isLoading
        ? (
          <ListingLoaderScreen isGroup={true} />
        )
        : !videoData?.length
          ? (
            <PokerTvNoContent />
          )
          : (
            <CustomView style={styles.ListContainer}>
              {isFilterPresent && (
                <ListFilterComponent
                  onFilterPress={onFilterPress}
                  data={pokerTvSeriesShortsList?.shortsList || []}
                  selectedSubSeries={selectedSubSeries}
                />
              )}

              <CustomView style={styles.ShortsContainer}>
                {videoData.map((item, index) => (
                  <CustomView key={item.id || index}>{renderItem(item)}</CustomView>
                ))}
                <CustomView style={styles.ViewMoreCentered}>
                  <ViewMoreWithFooter showViewMore={selectedSubSeries?.shorts?.length > 4} onViewMore={onPressViewMore} />
                </CustomView>
              </CustomView>
            </CustomView>
          )}
    </CustomView>
  )
})
