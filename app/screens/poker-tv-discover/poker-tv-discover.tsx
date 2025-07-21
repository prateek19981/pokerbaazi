import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, useState, useCallback, useRef, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { SectionList, Keyboard } from 'react-native'
import { CustomFastText, CustomImage, CustomTextInput, CustomTouchableOpacity, CustomView, Icon, PokerTvNetworkError, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import * as Loader from './components/loader'
import { styles } from './poker-tv-discover.styles.ts'
import debounce from 'lodash/debounce'
import { StackActions, useNavigation } from '@react-navigation/native'
import { PokerTvDiscoverDefaultScreen } from './components/poker-tv-discover-default-screen'
import { getImage, SVGS } from '@assets'
import { NoResultsFound, SuggestAVideo } from '../poker-tv-discover-results/components'
import { POKER_TV_SERIES_NAVIGATION_TYPE, SEARCH_CONTENT_GROUP_TYPE } from '@constants'

interface PokerTvDiscoverProps {
  route: {
    params: {
      navigationFrom: 'learn' | 'poker_tv'
      defaultQuery?: string
    }
  }
}

export const PokerTvDiscover: FC<PokerTvDiscoverProps> = observer((props) => {
  const { navigationFrom, defaultQuery } = props.route.params
  const isLearnTab = navigationFrom === 'learn'
  const placeholderText = isLearnTab ? 'Search by Collection, Tag & Video..' : 'Search by Collection, Player, Tag & Video..'
  const { colors } = useTheme()
  const navigation = useNavigation()
  const store = useStores()
  const { postPopularSearch } = store.PokerTvStore
  const { addPokerTvRecentSearch, addLearnRecentSearch } = store.AppStateStore
  const [searchQuery, setSearchQuery] = useState(defaultQuery || '')
  const [isLoading, setIsLoading] = useState(false)
  const [suggestion, setSuggestion] = useState([])
  const [isFocused, setIsFocused] = useState(false)
  const isSearchInitiated = searchQuery !== ''
  const [hasSearched, setHasSearched] = useState(false)

  const recommendationCount = store.AppStateStore?.pokerTvSearchRecommendationCount
  const { searchRecommendationCountLimit } = store.AppStaticConfigStore.pokerTvFeedbackConfig
  const shouldShowSuggestVideo = recommendationCount < searchRecommendationCountLimit

  const handleClearSearchButtonPress = useRef((): void => {
    setSearchQuery('')
    setSuggestion([])
  }).current

  const onSubmit = (): void => {
    const searchText = searchQuery.trim()
    if (searchText.length < 3){
      setSearchQuery('')
      return
    }
    Keyboard.dismiss()
    isLearnTab ? addLearnRecentSearch(searchText) : addPokerTvRecentSearch(searchText)
    navigation.dispatch(StackActions.push( 'PokerTvDiscoverResults', { query: searchText, navigationFrom }))
  }

  const onPressCategory = (item): void => {
    navigation.dispatch(StackActions.push( 'PokerTvSeriesGroup', {
      groupId: item?.groupId,
      from: store?.PokerTvStore.selectedTab,
      groupType: 'category',
      title: item?.title
    }))
  }

  const onPressSeries = (item): void => {
    if (item?.categoryId) {
      const params: ObjectType = {
        from: store.PokerTvStore.selectedTab,
        groupId: item?.categoryId,
        seriesId: item?.seriesId,
        defaultSeriesId: item?.seriesId,
        tab: (item?.shortsCount && !item?.videosCount) ? 'ShortsSeries' : 'VideosSeries'
      }
      item?.subSeriesId && (params.defaultSubSeriesId = item?.subSeriesId)
      navigation.dispatch(StackActions.push('PokerTvSeriesGroup', params))
    } else {
      const params: ObjectType = {
        navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES,
        seriesId: item?.seriesId,
        seriesTitle: item?.title,
        tab: (item?.shortsCount && !item?.videosCount)  ? 'ShortsSeries' : 'VideosSeries'
      }
      if (item?.subSeriesId) params.subSeriesId = item?.subSeriesId
      navigation.dispatch(StackActions.push('PokerTvSeriesDetails', params))
    }
  }

  const onPressSubSeries = (item): void => {
    if (item?.categoryId && item?.seriesId) {
      const params: ObjectType = {
        groupId: item?.categoryId,
        subSeriesId: item?.subSeriesId,
        defaultSubSeriesId: item?.subSeriesId,
        defaultSeriesId: item?.seriesId,
        from: store.PokerTvStore.selectedTab,
        tab: (item?.shortsCount && !item?.videosCount) ? 'ShortsSeries' : 'VideosSeries'
      }
      navigation.dispatch(StackActions.push('PokerTvSeriesGroup', params))
    } else {
      const params: ObjectType = {
        subSeriesId: item?.subSeriesId,
        fromSeriesGroup: false,
        navigationType: 'subseries'
      }
      navigation.dispatch(StackActions.push((item?.shortsCount && !item?.videosCount) ? 'PokerTvShortsList' : 'PokerTvVideosList', params))
    }
  }

  const onPressShorts = (item): void => {
    const params = {
      shortsItem: { id: item?.shortsId },
      subSeriesId: item?.subSeriesId,
      selectedTabSection: store?.PokerTvStore.selectedTab
    }
    navigation.dispatch(StackActions.push('PokerTvShorts', params))
  }

  const onPressVideo = (item): void => {
    navigation.dispatch(StackActions.push('PokerTvVideoDetails', {
      video: { id: item?.videoId },
      subSeriesId: item?.subSeriesId,
      selectedTabSection: store?.PokerTvStore.selectedTab
    }))
  }

  const onPressPlayer = (item): void => {
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item?.groupId,
      title: item?.title,
      groupType: 'player',
      from: store?.PokerTvStore.selectedTab
    }))
  }

  const onPressTag = (item): void => {
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item?.groupId,
      from: store?.PokerTvStore.selectedTab,
      groupType: 'tag',
      title: item?.title
    }))
  }

  const renderItem = ({ item, section }): React.JSX.Element => {
    const isSectionVideoOrShort = (section?.id === 'Videos' ) || (section?.id === 'Bytes')
    const isSectionTag = section?.id === 'Tags'
    const contentGroupType = section?.id.toLowerCase()

    const handleSuggestionPress = (): void => {
      trackEventCleverTap(TRACK_EVENTS.POKER_TV_SEARCH, store?.AuthStore, {
        section: section?.id,
        section_tabs: item?.title,
        view_all: false,
        source: isLearnTab ? 'learn' : 'poker_tv'
      })

      switch (item?.contentType) {
        case 'category': onPressCategory(item); break
        case 'series': onPressSeries(item); break
        case 'subseries': onPressSubSeries(item); break
        case 'shorts': onPressShorts(item); break
        case 'videos': onPressVideo(item); break
        case 'player': onPressPlayer(item); break
        case 'tag': onPressTag(item); break
        default:  Logger.log('error no content type in item - poker tv discover'); break
      }

      if ([SEARCH_CONTENT_GROUP_TYPE.COLLECTION,
        SEARCH_CONTENT_GROUP_TYPE.PLAYERS,
        SEARCH_CONTENT_GROUP_TYPE.TAGS
      ].includes(contentGroupType)) {
        postPopularSearch(item?.title, contentGroupType, navigationFrom)
      }
      !isSectionVideoOrShort && (isLearnTab ? addLearnRecentSearch(item?.title) : addPokerTvRecentSearch(item?.title))
    }
    return (
      <CustomTouchableOpacity onPress={handleSuggestionPress} style={styles.SuggestionContainer}>
        <CustomView style={isSectionVideoOrShort ? styles.SuggestionThumbnailVideos : styles.SuggestionThumbnail}>
          { isSectionTag
            ? <CustomFastText style={styles.TagThumbnail}>#</CustomFastText>
            : isSectionVideoOrShort
              ? <CustomImage source={getImage('poker_tv_search_play_icon')} style={styles.PlayIcon}/>
              : item?.thumbnailImage
                ? <CustomView style={styles.SuggestionThumbnailImageContainer}>
                  <CustomImage source={{ uri: item?.thumbnailImage }} style={ styles.SuggestionThumbnailImage}/>
                </CustomView>
                : <SVGS.FilterSearchIcon height={16} width={16} fill={colors.palette.white} />
          }
        </CustomView>
        <CustomView style={styles.SuggestionTextContainer}>
          <CustomFastText numberOfLines={1} style={styles.SuggestionText}>{item?.title}</CustomFastText>
          <CustomView style={styles.ArrowContainer}>
            <CustomImage source={getImage('poker_tv_search_arrow')} style={styles.ArrowImage} />
          </CustomView>
        </CustomView>
      </CustomTouchableOpacity>
    )
  }

  const fetchSearchData = async (text: string): Promise<void> => {
    try {
      const trimmedText = text.trim()
      if (trimmedText.length < 3) return
      setIsLoading(true)
      setHasSearched(true)
      const data = await store.PokerTvStore.fetchPokerTvSearchSuggestions(
        trimmedText,
        store.AppStateStore.appLanguage,
        store.PokerTvStore.selectedTab
      )
      setSuggestion(data)
      setIsLoading(false)
    } catch (e) {
      setIsLoading(false)
      Logger.log('[pokerTv]: error in fetchSearchData, ', JSON.stringify(e))
    }
  }

  const debouncedSearch = useCallback(
    debounce((text: string) => {
      fetchSearchData(text)
    }, 300),
    []
  )

  const onChangeText = (text: string): void => {
    const normalizedText = text.replace(/\s{2,}/g, ' ')
    setSearchQuery(normalizedText)
    if (text.length >= 3) {
      debouncedSearch(text)
    } else {
      debouncedSearch.cancel()
      setSuggestion([])
      setHasSearched(false)
    }
  }

  const renderSectionHeader = ({ section: { title } }): React.JSX.Element => (
    <CustomView style={styles.SectionHeaderContainer}>
      <CustomFastText style={styles.SectionHeaderText}>{title}</CustomFastText>
    </CustomView>
  )

  useEffect(() => {
    if (defaultQuery === ''){
      handleClearSearchButtonPress()
    }
  }, [defaultQuery])

  useEffect(() => {
    !store?.PokerTvStore?.hasInternet && Keyboard.dismiss()
  }, [store?.PokerTvStore?.hasInternet])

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
        <CustomView style={styles.SearchAndBlurContainer} >
          <CustomView style={ isFocused ? styles.SearchContainerFocused : styles.SearchContainer}>
            <SVGS.SearchThin height={16} width={16} />
            <CustomTextInput
              value={searchQuery}
              onChangeText={onChangeText}
              style={styles.InputStyle}
              keyboardType={'default'}
              placeholder={placeholderText}
              placeholderTextColor={colors.palette.gre7A7}
              autoCorrect={false}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onSubmitEditing={onSubmit}
            />
            {!!isSearchInitiated && <CustomTouchableOpacity style={styles.ClearSearchContainer} onPress={handleClearSearchButtonPress}>
              <Icon name={'icon-cross-round'} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
            }
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.Container}>
        {(searchQuery.length < 3 )
          ? <PokerTvDiscoverDefaultScreen isLearnTab={isLearnTab}/>
          : isLoading
            ? <Loader.LoaderMain />
            : <SectionList
              style={styles.Flatlist}
              contentContainerStyle={suggestion.length ? styles.ContentContainer : styles.ContentContainerNoData}
              sections={suggestion}
              keyExtractor={(item, index) => item?.title}
              onScrollBeginDrag={() => Keyboard.dismiss()}
              keyboardShouldPersistTaps="handled"
              renderItem={renderItem}
              renderSectionHeader={renderSectionHeader}
              stickySectionHeadersEnabled={false}
              ListEmptyComponent={
                hasSearched && searchQuery.length >= 3 && !suggestion.length
                  ? shouldShowSuggestVideo
                    ? <SuggestAVideo query={searchQuery.trim()} screenName='PokerTvDiscover'/>
                    : <NoResultsFound query={searchQuery.trim()}/>
                  : null
              }
            />
        }
      </CustomView>
    </CustomView>
  )
})