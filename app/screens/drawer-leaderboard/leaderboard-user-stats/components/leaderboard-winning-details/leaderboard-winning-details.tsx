import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { addCommasToNumber, checkDateInBetween, DATE_FORMAT, images, TRACK_EVENTS, trackEventCleverTap, transformDateTime } from '@utils'
import { useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { makeStyles } from './leaderboard-winning-details.styles'
import { CurrentPromotion } from '../../../leaderboard-components/current-promotion/current-promotion'
import { getImage, Lotties } from '@assets'

interface LeaderboardUserStatsProps {}

const CurrentStatsItem = ({ title, amount, onPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <CustomText style={styles.CurrentStatsAmount}>₹ {addCommasToNumber(amount)}</CustomText>
      <View style={styles.CurrentStatsTitleContainer}>
        <CustomText style={styles.CurrentStatsTitle}>{title}</CustomText>
        <CustomImage style={styles.InfoIcon} source={getImage('image_info')} />
      </View>
    </CustomTouchableOpacity>
  )
}

const LeaderboardGroupItem = ({ isActive, title, amount, imageSource, onPress }) => {
  const shineAnim = useRef(new Animated.Value(0)).current

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const startShineAnim = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shineAnim, {
          duration: 1000,
          toValue: 86,
          useNativeDriver: true,
          easing: Easing.ease,
        }),
        Animated.timing(shineAnim, {
          duration: 1000,
          toValue: -150,
          useNativeDriver: true,
          easing: Easing.ease,
        }),
      ]),
    ).start()
  }

  useEffect(() => {
    isActive && startShineAnim()
  }, [])

  return (
  <View>
    <CurrentPromotion
      containerStyle={styles.LeaderboardGroupContainer}
      title={title}
      icon={imageSource}
      prize={amount}
      onPress={isActive ? onPress : null}
      prizeTitle={'Total Winnings'}
    />
    {isActive ? (
      <View style={styles.ActiveBadgeContainer}>
        <CustomImage source={images.image_leaderboard_stats_active_badge} style={styles.ActiveBadge} />
        <Animated.View style={[styles.ActiveBadgeShimmer, { transform: [{ translateX: shineAnim }, { rotate: '30deg' }] }]} />
      </View>
    ) : null}
  </View>
  )
}

// TODO : Refactor Promotion Earnings
export const LeaderboardDetails: FunctionComponent<LeaderboardUserStatsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { userEarningDetails, cashLeaderboardData } = store.LeaderboardStore
  const { totalEarnings = 0, currentDayEarnings = '-', currentWeekEarnings = '-', currentMonthEarnings = '-', earningSince = '-', promotionWiseEarnings = [] } = userEarningDetails

  const showItemDetails = (type: string) => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.UPDATED,
      header: 'leaderboard.infoHeader' + type,
      message: 'leaderboard.infoDescription' + type,
    })
  }

  const onWithdrawPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.MY_LEADERBOARD_WITHDRAW_WINNINGS_CLICKED, store.AuthStore, { }, true)
    navigation.navigate('CashierWithdrawFunds')
  }).current

  const onPressLeaderboardGroupItem = (promotionType) => {
    // In case of multiple leaderboard group presents with same promotion type, but there will be always one active at a time
    let selectedPromotionIndex = cashLeaderboardData.findIndex(p => p.promotionType === promotionType.id && checkDateInBetween(p.promotionStartDate, p.promotionEndDate, Date.now()))
    selectedPromotionIndex = selectedPromotionIndex === -1 ? 0 : selectedPromotionIndex // If no leaderboard is active
    store.LeaderboardStore.filterDetails.updateSelectedPromotion(selectedPromotionIndex, promotionType.id)
    navigation.navigate('CashLeaderboardListing', { title: cashLeaderboardData[selectedPromotionIndex]?.promotionName, promotionType: promotionType.id, selectedPromotionIndex, promotionPrize: promotionType.earnings, promotionTitle: promotionType.label, promotionIcon: promotionType.imageUrl, prizeTitle: 'Winnings' })
  }

  return (
    <View style={styles.WinningDetailsContainer}>
      <View style={styles.TotalWinningContainer}>
        <View style={styles.LottieContainer} >
          <CustomLottieView style={styles.FileImage} source={Lotties.LeaderboardWallet} autoPlay loop />
        </View>
        <View style={styles.TotalWinningTextContainer}>
          <CustomText style={styles.TotalWinningText}>₹ {addCommasToNumber(totalEarnings)}</CustomText>
          <CustomText style={styles.TotalWinningFromText}>{totalEarnings ? `Winnings from ${transformDateTime(earningSince, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.MMM_YYYY)}` : ''}</CustomText>
        </View>
      </View>
      {
        totalEarnings ? (
          <CustomTouchableOpacity style={styles.WithdrawWinningButton} onPress={onWithdrawPress}>
            <CustomText style={styles.WithdrawWinningText}>Withdraw Winnings Now</CustomText>
            <Icon name={'more-arrow'} color={colors.palette.white} size={10}/>
          </CustomTouchableOpacity>
        ) : null
      }
      <View style={styles.CurrentStatsContainer}>
        <CurrentStatsItem title={'Today'} amount={currentDayEarnings} onPress={() => showItemDetails('Day')}/>
        <CurrentStatsItem title={'This Week'} amount={currentWeekEarnings} onPress={() => showItemDetails('Week')}/>
        <CurrentStatsItem title={'This Month'} amount={currentMonthEarnings} onPress={() => showItemDetails('Month')}/>
      </View>
        {[...promotionWiseEarnings].reverse().map(item => <LeaderboardGroupItem key={item.id}
          title={item.label || ''}
          amount={item.earnings || '0' }
          isActive={item.isActive}
          imageSource={item.imageUrl}
          onPress={() => item.isActive && onPressLeaderboardGroupItem(item)}
        />)}
    </View>
  )
})
