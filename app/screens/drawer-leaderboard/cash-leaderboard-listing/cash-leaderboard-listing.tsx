import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader, TinyCarousel, FilterButtons, LoadProgress } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { LeaderboardGameType } from '@constants'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'
import { RecentWinnings } from '../components/recent-winnings/recents-winnings'

import { makeStyles } from './cash-leaderboard-listing.styles'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'

export const CashLeaderboardListing = observer((props: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title, promotionType, selectedPromotionIndex } = props.route.params

  const store = useStores()

  const [isLoading, setLoading] = useState(true)

  const { cashLeaderboardData, filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  const banners = promotionType === 'lic' ? store?.AppConfigStore?.licBanners : store?.AppConfigStore?.cashSmashBanners

  useEffect(() => {
    (async () => {
      store.LeaderboardStore.filterDetails.updateSelectedPromotion(selectedPromotionIndex, promotionType)
      if (!cashLeaderboardData.length) {
        setLoading(true)
        await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      }
      setLoading(false)
    })()

    return () => {
      store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      {banners && <TinyCarousel tournamentBanners={banners} from={promotionType} />}
      <View style={[styles.FilterContainer, banners && banners.length > 0 && styles.FilterContainerBanners]}>
        <FilterButtons filters={filterDetails.filters} onFilterPress={store.LeaderboardStore.filterDetails.applyFilter} />
      </View>
      <RecentWinnings title={title} promotionType={promotionType} selectedPromotionIndex={selectedPromotionIndex} />
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress />
        ) : (
          <LeaderboardList
            listData={filteredCashLeaderBoard}
            listType={'cash'}
            promotionType={promotionType}
            selectedPromotionIndex={selectedPromotionIndex}
          />
        )}
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} />
    </View>
  )
})
