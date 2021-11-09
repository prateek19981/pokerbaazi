import React, { useEffect, useState } from 'react'
import { FlatList, InteractionManager, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImage, LoadProgress, TinyCarousel } from '@components'
import { styles } from './cash-leaderboard-tab.styles'
import { addCommasToNumber, convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'

interface CashLeaderboardInterface {}

export const CashLeaderboardTab: React.FunctionComponent<CashLeaderboardInterface> = observer(() => {
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const { fetchHeader, cashData, totalPromotionWinnings, updateCashListData, updateCashPromotion } = rootStore.LeaderboardStore
  const leaderboardCashListBanners = rootStore?.AppConfigStore?.leaderboardCashList
  const navigation = useNavigation()
  const fetch = async () => {
    await fetchHeader('cashLeaderboard', 'cash')
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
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
        updateCashPromotion(item)
        updateCashListData(item.leaderboardGroup)
        navigation.navigate('CashLeaderboardListing', {
          title: item.promotionName,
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
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} />}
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
