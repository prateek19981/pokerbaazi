import React, { FunctionComponent, useEffect, useRef } from 'react'
import { View, Animated, Easing } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, CustomLottieView, Icon } from '@components'
import { addCommasToNumber, checkDateInBetween, DATE_FORMAT, images, transformDateTime } from '@utils'
import { useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { makeStyles } from './leaderboard-winning-details.styles'
import { CurrentPromotion } from '../../../components/current-promotion/current-promotion'

interface LeaderboardUserStatsProps {}

const CurrentStatsItem = ({ title, amount, onPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <CustomText style={styles.CurrentStatsAmount}>₹ {addCommasToNumber(amount)}</CustomText>
      <View style={styles.CurrentStatsTitleContainer}>
        <CustomText style={styles.CurrentStatsTitle}>{title}</CustomText>
        <CustomImage style={styles.InfoIcon} source={images['image_info']} />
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
      onPress={onPress}
      prizeTitle={'Total Winnings'}
      pressable={isActive}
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
  const {
    totalEarnings = 0,
    currentDayEarnings = '-',
    currentWeekEarnings = '-',
    currentMonthEarnings = '-',
    earningSince = '-',
    promotionEarnings,
    promotionWiseEarnings = []
  } = userEarningDetails

  const showItemDetails = (type: string) => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.UPDATED,
      header: 'leaderboard.infoHeader' + type,
      message: 'leaderboard.infoDescription' + type,
    })
  }

  const onWithdrawPress = useRef(() => {
    navigation.navigate('CashierCommission')
  }).current

  const onPressLeaderboardGroupItem = (promotionType) => {
    // In case of multiple leaderboard group presents with same promotion type, but there will be always one active at a time
    let selectedPromotionIndex = cashLeaderboardData.findIndex(p => p.promotionType === promotionType.id && checkDateInBetween(p.promotionStartDate, p.promotionEndDate, Date.now()))
    selectedPromotionIndex = selectedPromotionIndex === -1 ? 0 : selectedPromotionIndex // If no leaderboard is active
    store.LeaderboardStore.filterDetails.updateSelectedPromotion(selectedPromotionIndex, promotionType.id)
    navigation.navigate('CashLeaderboardListing', { title: cashLeaderboardData[selectedPromotionIndex]?.promotionName, promotionType: promotionType.id, selectedPromotionIndex, promotionPrize: promotionType.earnings, promotionTitle: promotionType.label, promotionIcon: cashLeaderboardData[selectedPromotionIndex]?.promotionIcon, prizeTitle: 'Winnings' })
  }

  return (
    <View style={styles.WinningDetailsContainer}>
      <View style={styles.TotalWinningContainer}>
        <View style={styles.LottieContainer} >
          <CustomLottieView style={styles.FileImage} source={require('../../assets/wallet-lottie.json')} autoPlay loop />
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
      {/* {
        promotionEarnings?.cashAnniversary ? (
          <LeaderboardGroupItem
            title={promotionEarnings.cashAnniversary.label || 'Cash Anniversary'}
            amount={promotionEarnings.cashAnniversary.earnings || '0'}
            isActive={promotionEarnings.cashAnniversary.isActive}
            imageSource={promotionEarnings.cashAnniversary.imageUrl }
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.cashAnniversary)}
          />
        ) : null
      }
      {
        promotionEarnings?.cashRoyale ? (
          <LeaderboardGroupItem
            title={ promotionEarnings.cashRoyale.label || 'Cash Royale' }
            amount={promotionEarnings.cashRoyale.earnings || '0'}
            isActive={promotionEarnings.cashRoyale.isActive}
            imageSource={promotionEarnings.cashRoyale.imageUrl }
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.cashRoyale)}
          />
        ) : null
      }
      {
        promotionEarnings?.cashSmash ? (
          <LeaderboardGroupItem
            title={promotionEarnings.cashSmash.label || 'Cash Smash'}
            amount={promotionEarnings.cashSmash.earnings || '0'}
            isActive={promotionEarnings.cashSmash.isActive}
            imageSource={promotionEarnings.cashSmash.imageUrl }
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.cashSmash)}
          />
        ) : null
      }
      {
        promotionEarnings?.lic ? (
          <LeaderboardGroupItem
            title={promotionEarnings.lic.label || 'LIC'}
            amount={promotionEarnings.lic.earnings || '0' }
            isActive={promotionEarnings.lic.isActive}
            imageSource={promotionEarnings.lic.imageUrl}
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.lic)}
          />
        ) : null}
      {
        promotionEarnings?.aof ? (
          <LeaderboardGroupItem
            title={promotionEarnings.aof.label || 'AOF'}
            amount={promotionEarnings.aof.earnings || '0' }
            isActive={promotionEarnings.aof.isActive}
            imageSource={promotionEarnings.aof.imageUrl}
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.aof)}
          />
        ) : null}
      {
        promotionEarnings?.summerCashCarnival ? (
          <LeaderboardGroupItem
            title={promotionEarnings.summerCashCarnival.label || 'Summer Cash Carnival'}
            amount={promotionEarnings.summerCashCarnival.earnings || '0' }
            isActive={promotionEarnings.summerCashCarnival.isActive}
            imageSource={promotionEarnings.summerCashCarnival.imageUrl}
            onPress={() => onPressLeaderboardGroupItem(promotionEarnings.summerCashCarnival)}
          />
        ) : null} */}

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
