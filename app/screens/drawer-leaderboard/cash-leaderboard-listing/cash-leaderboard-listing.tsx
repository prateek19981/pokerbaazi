import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity, ScreenHeader, TinyCarousel, FilterButtons } from '@components'
import { useStores } from '@models'
import { images } from '@utils'
import { translate } from '@translate'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { styles } from './cash-leaderboard-listing.styles'

export const CashLeaderboardListing = observer((props:any) => {
  const { title, promotionType } = props.route.params

  const store = useStores()
  const navigation = useNavigation()

  const { filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  const banners = promotionType === 'lic'
    ? store?.AppConfigStore?.licBanners
    : store?.AppConfigStore?.cashSmashBanners

  const trackingEventName = promotionType === 'lic'
    ? translate(`trackingEventNames.cashLeaderboardLicBannerClicked`)
    : translate(`trackingEventNames.cashLeaderboardCashSmashBannerClicked`)

  useEffect(() => {
    return () => {
      store.LeaderboardStore.updateCashListData([])
      store.LeaderboardStore.updateCashPromotion(null)
    }
  }, [])

  const CompletedBoardCard = () => (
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
         <FilterButtons filters={filterDetails.filters} onFilterPress={store.LeaderboardStore.filterDetails.applyFilter}/>
      </View>
      {filteredCashLeaderBoard.length >= 0 && <CompletedBoardCard/>}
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
