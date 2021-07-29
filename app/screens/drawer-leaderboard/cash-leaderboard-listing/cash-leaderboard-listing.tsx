import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { styles } from './cash-leaderboard-listing.styles'
import { ScreenHeader, TinyCarousel } from '@components'
import { useStores } from '@models'
import { FilterButtons } from '../components/filter-buttons/filter-buttons'
import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

export const CashLeaderboardListing = props => {
  const rootStore = useStores()
  const [filter, setFilter] = useState('all')
  const { cashListData, updateCashListData, updateCashPromotionType } = rootStore.LeaderboardStore
  const [leaderboardGroup, setLeaderboardGroup] = useState(cashListData)
  const { title } = props.route.params
  const leaderboardCashListBanners = rootStore?.AppConfigStore?.leaderboardCashList

  useEffect(() => {
    return () => {
      updateCashListData([])
      updateCashPromotionType('')
    }
  }, [])

  useEffect(() => {
    if (filter === 'texas') {
      const texasHoldem = cashListData.filter(item => {
        return item.gameType === 'texas'
      })
      setLeaderboardGroup(texasHoldem)
    } else if (filter === 'plo') {
      const plo = cashListData.filter(item => {
        return item.gameType === 'plo'
      })
      setLeaderboardGroup(plo)
    } else {
      setLeaderboardGroup(cashListData)
    }
  }, [filter])
  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} />}
      <View style={[styles.FilterContainer, leaderboardCashListBanners && styles.FilterContainerBanners]}>
        <FilterButtons setFilter={setFilter} filter={filter} />
      </View>
      <LeaderboardList listData={leaderboardGroup} listType={'cash'} />
    </View>
  )
}
