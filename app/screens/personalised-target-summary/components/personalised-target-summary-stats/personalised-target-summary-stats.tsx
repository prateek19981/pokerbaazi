import React, { useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { addCommasToNumber, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'

import { PersonalisedTargetSummaryOverallStats } from './personalised-target-summary-overall-stats'

import { styles } from './personalised-target-summary-stats.styles'
import { useStores } from '@models'
import { THRESHOLD_WINNING_AMOUNT_TO_MODIFY_TEXT } from '@constants'

type TargetSummaryStatsProps = {
  totalWinningAmount: number
}

export const PersonalisedTargetSummaryStats = (props: TargetSummaryStatsProps) => {
  const { totalWinningAmount = 0 } = props

  const navigation = useNavigation()
  const store = useStores()
  const { totalTicketsAmount = 0, totalRccAmount = 0, totalRcbAmount = 0, totalCashAmount = 0 } = store.PersonalisedTargetStore

  const [showStats, setShowStats] = useState(false)

  const handleWinningPress = () => {
    if (!showStats) {
      trackEventCleverTap(TRACK_EVENTS.SHOW_TOTAL_WINNINGS_CLICKED, store.AuthStore, {
        rcc: !!totalRccAmount,
        rcb: !!totalRcbAmount,
        cash: !!totalCashAmount,
        tickets: !!totalTicketsAmount,
      })
    }
    setShowStats(!showStats)
  }

  const checkCoinEarnedPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.CHECK_COINS_EARNED_CLICKED, store.AuthStore)
    navigation.navigate('CashierCoinsEnquiry')
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <CustomImage resizeMode={'contain'} source={images.target_icon} style={styles.TargetIcon} />
        <View style={styles.InnerContainer}>
          <CustomText
            style={
              totalWinningAmount > THRESHOLD_WINNING_AMOUNT_TO_MODIFY_TEXT ? styles.TotalWinningAmountSmall : styles.TotalWinningAmount
            }
          >
            {`₹ ${addCommasToNumber(totalWinningAmount)}`}
          </CustomText>
          <CustomTouchableOpacity disabled={!totalWinningAmount} onPress={handleWinningPress} style={styles.TotalWinningsButton}>
            <CustomText style={styles.TotalWinningsText}>{translate('personalisedTarget.totalWinnings')}</CustomText>
            {totalWinningAmount ? (
              <Icon name={showStats ? 'table-arrow-up' : 'table-arrow-down'} size={12} color={colors.palette.white} />
            ) : null}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={checkCoinEarnedPress} style={styles.CheckCoinsEarnedButton}>
            <CustomText style={styles.CheckCoinsEarnedText}>{translate('personalisedTarget.checkCoinsEarned')}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.white} style={styles.ArrowDownDefault} />
          </CustomTouchableOpacity>
        </View>
      </View>
      {showStats && <PersonalisedTargetSummaryOverallStats />}
    </View>
  )
}
