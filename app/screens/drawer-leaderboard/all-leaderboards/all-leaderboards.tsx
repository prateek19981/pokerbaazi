import React, { useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText, LeaderboardDailyWinnings, LoadProgress, ScreenHeader, TinyCarousel } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { CASH_LEADERBOARD_TABS, LeaderboardGameType } from '@constants'
import { useTheme } from '@theme'

import { styles } from './all-leaderboards.styles'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'

interface AllLeaderboardsProp {}

export const AllLeaderboards: React.FunctionComponent<AllLeaderboardsProp> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)

  const { filterDetails, filteredPromotions } = store.LeaderboardStore
  const leaderboardCashListBanners = store?.AppConfigStore?.leaderboardCashList

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      setIsLoading(false)
    })()
  }, [])

  const onPress = (item, index) => {
    navigation.navigate('CashLeaderboardListing', {
      title: item.promotionName,
      promotionType: item.promotionType,
      selectedPromotionIndex: index,
    })
  }

  const renderItem = ({ item, index }) => {
    return (
      <CurrentPromotion
        title={item.promotionName}
        icon={item.promotionIcon}
        prize={item.promotionPrizePool}
        subTitle={'Play and Earn Now!'}
        onPress={() =>
          navigation.navigate('StakesSelection', {
            promotionIcon: item.promotionIcon,
            promotionPrize: item.promotionPrizePool,
            promotionTitle: item.promotionName,
            promotionType: item.promotionType,
            selectedPromotionIndex: index,
            ...props.route.params
          })
        }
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
            {/* <View style={styles.DailyWinningWidgetContainer}>
              <LeaderboardDailyWinnings type={'leaderboard'}/>
            </View> */}
            <FlatList data={filteredPromotions} keyExtractor={(item) => item.promotionName} renderItem={renderItem} />
            <FloatingRedirection type={'cash'} />
          </>
        )}
      </View>
    </View>
  )
})
