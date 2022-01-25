import React, { useEffect, useState } from 'react'
import { FlatList, InteractionManager, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView, CustomImage, LoadProgress, TinyCarousel } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { styles } from './cash-leaderboard-tab.styles'
import { translate } from '@translate'

interface CashLeaderboardProps {}

export const CashLeaderboardTab: React.FunctionComponent<CashLeaderboardProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)

  const { cashData, totalPromotionWinnings } = store.LeaderboardStore
  const leaderboardCashListBanners = store?.AppConfigStore?.leaderboardCashList

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await store.LeaderboardStore.fetchLeaderboardData('cashLeaderboard', 'cash')
        setIsLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])
  const renderItem = ({ item }) => (
    <CardView
      style={styles.CardContainer}
      isTouchable={true}
      onPress={() => {
        store.LeaderboardStore.updateCashPromotion(item)
        store.LeaderboardStore.updateCashListData(item.leaderboardGroup)
        navigation.navigate('CashLeaderboardListing', {
          title: item.promotionName,
          promotionType: item.promotionType,
        })
      }}
    >
      <View style={styles.Row}>
        <CustomImage source={{ uri: item.promotionIcon }} style={styles.PromotionIcon} />
        <View style={styles.InfoBlock}>
          <Text style={styles.Heading} numberOfLines={1}>{item.promotionName}</Text>
          <Text style={styles.SubText} numberOfLines={2}>{item.promotionDesc}</Text>
          <View style={styles.CashItemContainer}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.SmallCup} resizeMode={'contain'} />
            <Text style={styles.ValueText}>
              {'\u20B9'} {convertNumberToCommasKLC(item.promotionPrizePool, true, false)}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.CashValueContainer}>
        <CustomImage source={images['image_calendar']} style={styles.CalendarImage}/>
        <Text style={styles.Date}>
          {moment(item.promotionStartDate).format('ll')} - {moment(item.promotionEndDate).format('ll')}
        </Text>
        <View style={styles.ActiveTextContainer}>
          <Text style={styles.ActiveText}>View All</Text>
          <View style={styles.ArrowWrapper}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </View>
    </CardView>
  )

  const totalWinningCard = (
    <View style={styles.CompleteBoardContainer}>
      <View style={styles.TextContainer}>
        <Text style={styles.TitleText}>Your Daily Winnings</Text>
        <Text style={styles.DescriptionText}>Leaderboards with withdrawable prizes</Text>
        <Text style={styles.DescriptionText}>Keep playing, keep winning!</Text>
      </View>
      <View style={styles.AmountWrapper}>
        <CustomImage style={styles.CashIcon} source={images['image_cash']}/>
        <Text style={styles.LinkText}>{addCommasToNumber(totalPromotionWinnings || 0)}</Text>
      </View>
    </View>
  )

  return (
    <View style={styles.Container}>
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} from={translate(`trackingEventNames.cashLeaderboardBannerClicked`)} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <>
            {totalWinningCard}
            <FlatList data={cashData} keyExtractor={item => item.promotionName} renderItem={renderItem} />
          </>
        )}
      </View>
    </View>
  )
})
