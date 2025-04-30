import React, { FC, useState, useRef, useEffect, memo } from 'react'
import { ActivityIndicator, FlatList, ListRenderItem, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFlatList, CustomText, CustomTouchableOpacity, CustomView, Icon, PokerTvNetworkError, ScreenHeader } from '@components'
import { useStores } from '@models'
import { palette, useTheme } from '@theme'
import * as Loader from './components/loader'
import { styles } from './poker-tv-discover-results.styles.ts'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@assets'
import { Logger } from '@services'
import { SuggestAVideo } from './components/suggest-a-video'
import { CouldNotFindWidget } from './components/could-not-find-widget'
import { NoResultsFound } from './components/no-results-found/no-results-found.tsx'
import { FilterItem, FilterRowProps, PokerTvDiscoverResultsProps } from './poker-tv-discover-results.props.ts'
import { StaticSearchPlaceholder } from '../poker-tv-discover/components/static-search-placeholder'
import { ResultCardVideo } from './components/search-result-cards/result-card-video.tsx'
import { ResultCardShorts } from './components/search-result-cards/result-card-shorts.tsx'
import { ResultCardCollection } from './components/search-result-cards/result-card-collection.tsx'
import { ResultCardTags } from './components/search-result-cards/result-card-tags.tsx'
import { ResultCardPlayer } from './components/search-result-cards/result-card-players.tsx'
import { filtersPokerTv, filtersLearn, SEARCH_CONTENT_GROUP_TYPE } from '@constants'

const BackToTopButton: React.FC<{ onPress: FunctionType; isVisible: boolean }> = memo((props) => {
  const { onPress, isVisible } = props
  if (!isVisible) return null
  return (
    <CustomView style={styles.ButtonContainer}>
      <CustomTouchableOpacity style={styles.BackToTopButton} onPress={onPress}>
        <CustomText style={styles.BackToTopButtonText}>Go to Top</CustomText>
        <Icon name="ios-arrow-forward" size={16} color={palette.white} style={styles.IconStyle} />
      </CustomTouchableOpacity>
    </CustomView>
  )
})

const FilterRow: React.FC<FilterRowProps> = memo(({ filters, selectedFilter, onFilterPress, selectedTab }) => {
  const scrollViewRef = useRef<ScrollView>(null)
  const selectedItemRef = useRef<View>(null)

  useEffect(() => {
    if (selectedItemRef.current && scrollViewRef.current) {
      setTimeout(() => {
        selectedItemRef.current?.measureLayout(
          scrollViewRef.current?.getInnerViewNode?.() ?? scrollViewRef.current,
          (x) => {
            scrollViewRef.current?.scrollTo({ x: x - 16, animated: true })
          },
          () => {
            Logger.log('[poker tv], error in autoscrolling.')
          }
        )
      }, 50)
    }
  }, [selectedFilter])

  return (
    <CustomView>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.FiltersContentContainer}
        bounces={false}
      >
        {filters.map((filter) => {
          const isSelected = filter?.name === selectedFilter?.name
          if (selectedTab === 'learn' && filter?.name === 'Players') return null
          return (
            <CustomTouchableOpacity
              key={filter?.name}
              ref={isSelected ? selectedItemRef : undefined}
              style={isSelected ? styles.SingleFilterSelectedContainer : styles.SingleFilterContainer}
              onPress={() => onFilterPress(filter)}
            >
              <CustomText style={isSelected ? styles.FilterSelected : styles.Filter}>
                {filter?.label}
              </CustomText>
            </CustomTouchableOpacity>
          )
        })}
      </ScrollView>
    </CustomView>
  )
})

export const PokerTvDiscoverResults: FC<PokerTvDiscoverResultsProps> = observer((props) => {
  const { query = '', filter = 'All', navigationFrom = '' } = props.route.params
  const store = useStores()
  const isLearnTab = navigationFrom ? navigationFrom === 'learn' : store.PokerTvStore.selectedTab === 'learn'
  const filters = isLearnTab ? filtersLearn : filtersPokerTv
  const normalizedFilter = filters.find(f => f.label.toLowerCase() === filter.toLowerCase()) || filters[0]

  const { colors } = useTheme()
  const navigation = useNavigation()

  const [selectedFilter, setSelectedFilter] = useState(normalizedFilter)
  const [isLoading, setIsLoading] = useState(true)
  const [list, setList] = useState<any[]>([])

  const scrollRef = useRef<FlatList | null>(null)
  const offsetRef = useRef(0)
  const hasNext = useRef(true)
  const requestVersionRef = useRef(0)
  const limit = 10

  const recommendationCount = store.AppStateStore?.pokerTvSearchRecommendationCount
  const { searchRecommendationCountLimit } = store.AppStaticConfigStore.pokerTvFeedbackConfig

  const [isEndLoading, setIsEndLoading] = useState<boolean>(false)
  const [isVisible, setIsVisible] = useState(false)
  const shouldShowFilterRow = !(!list.length && selectedFilter?.name === 'All' && !isLoading)

  const fetchSearchData = async (filter, limit, offset ): Promise<void> => {
    try {
      const currentVersion = ++requestVersionRef.current
      !offsetRef.current && setIsLoading(true)
      const data = await store.PokerTvStore.fetchPokerTvSearchResults(
        query,
        store.AuthStore.userId,
        store.AppStateStore.appLanguage,
        store.PokerTvStore.selectedTab,
        filter,
        limit,
        offset
      )
      if (currentVersion === requestVersionRef.current) {
        hasNext.current = data.hasNext
        offsetRef.current += data.response?.length
        setList(prev => [...prev, ...data.response])
        setIsEndLoading(false)
        setIsLoading(false)
      }
    } catch (e) {
      setIsLoading(false)
      Logger.log('[pokerTv]: error in fetchSearchData, ', JSON.stringify(e))
    }
  }

  const resetApiParams = (): void => {
    offsetRef.current = 0
    hasNext.current = true
    setList([])
    setIsVisible(false)
  }

  const handleFilterPress = async (filter: FilterItem): Promise<void> => {
    setSelectedFilter(filter)
    resetApiParams()
    await fetchSearchData(filter?.name, limit, offsetRef.current)
  }

  const onSearchPress = (): void => {
    navigation.goBack()
  }

  const onCrossPress = (): void => {
    navigation.navigate('PokerTvDiscover', { navigationFrom, defaultQuery: '' })
  }

  const onEndReached = async (): Promise<void> => {
    if (!hasNext.current || isEndLoading || isLoading) return
    setIsEndLoading(true)
    await fetchSearchData(selectedFilter.name, limit, offsetRef.current)
    setIsEndLoading(false)
  }

  const onPress = (): void => {
    scrollRef.current?.scrollToOffset({ animated: true, offset: 0 })
  }

  const renderItem: ListRenderItem<any> = ({ item }) => {
    switch (item?.contentGroupType) {
      case SEARCH_CONTENT_GROUP_TYPE.VIDEOS:
        return <ResultCardVideo item={item?.data} />
      case SEARCH_CONTENT_GROUP_TYPE.SHORTS:
        return <ResultCardShorts item={item?.data} selectedFilter={selectedFilter?.label} />
      case SEARCH_CONTENT_GROUP_TYPE.COLLECTION:
        return <ResultCardCollection item={item?.data} contentType={item?.contentType} />
      case SEARCH_CONTENT_GROUP_TYPE.TAGS:
        return <ResultCardTags item={item?.data} />
      case SEARCH_CONTENT_GROUP_TYPE.PLAYERS:
        return <ResultCardPlayer item={item?.data} selectedFilter={selectedFilter?.label} />
      default:
        return null
    }
  }

  const ListEmptyComponent: React.FC = () => {
    const isAllFilter = selectedFilter?.name === filters[0]?.name
    const shouldShowSuggestVideo = recommendationCount < searchRecommendationCountLimit
    if (isAllFilter && shouldShowSuggestVideo) { return <SuggestAVideo query={query} screenName={'PokerTvDiscoverResults'} /> }
    return (
      <>
        {isAllFilter && !shouldShowSuggestVideo &&  <NoResultsFound query={query}/> }
        {!isAllFilter &&  <CouldNotFindWidget filter={selectedFilter?.label} text={query} />}
        <StaticSearchPlaceholder isLearnTab={store.PokerTvStore.selectedTab === 'learn'} />
      </>
    )
  }

  const ListFooterComponent: React.FC = () => (
    isEndLoading
      ? <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.lightGrey}
        size='large'
      />
      : null
  )

  const keyExtractor = (item, index): string => {
    const id = item?.data?.id || index
    return `${item?.contentGroupType}-${item?.contentType}-${id}`
  }

  useEffect(() => {
    fetchSearchData(selectedFilter?.name, limit, offsetRef.current)
  }, [])

  if (!store?.PokerTvStore?.hasInternet) {
    return (
      <PokerTvNetworkError
        isFlex
        showHeader
        headerTitle={'Discover'}
        headerContainerStyle={styles.HeaderContainerStyle}
      />
    )
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.SearchBoxContainer}>
        <ScreenHeader title={'Discover'} containerStyle={styles.HeaderContainerStyle} />
        <CustomView style={styles.SearchBox}>
          <CustomTouchableOpacity style={styles.SearchInputContainer} onPress={onSearchPress} activeOpacity={1} >
            <SVGS.SearchThin height={16} width={16} />
            <CustomView style={styles.SearchBoxStyle}>
              <CustomText numberOfLines={1} style={styles.InputTextStyle}>{query}</CustomText>
            </CustomView>
            <CustomTouchableOpacity style={styles.ClearSearchContainer} onPress={onCrossPress} >
              <Icon name={'icon-cross-round'} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
      { shouldShowFilterRow && (
        <FilterRow
          filters={filters}
          selectedFilter={selectedFilter}
          onFilterPress={handleFilterPress}
          selectedTab={store.PokerTvStore.selectedTab}
        />
      )}
      {isLoading
        ? <Loader.ResultListingLoader />
        : <CustomView style={styles.ParentContainer}>
          <CustomFlatList
            style={styles.Flatlist}
            contentContainerStyle={styles.ContentContainer}
            numColumns={selectedFilter?.label === 'Bytes' ? 2 : 1}
            columnWrapperStyle={selectedFilter?.label === 'Bytes' && styles.ColumnWrapperStyle}
            data={list}
            ref={scrollRef}
            bounces={false}
            onScroll={(e) => {e.nativeEvent.contentOffset.y > 40 ? setIsVisible(true) : setIsVisible(false)}}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.7}
            ListEmptyComponent={ListEmptyComponent}
            ListFooterComponent={ListFooterComponent}
          />
        </CustomView>
      }
      <BackToTopButton onPress={onPress} isVisible={isVisible} />
    </CustomView>
  )
})
