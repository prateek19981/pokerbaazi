import { getImage } from '@assets'
import { CustomLinearGradient, CustomText, CustomView } from '@components'

import { useTheme } from '@theme'
import React from 'react'
import { ImageBackground } from 'react-native'
import { TournamentPlayedCircularProgress } from '../tournament-played-circular-progress/tournament-played-circular-progress.tsx'
import { makeStyles } from './tournament-played.styles'

export interface SkillScoreDataResponse {
  userId: number
  username: string
  location: string
  img: string
  skillScore: number
  skillScoreRank: number
  tournamentPlayed: number
  tPlayedPercentile: number
  ftCountPercentile: number
  rank1Percentile: number
  penalizeRoiPercentile: number
  penalizeItmPercentile: number
  totalAmountWonPercentile: number
  biggestAmountWonPercentile: number
  rankJump: number
  scoreJump: number
}
export interface TournamentPlayedProps {
  title: string
  user3DayData: SkillScoreDataResponse
  unlockPoints: string
  unlockPointsTitle: string
  tournamentRequired?: number
  message1: string
  message2: string
  completeMessage1: string
  completeMessage2: string
}

export const TournamentPlayed: React.FC<TournamentPlayedProps> = ({
  title,
  user3DayData,
  unlockPoints,
  unlockPointsTitle,
  tournamentRequired = 120,
  message1,
  message2,
  completeMessage1,
  completeMessage2
}) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const tournamentPlayed = user3DayData.tournamentPlayed

  return (
    <CustomView style={styles.TournamentPlayedContainer}>
      <CustomLinearGradient colors={['#208EF73D', '#FFFFFF00']} angle={180} style={styles.TournamentGradient}>
        <CustomText style={styles.TitleText}>{title}</CustomText>
        <TournamentPlayedCircularProgress
          value={tournamentPlayed}
          unlockPoints={unlockPoints}
          unlockPointsTitle={unlockPointsTitle}
          progressValueDenominator={tournamentRequired}
        />
        <ImageBackground resizeMode={'contain'} source={getImage('poy_leaderboard_message_bg')} style={styles.MessageBox}>
          {tournamentPlayed >= tournamentRequired
            ? (
              <CustomView style={styles.MessageTextBox}>
                <CustomText style={styles.MessageTextMedium}>
                  {completeMessage1}
                  <CustomText style={styles.MessageText}>{completeMessage2}</CustomText>
                </CustomText>
              </CustomView>
            )
            : (
              <CustomView style={styles.MessageTextBox}>
                <CustomText style={styles.MessageText}>{message1}</CustomText>
                <CustomText style={styles.MessageTextMedium}>{message2}</CustomText>
              </CustomView>
            )}
        </ImageBackground>
      </CustomLinearGradient>
    </CustomView>
  )
}
