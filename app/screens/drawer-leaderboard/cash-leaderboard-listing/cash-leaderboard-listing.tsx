import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './cash-leaderboard-listing.styles'
import { CustomImage, ScreenHeader, TinyCarousel } from '@components'
import { useStores } from '@models'
import { FilterButtons } from '../components/filter-buttons/filter-buttons'
import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'
import { images } from '@utils'
import { config } from '@config'

export const CashLeaderboardListing = props => {
  const rootStore = useStores()
  const navigation = useNavigation()

  const [filter, setFilter] = useState('all')
  const { cashListData, updateCashListData, updateCashPromotion, selectedCashPromotion } = rootStore.LeaderboardStore
  const [leaderboardGroup, setLeaderboardGroup] = useState(cashListData)
  const { title } = props.route.params
  const banners =
    selectedCashPromotion?.promotionType === 'lic'
      ? rootStore?.AppConfigStore?.licBanners
      : rootStore?.AppConfigStore?.cashSmashBanners

  useEffect(() => {
    return () => {
      updateCashListData([])
      updateCashPromotion(null)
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

  const completeBoardCard = (
    <View style={styles.CompleteBoardContainer}>
      <CustomImage style={styles.FlagIcon} source={images['image_leaderboard_flag']}/>
      <View style={styles.TextContainer}>
        <Text style={styles.TitleText}>Completed leaderboards</Text>
        <Text style={styles.DescriptionText}>Check your winnings across recently completed leaderboards</Text>
      </View>
      <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => { navigation.navigate('CompleteLeaderboardListing') }}>
        <Text style={styles.LinkText}>VIEW COMPLETED</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      {banners && <TinyCarousel tournamentBanners={banners} />}
      <View style={[styles.FilterContainer, banners && styles.FilterContainerBanners]}>
        <FilterButtons setFilter={setFilter} filter={filter} />
      </View>
      {leaderboardGroup.length >= 0 && completeBoardCard}
      <View style={styles.FlatListContainer}>
        <LeaderboardList listData={leaderboardGroup} listType={'cash'} />
      </View>
    </View>
  )
}
