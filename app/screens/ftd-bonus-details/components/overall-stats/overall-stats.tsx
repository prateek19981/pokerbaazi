import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomText, CustomTouchableOpacity, HowToCard } from '@components'
import { BonusOverviewType, GAME_LIST_TYPE } from '@constants'

import { FTDBonusProgress } from '../ftd-bonus-progress/ftd-bonus-progress'
import { FTDOverallStats } from '../ftd-overall-stats/ftd-overall-stats'
import { BonusClaimedHeader } from '../bonus-claimed-header/bonus-claimed-header'

import { makeStyles } from './overall-stats.styles'
import { useTheme } from '@theme'

type Props = {
  ftdBonusDetails: BonusOverviewType
  title: string
}

export const OverallStats = (props: Props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { ftdBonusDetails, title = '' } = props
  const navigation = useNavigation()

  const handleProgressButtonPress = useRef(() =>
    navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME }),
  ).current

  const StatsProgressButton = () => (
    <CustomTouchableOpacity
      activeOpacity={0.9}
      onPress={handleProgressButtonPress}
      style={styles.ProgressButtonContainer}
    >
      <CustomText style={styles.ProgressButtonText}>{title}</CustomText>
    </CustomTouchableOpacity>
  )

  return (
    <View>
      {!(ftdBonusDetails.eligibleBonus <= ftdBonusDetails.unlockedBonus) || ftdBonusDetails.eligibleBonus === 0 ? (
        <>
          <FTDOverallStats
            expiringOn={ftdBonusDetails.expiringOn}
            lockedBonus={ftdBonusDetails.lockedBonus}
            expiredBonus={ftdBonusDetails.expiredBonus}
          />
          <FTDBonusProgress
            unlockedBonus={ftdBonusDetails.unlockedBonus}
            totalEligible={ftdBonusDetails.eligibleBonus}
          />
          <HowToCard />
        </>
      ) : (
        <BonusClaimedHeader claimedBonus={ftdBonusDetails.unlockedBonus} />
      )}
      <StatsProgressButton />
    </View>
  )
}
