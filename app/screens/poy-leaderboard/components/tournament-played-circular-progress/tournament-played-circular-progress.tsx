import { getImage } from '@assets'
import { AnimatedNumber, CustomFastText, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC } from '@utils'
import React from 'react'
import { ImageBackground, View } from 'react-native'
import AnimatedProgressCircle from './animated-progress-circle.tsx'
import { makeStyles } from './tournament-played-circular-progress.styles'

interface ICareerCircularProgressProps {
  value: number
  suffix?: string
  progressValueDenominator?: number
  unlockPoints: string
  unlockPointsTitle: string
  is120TournamentPlayed: boolean
}

const ANIMATION_DURATION = 600

export const TournamentPlayedCircularProgress: React.FC<ICareerCircularProgressProps> = (props: ICareerCircularProgressProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { value, progressValueDenominator = 120, unlockPoints, unlockPointsTitle, is120TournamentPlayed } = props

  return (
    <CustomView style={styles.StatContainer}>
      <AnimatedProgressCircle
        progress={Math.min(value, progressValueDenominator) / progressValueDenominator}
        progressColor={colors.palette.lightblue}
        backgroundColor={colors.palette.blue041B}
        style={styles.ProgressBar}
        size={170}
        strokeWidth={10}
        ANIMATION_DURATION={ANIMATION_DURATION}
      />

      <View style={styles.LabelContainer}>
        <CustomView style={styles.AnimatedNumberContainer}>
          <AnimatedNumber value={convertNumberToCommasKLC(value)} duration={ANIMATION_DURATION} numberStyle={styles.LabelText} />
        </CustomView>
        <ImageBackground resizeMode={'contain'} source={getImage('poy_leaderboard_poy_point_bg')} style={styles.LabelInfoContainer}>
          <CustomImage
            style={styles.LockStyle}
            source={getImage(is120TournamentPlayed ? 'poy_leaderboard_points_unlock' : 'poy_leaderboard_points_lock')}
          />
          <CustomView style={styles.CategoryTextBox}>
            <CustomFastText style={[styles.CategoryText, styles.CategoryValueText]}>{unlockPoints}</CustomFastText>
            <CustomFastText style={styles.CategoryText}>{unlockPointsTitle}</CustomFastText>
          </CustomView>
        </ImageBackground>
      </View>
      <CustomView style={styles.ValueLabelContainer}>
        <CustomText>0</CustomText>
        <CustomText>{progressValueDenominator}</CustomText>
      </CustomView>
    </CustomView>
  )
}
