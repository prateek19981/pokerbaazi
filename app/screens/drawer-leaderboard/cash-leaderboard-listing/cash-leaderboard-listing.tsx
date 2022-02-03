import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader, TinyCarousel, FilterButtons } from '@components'
import { useStores } from '@models'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'
import { RecentWinnings } from '../components/recent-winnings/recents-winnings'

import { styles } from './cash-leaderboard-listing.styles'

export const CashLeaderboardListing = observer((props:any) => {
  const { title, promotionType } = props.route.params

  const store = useStores()

  const { filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  const banners = promotionType === 'lic'
    ? store?.AppConfigStore?.licBanners
    : store?.AppConfigStore?.cashSmashBanners

  useEffect(() => {
    return () => {
      store.LeaderboardStore.updateCashListData([])
      store.LeaderboardStore.updateCashPromotion(null)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      {banners && <TinyCarousel tournamentBanners={banners} from={promotionType} />}
      <View style={[styles.FilterContainer, banners && styles.FilterContainerBanners]}>
         <FilterButtons filters={filterDetails.filters} onFilterPress={store.LeaderboardStore.filterDetails.applyFilter}/>
      </View>
      <RecentWinnings />
      <View style={styles.FlatListContainer}>
        <LeaderboardList
          listData={filteredCashLeaderBoard}
          listType={'cash'}
          promotionType={promotionType}
        />
      </View>
    </View>
  )
})
