import React, { FC } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { ESkillScorePlayerType } from '@constants'
import { useTheme } from '@theme'
import { Device } from '@utils'

import { AnimatedNumber } from '../animated-number'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText } from '../custom-native-components'

import { makeStyles } from './skill-score.styles'

const NumberHeightAdd = Device.isIOS ? 4 : 8

interface ISkillScore {
  skillScore: number
  playerType: ESkillScorePlayerType
  isLoading: boolean
  containerStyle?: StyleProp<ViewStyle>
  textContainerStyle?: StyleProp<ViewStyle>
  textStyle?: TextStyle
}

export const SkillScore: FC<ISkillScore> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { skillScore, playerType, isLoading, containerStyle, textContainerStyle, textStyle } = props
  const isSkillScoreLoading = isLoading || skillScore < 0
  const skillScoreChars = (isSkillScoreLoading ? '---' : String(skillScore || 0).padStart(3, '0')).split('')
  let numberHeight: number = (styles?.SkillScoreText?.fontSize || 16) + NumberHeightAdd
  if (textStyle?.fontSize) {
    numberHeight = textStyle.fontSize + NumberHeightAdd
  }
  return (
    <CustomLinearGradient
      style={[
        styles.SkillScoreContainer,
        containerStyle,
        playerType === ESkillScorePlayerType.SELF && styles.SkillScoreContainerSelf,
        playerType === ESkillScorePlayerType.OPPONENT && styles.SkillScoreContainerOpponent
      ]}
      colors={[colors.palette.black38, colors.palette.black00]}
      useAngle={true}
      angle={180}
    >
      {skillScoreChars.map((char, index) => (
        <View
          key={`skill-score-char-${char}-index-${index}`}
          style={[
            styles.SkillScoreTextContainer,
            textContainerStyle,
            index !== skillScoreChars.length - 1 && styles.SkillScoreTextContainerBorder
          ]}
        >
          {
            isSkillScoreLoading
              ? <CustomFastText style={[styles.SkillScoreText, textStyle]} ellipsizeMode={'tail'}>{char}</CustomFastText>
              : <AnimatedNumber value={char} numberStyle={[styles.SkillScoreText, textStyle]} height={numberHeight} animateOnLoad={true} />
          }
        </View>
      ))}
    </CustomLinearGradient>
  )
}
