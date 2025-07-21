import React, { useEffect, useRef, useState } from 'react'
import { CustomView, PokerTvNetworkError } from '@components'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { PokerTvVideoListCard } from '../../../poker-tv-home/components'
import { POKER_TV_SERIES_CONTENT_TYPE } from '@constants'
import { SNACKBAR_STATUS } from '@services'
import { styles } from './poker-tv-series-group-video-listing.styles'
import { ListingLoaderScreen } from '../../../poker-tv-home/components/loader'
import { PokerTvNoContent } from '../../../poker-tv-videos-list/components'
import { ViewMoreWithFooter } from '../view-more-with-footer'
import { observer } from 'mobx-react-lite'
import { ListFilterComponent } from '../poker-tv-series-group-list-filter'

export interface Video {
  isNew?: boolean
  description: string
  hosting: string
  id: number
  percentageCompleted: number
  seriesId: number
  startingAt?: number // for live video
  subSeriesId: number
  tags: string[]
  thumbnailUrl: string
  title: string
  url: string
  videoDuration?: string
  videoDurationWatched: any
  youtubeId: string
}

export interface VideoSeriesProps {
  groupName: string
  groupType: 'category' | 'tag' | 'player'
  groupId: number
  seriesId: number
  subSeriesId: number
  section: 'poker_tv' | 'learn'
  setDefaultSubSeriesIdForShare: React.Dispatch<React.SetStateAction<number>>
}

export const VideoSeries: React.FC<VideoSeriesProps> = observer((props) => {
  const navigation = useNavigation()
  const { groupType, groupId, groupName, seriesId, subSeriesId, section, setDefaultSubSeriesIdForShare } = props

  const store = useStores()
  const { seriesSelectedFilterId = null } = store.PokerTvStore
  const isInitialDataFetched = useRef(false)
  const [isLoading, setLoading] = useState(true)
  // const [isRefreshing, setRefreshing] = useState(true)
  const [pokerTvSeriesVideosList, setPokerTvSeriesVideosList] = useState({})
  const [selectedSubSeries, setSelectedSubSeries] = useState<any>({})
  const selectedSubSeriesRef = useRef<any>(null)
  const isFilterPresent = !!selectedSubSeries?.videos?.length

  const videoData = selectedSubSeries?.videos ? (selectedSubSeries?.videos || []).slice(0, 4) : []

  const getInitialData = async () => {
    !isInitialDataFetched.current && setLoading(true)
    // SERIES V2 API.
    const response = await store.PokerTvStore?.fetchPokerTvSeriesDetailsV2(
      seriesId,
      section,
      store.AppStateStore.appLanguage,
      POKER_TV_SERIES_CONTENT_TYPE.VIDEOS,
      groupType,
      subSeriesId
    )
    // fix for initial data not set. fix this dependency on store in phase 2
    // SENSING UPCOMING ERROR RELATED TO DATA CLEAR.
    const initialSubSeries = response?.videosList?.[0]
    setPokerTvSeriesVideosList(response)
    setSelectedSubSeries(initialSubSeries)
    isInitialDataFetched.current = true
    setLoading(false)
  }

  const onFilterPress = (item) => {
    setSelectedSubSeries(item)
  }

  const onRefresh = async () => {
    // setRefreshing(true)
    selectedSubSeriesRef.current = selectedSubSeries
    await getInitialData()
    // need to set the new value, but useEffect is taking care of this
    // setRefreshing(false)
  }

  const onPressViewMore = (): void => {
    const params = {
      navigationType: 'series',
      groupType, // this is specific to handle player and tag list.
      seriesId,
      seriesTitle: groupName,
      section: section,
      tab: 'VideoSeries',
      groupId,
      subSeriesId: selectedSubSeries?.id,
      showViewLess: true
    }
    const pushAction = StackActions.push('PokerTvSeriesDetails', params)
    navigation.dispatch(pushAction)
  }

  const renderItem = ({ item }: { item: Video }) => {
    const handleOverlayPress = () => {
      if (store?.PokerTvStore?.hasInternet) {
        const params = {
          subSeriesId: selectedSubSeries?.id,
          video: { id: item?.id },
          groupId,
          groupType
        }
        const pushAction = StackActions.push('PokerTvVideoDetails', params)
        navigation.dispatch(pushAction)
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'pokerTv.errorNetworkPlayingVideoRedirect'
        })
      }
    }
    return (
      <CustomView style={styles.ItemContainer}>
        <CustomView style={styles.CardContainer}>
          <PokerTvVideoListCard
            description={item?.description}
            duration={item?.videoDuration || ''}
            isNew={!!item?.isNew}
            thumbnailUrl={item?.thumbnailUrl}
            title={item?.title}
            progress={item?.percentageCompleted}
            showProgress={true}
            onPress={handleOverlayPress}
          />
        </CustomView>
      </CustomView>
    )
  }

  useEffect(() => {
    selectedSubSeries?.id && setDefaultSubSeriesIdForShare(selectedSubSeries.id)
  }, [selectedSubSeries])

  useEffect(() => {
    getInitialData()
  }, [seriesId])

  useEffect(() => {
    const data = pokerTvSeriesVideosList?.videosList || []
    if (data?.length) {
      // done to prevent the re-initialization of filter
      const selectedCachedFilter = data?.find((item) => item?.id === selectedSubSeriesRef.current?.id)
      const selectedChildFilter = data?.find((item) => item?.id === seriesSelectedFilterId)
      const selected = data?.find((item) => item?.id === subSeriesId)
      setSelectedSubSeries(selectedChildFilter || selectedCachedFilter || selected || data?.[0])
      // setSelectedSubSeries( selectedCachedFilter || selected || data?.[0])
      selectedSubSeriesRef.current = null
    }
  }, [pokerTvSeriesVideosList, seriesSelectedFilterId])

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
                  data={pokerTvSeriesVideosList?.videosList || []}
                  selectedSubSeries={selectedSubSeries}
                />
              )}
              <CustomView style={isFilterPresent ? styles.ListPaddingTopOffeset : {}}>
                {videoData.map((item: Video) => (
                  <CustomView key={`${item?.id}`} style={styles.VideoList}>
                    {renderItem({ item })}
                  </CustomView>
                ))}
              </CustomView>
              <ViewMoreWithFooter
                onViewMore={onPressViewMore}
                showViewMore={selectedSubSeries?.videos?.length > 4}
              />
            </CustomView>
          )}
    </CustomView>
  )
})
