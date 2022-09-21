import React, { useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import {
  CardView,
  CustomImage,
  LoadProgress,
  TinyCarousel,
  LeaderboardDailyWinnings,
  CustomText,
  IconHeader,
  CustomTouchableOpacity,
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { GAME_LIST_TYPE, LeaderboardGameType } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './cash-leaderboard-tab.styles'

interface CashLeaderboardProps {}

export const CashLeaderboardTab: React.FunctionComponent<CashLeaderboardProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setIsLoading] = useState(true)

  const { cashData } = store.LeaderboardStore
  const leaderboardCashListBanners = store?.AppConfigStore?.leaderboardCashList

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      setIsLoading(false)
    })()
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
        <CustomImage source={{ uri: item.promotionIcon }} resizeMode={'contain'} style={styles.PromotionIcon} />
        <View style={styles.InfoBlock}>
          <CustomText style={styles.Heading} numberOfLines={2}>{item.promotionName}</CustomText>
          <CustomText style={styles.SubText} numberOfLines={2}>{item.promotionDesc}</CustomText>
          <View style={styles.CashItemContainer}>
            <CustomImage source={images['image_small_cup_icon']} style={styles.SmallCup} resizeMode={'contain'} />
            <CustomText style={styles.ValueText}>
              {'\u20B9'} {convertNumberToCommasKLC(item.promotionPrizePool, true, false)}
            </CustomText>
          </View>
        </View>
      </View>
      <View style={styles.CashValueContainer}>
        <CustomImage source={images['image_calendar']} style={styles.CalendarImage}/>
        <CustomText style={styles.Date}>
          {formatDate(item.promotionStartDate, DATE_FORMAT.L_L)} - {formatDate(item.promotionEndDate, DATE_FORMAT.L_L)}
        </CustomText>
        <View style={styles.ActiveTextContainer}>
          <CustomText style={styles.ActiveText}>View All</CustomText>
          <View style={styles.ArrowWrapper}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </View>
    </CardView>
  )

  return (
    <View style={styles.Container}>
      {leaderboardCashListBanners && <TinyCarousel tournamentBanners={leaderboardCashListBanners} from={'cashLeaderboard'} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <>
            <View style={styles.DailyWinningWidgetContainer}>
              <LeaderboardDailyWinnings type={'leaderboard'}/>
            </View>
            <FlatList data={cashData} keyExtractor={item => item.promotionName} renderItem={renderItem} />
            <CustomTouchableOpacity style={styles.StickyFooterContainer} onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: null, })}>
              <CustomText style={styles.StickyFooterText}>Cash Games</CustomText>
              <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
            </CustomTouchableOpacity>
          </>
        )}
      </View>
    </View>
  )
})
