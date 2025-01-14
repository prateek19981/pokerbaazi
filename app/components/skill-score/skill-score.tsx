import React, { FC } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { ESkillScorePlayerType } from '@constants'
import { useTheme } from '@theme'
import { Device } from '@utils'

import { AnimatedNumber } from '../animated-number'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText, CustomView } from '../custom-native-components'

import { makeStyles } from './skill-score.styles'
import { Tooltip } from '../../components/tooltip'
import { Icon } from '@components'

const NumberHeightAdd = Device.isIOS ? 4 : 8

interface ISkillScore {
  skillScore: number
  playerType: ESkillScorePlayerType
  isLoading: boolean
  animateOnLoad?: boolean
  duration?: number
  containerStyle?: StyleProp<ViewStyle>
  textContainerStyle?: StyleProp<ViewStyle>
  textStyle?: TextStyle
}

export const SkillScore: FC<ISkillScore> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const {
    skillScore,
    playerType,
    isLoading,
    containerStyle,
    textContainerStyle,
    textStyle,
    animateOnLoad = true,
    duration = 500
  } = props
  const isSkillScoreLoading = isLoading || skillScore < 0
  const displayText = skillScore === 0 ? 'NA' : (isSkillScoreLoading ? '---' : String(skillScore || 0).padStart(3, '0'))
  const skillScoreChars = displayText.split('')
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
      colors={[colors.palette.blue040F, colors.palette.blue0E27]}
      useAngle={true}
      angle={180}
    >
      {skillScore === 0
        ?
        ( <View style={[ styles.SkillScoreTextContainer, textContainerStyle ]}>
          <CustomFastText style={[styles.SkillScoreText, textStyle]} ellipsizeMode={'tail'}>NA</CustomFastText>
          <Tooltip
            skipAndroidStatusBar={true}
            pointerColor={colors.palette.white}
            containerStyle={styles.InfoView}
            backgroundColor={colors.palette.white}
            closeOnlyOnBackdropPress={true}
            overlayColor={colors.palette.transparent}
            popover={<CustomFastText style={styles.InfoText}>Play at least 1 tournaments to get your POY Points</CustomFastText>}
          >
            <CustomView style={styles.InfoIcon} hitSlop={{ top: 15, bottom: 15, right: 15, left: 15 }}>
              <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
            </CustomView>
          </Tooltip>
        </View>)
        : (
          skillScoreChars.map((char, index) => (
            <View
              key={`skill-score-char-${char}-index-${index}`}
              style={[
                styles.SkillScoreTextContainer,
                textContainerStyle
              ]}
            >
              {
                isSkillScoreLoading
                  ? <CustomFastText style={[styles.SkillScoreText, textStyle]} ellipsizeMode={'tail'}>{char}</CustomFastText>
                  : (
                    <AnimatedNumber
                      value={char}
                      numberStyle={[styles.SkillScoreText, textStyle]}
                      height={numberHeight}
                      animateOnLoad={animateOnLoad}
                      duration={duration}
                    />
                  )
              }
            </View>
          ))
        )}

    </CustomLinearGradient>
  )
}
