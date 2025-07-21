import React, { useRef } from 'react'
import { Keyboard, ScrollView } from 'react-native'

import { CustomFastText, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './poker-tv-discover-default-screen.styles'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { StaticSearchPlaceholder } from '../static-search-placeholder'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { POKER_TV_SECTIONS } from '@constants'
import { translate } from '@translate'

interface PokerTvSearchDefaultScreenProps {
  isLearnTab?: boolean
}

const extractPopularSearches = (sections) => {
  const popularSearchesList = sections?.find(s => s.id === 'popular_searches')
  return popularSearchesList?.popularSearches || []
}

export const PokerTvDiscoverDefaultScreen: React.FC<PokerTvSearchDefaultScreenProps> = observer((props) => {
  const store = useStores()
  const { isLearnTab = false } = props
  const scrollRef = useRef<ScrollView>(null)
  const { learnSectionsPlaceholder, pokerTvSectionsPlaceholder } = store.PokerTvStore

  const sourceSections = isLearnTab ? learnSectionsPlaceholder : pokerTvSectionsPlaceholder

  const popularSearchesList = extractPopularSearches(sourceSections)
  const navigation = useNavigation()

  const { pokerTvRecentSearches, learnRecentSearches } = store.AppStateStore

  const isRecentSearches = isLearnTab ? learnRecentSearches.length >= 5 : pokerTvRecentSearches.length >= 5
  const topList = isRecentSearches ? isLearnTab ? learnRecentSearches : pokerTvRecentSearches : popularSearchesList
  const topTitle = translate( isRecentSearches ? 'pokerTv.recentSearches' : 'pokerTv.popularSearches' )
  const onPressTopList = (query): void => {
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_SEARCH_SCREEN_CLICKED, store?.AuthStore, {
      section: topTitle,
      section_tabs: query,
      view_all: false,
      source: isLearnTab ? POKER_TV_SECTIONS.learn : POKER_TV_SECTIONS.pokerTv
    })
    navigation.dispatch(StackActions.push('PokerTvDiscoverResults', { query }))
  }

  return (
    <ScrollView
      style={styles.ScrollContainer}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.ScrollContentContainer}
      ref = {scrollRef}
      keyboardShouldPersistTaps={'handled'}
      onScrollBeginDrag={() => Keyboard.dismiss()}
    >
      {topList.length > 0 && (
        <>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText style={styles.SectionTitle}>{topTitle}</CustomFastText>
          </CustomView>
          <CustomView style={styles.TagSection}>
            {topList.map((item, index) => (
              <CustomTouchableOpacity
                key={`${item}-${index}`}
                style={styles.PopularSearchButton}
                onPress={() => onPressTopList(item)}
              >
                <CustomView style={styles.TagsTextContainer}>
                  <CustomFastText numberOfLines={1} style={styles.ButtonTextStyle}>
                    {item}
                  </CustomFastText>
                </CustomView>
              </CustomTouchableOpacity>
            ))}
          </CustomView>
        </>
      )}

      <StaticSearchPlaceholder isLearnTab={isLearnTab} />

    </ScrollView>
  )
})