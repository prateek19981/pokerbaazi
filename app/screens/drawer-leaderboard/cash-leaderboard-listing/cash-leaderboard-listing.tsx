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

export const CashLeaderboardListing = observer((props:any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title, promotionType } = props.route.params

  const store = useStores()

  const [isLoading, setLoading] = useState(true)

  const { filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  const banners = promotionType === 'lic'
    ? store?.AppConfigStore?.licBanners
    : store?.AppConfigStore?.cashSmashBanners

  useEffect(() => {
    (async () => {
      if (!filteredCashLeaderBoard.length) {
        setLoading(true)
        await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
        const promotion = store.LeaderboardStore.cashData.find(promotion => promotion.promotionType === promotionType)
        store.LeaderboardStore.updateCashPromotion(promotion)
        store.LeaderboardStore.updateCashListData(promotion.leaderboardGroup)
      }
      setLoading(false)
    })()

    return () => {
      store.LeaderboardStore.updateCashListData([])
      store.LeaderboardStore.updateCashPromotion(null)
      store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      { banners && <TinyCarousel tournamentBanners={banners} from={promotionType} /> }
      <View style={[styles.FilterContainer, banners && styles.FilterContainerBanners]}>
         <FilterButtons filters={filterDetails.filters} onFilterPress={store.LeaderboardStore.filterDetails.applyFilter}/>
      </View>
      <RecentWinnings title={title} promotionType={promotionType}/>
      <View style={styles.FlatListContainer}>
        {
          isLoading
            ? <LoadProgress/>
            : <LeaderboardList listData={filteredCashLeaderBoard} listType={'cash'} promotionType={promotionType} />
        }
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'}/>
    </View>
  )
})
