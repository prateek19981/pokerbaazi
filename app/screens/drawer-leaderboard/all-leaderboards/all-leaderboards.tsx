import React, { useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { ScreenHeader } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { LeaderboardGameType, MY_LEADERBOARD_LOADER_COLORS } from '@constants'

import { styles } from './all-leaderboards.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { GenericLoader } from '../components/generic-loader/generic-loader'

interface AllLeaderboardsProp {}

export const AllLeaderboards: React.FunctionComponent<AllLeaderboardsProp> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)

  const { filteredPromotions } = store.LeaderboardStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      setIsLoading(false)
    })()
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
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <GenericLoader colors={MY_LEADERBOARD_LOADER_COLORS} />
        ) : (
          <>
            <FlatList data={filteredPromotions} keyExtractor={(item) => item.promotionName} renderItem={renderItem} />
            <FloatingRedirection type={'cash'} animated={true}/>
          </>
        )}
      </View>
    </View>
  )
})
