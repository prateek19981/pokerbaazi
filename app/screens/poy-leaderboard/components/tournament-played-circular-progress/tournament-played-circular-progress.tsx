import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomSvgCharts, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { ImageBackground, View } from 'react-native'
import { makeStyles } from './tournament-played-circular-progress.styles'

interface ICareerCircularProgressProps {
  value: number
  progressColor?: string
  suffix?: string
  progressValueDenominator?: number
  unlockPoints: string
  unlockPointsTitle: string
}

const ProgressCircle = CustomSvgCharts.ProgressCircle

export const TournamentPlayedCircularProgress = (props: ICareerCircularProgressProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    value,
    progressColor = colors.palette.lightblue,
    suffix = '',
    progressValueDenominator = 120,
    unlockPoints,
    unlockPointsTitle
  } = props

  return (
    <CustomView style={styles.StatContainer}>
      <ProgressCircle
        startAngle={Math.PI * -0.5}
        endAngle={Math.PI * 0.5}
        strokeWidth={10}
        style={styles.ProgressBar}
        progress={Math.min(value, progressValueDenominator) / progressValueDenominator}
        progressColor={progressColor}
        backgroundColor={colors.palette.blue041B}
        cornerRadius={45}
      />
      <View style={styles.LabelContainer}>
        <CustomFastText style={styles.LabelText}>{`${value}${suffix}`}</CustomFastText>
        <ImageBackground resizeMode={'contain'} source={getImage('poy_leaderboard_poy_point_bg')} style={styles.LabelInfoContainer}>
          <CustomImage
            style={styles.LockStyle}
            source={getImage(value >= progressValueDenominator ? 'poy_leaderboard_points_unlock' : 'poy_leaderboard_points_lock')}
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
