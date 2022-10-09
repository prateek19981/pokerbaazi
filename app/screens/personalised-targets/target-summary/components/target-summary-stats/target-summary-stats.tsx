import React, { useRef, useState } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { addCommasToNumber, images } from '@utils'
import { translate } from '@translate'
import { colors, Icon } from '@theme'

import { OverallStats } from './overall-stats/overall-stats'

import { styles } from './target-summary-stats.styles'

type TargetSummaryStatsProps = {
  totalWinningAmount: number
}

export const TargetSummaryStats = (props: TargetSummaryStatsProps) => {
  const { totalWinningAmount = 0 } = props

  const navigation = useNavigation()

  const [showStats, setShowStats] = useState(false)

  const handleWinningPress = () => {
    setShowStats(!showStats)
  }

  const checkCoinEarnedPress = useRef(() => navigation.navigate('CashierCoinsEnquiry')).current

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <CustomImage resizeMode={'contain'} source={images.target_icon} style={styles.TargetIcon} />
        <View style={styles.InnerContainer}>
          <CustomText style={totalWinningAmount > 999999 ? styles.TotalWinningAmountSmall : styles.TotalWinningAmount}>{`₹ ${addCommasToNumber(totalWinningAmount)}`}</CustomText>
          <CustomTouchableOpacity disabled={!totalWinningAmount} onPress={handleWinningPress} style={styles.TotalWinningsButton}>
            <CustomText style={styles.TotalWinningsText}>{translate('personalisedTarget.totalWinnings')}</CustomText>
            {totalWinningAmount ? <Icon name={showStats ? 'table-arrow-up' : 'table-arrow-down'} size={12} color={colors.palette.white} /> : null}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={checkCoinEarnedPress} style={styles.CheckCoinsEarnedButton}>
            <CustomText style={styles.CheckCoinsEarnedText}>{translate('personalisedTarget.checkCoinsEarned')}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.white} style={styles.ArrowDownDefault} />
          </CustomTouchableOpacity>
        </View>
      </View>
      {showStats && <OverallStats />}
    </View>
  )
}
