import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, LeaderboardDailyWinnings, LoadProgress, ScreenHeader, TinyCarousel } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, images } from '@utils'
import { useStores } from '@models'
import { CASH_LEADERBOARD_TABS, LeaderboardGameType } from '@constants'
import { useTheme } from '@theme'

import { styles } from './all-leaderboards.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'

interface AllLeaderboardsProp {}

export const AllLeaderboards: React.FunctionComponent<AllLeaderboardsProp> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)

  const { filterDetails, filteredPromotions } = store.LeaderboardStore
  const leaderboardCashListBanners = store?.AppConfigStore?.leaderboardCashList

  useFocusEffect(useCallback(() => {
    (async () => {
      setIsLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      setIsLoading(false)
    })()
  }, []))

  useEffect(() => {
    return () => {
      store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  const onPress = (item, index) => {
    store.LeaderboardStore.filterDetails.updateSelectedPromotion(index, item.promotionType)
    navigation.navigate('StakesSelection', {
      promotionIcon: item.promotionIcon,
      promotionPrize: item.promotionPrizePool,
      promotionTitle: item.promotionName,
      promotionType: item.promotionType,
      promotionDescription: item?.promotionDesc,
      selectedPromotionIndex: index,
      ...props.route.params
    })
    // navigation.navigate('CashLeaderboardListing', {
    //   title: item.promotionName,
    //   promotionType: item.promotionType,
    //   selectedPromotionIndex: index,
    // })
  }

  const renderItem = ({ item, index }) => {
    return (
      <CurrentPromotion
        containerStyle={styles.ItemContainer}
        title={item.promotionName}
        icon={item.promotionIcon}
        prize={item.promotionPrizePool}
        subTitle={item?.promotionDesc || ''}
        onPress={() => onPress(item, index)}
      />
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title="All Leaderboards" containerStyle={styles.HeaderContainer} />
      {/* {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} from={'cashLeaderboard'} />} */}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <>
            <FlatList data={filteredPromotions} keyExtractor={(item) => item.promotionName} renderItem={renderItem} />
            <FloatingRedirection type={'cash'} animated={Device.OS === 'android'}/>
          </>
        )}
      </View>
    </View>
  )
})
