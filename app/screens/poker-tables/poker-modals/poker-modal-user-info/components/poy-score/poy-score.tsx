import { CustomFastText, CustomView } from '@components'
import React from 'react'
import { View } from 'react-native'
import { styles } from './poy-score.styles'

interface PoyScoreProps {
  skillScoreRankDiff: number
  skillScoreScoreDiff: number
  skillScoreRank: number
  skillScore: number
}

export const PoyScore: React.FC<PoyScoreProps> = (props: PoyScoreProps) => {
  const { skillScoreRank, skillScore } = props

  return (
    <CustomView style={styles.PoyLeaderboardContainer}>
      <View style={styles.PoyFirstContainer}>
        <CustomFastText style={styles.PoyText}>POY</CustomFastText>
      </View>
      <View style={styles.PoySubContainer}>
        <CustomFastText style={styles.PrimaryText}>{'Rank: '}</CustomFastText>
        <CustomFastText style={[styles.PrimaryText, styles.SemiBold]}>{skillScoreRank ? skillScoreRank : 'NA'}</CustomFastText>
      </View>
      <View style={[styles.PoySubContainer, styles.LastContainer]}>
        <CustomFastText style={styles.PrimaryText}>{'Pts: '}</CustomFastText>
        <CustomFastText style={[styles.PrimaryText, styles.SemiBold]}>{skillScoreRank ? skillScore : 'NA'}</CustomFastText>
      </View>
    </CustomView>
  )
}
