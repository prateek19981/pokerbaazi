import React, { useEffect, useState } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomTouchableOpacity, ScreenHeader, TinyCarousel } from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import { translate } from '@translate'

import { FilterButtons } from '../components/filter-buttons/filter-buttons'
import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { styles } from './cash-leaderboard-listing.styles'

export const CashLeaderboardListing = props => {
  const store = useStores()
  const navigation = useNavigation()

  const [filter, setFilter] = useState('all')
  const { cashListData, selectedCashPromotion } = store.LeaderboardStore
  const [leaderboardGroup, setLeaderboardGroup] = useState(cashListData)

  const { title, promotionType } = props.route.params
  const banners =
    selectedCashPromotion?.promotionType === 'lic'
      ? store?.AppConfigStore?.licBanners
      : store?.AppConfigStore?.cashSmashBanners
  const trackingEventName =
    selectedCashPromotion?.promotionType === 'lic'
      ? translate(`trackingEventNames.cashLeaderboardLicBannerClicked`)
      : translate(`trackingEventNames.cashLeaderboardCashSmashBannerClicked`)

  useEffect(() => {
    return () => {
      store.LeaderboardStore.updateCashListData([])
      store.LeaderboardStore.updateCashPromotion(null)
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

  const CompleteBoardCard = () => (
    <View style={styles.CompleteBoardContainer}>
      <CustomImage style={styles.FlagIcon} source={images['image_leaderboard_flag']}/>
      <View style={styles.TextContainer}>
        <Text style={styles.TitleText}>Completed leaderboards</Text>
        <Text style={styles.DescriptionText}>Check your winnings across recently completed leaderboards</Text>
      </View>
      <CustomTouchableOpacity onPress={() => { navigation.navigate('CompleteLeaderboardListing', { promotionType }) }}>
        <Text style={styles.LinkText}>VIEW COMPLETED</Text>
      </CustomTouchableOpacity>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} />
      {banners && <TinyCarousel tournamentBanners={banners} from={trackingEventName} />}
      <View style={[styles.FilterContainer, banners && styles.FilterContainerBanners]}>
        <FilterButtons setFilter={setFilter} filter={filter} />
      </View>
      {leaderboardGroup.length >= 0 && <CompleteBoardCard/>}
      <View style={styles.FlatListContainer}>
        <LeaderboardList
          listData={leaderboardGroup}
          listType={'cash'}
          promotionType={promotionType}
        />
      </View>
    </View>
  )
}
