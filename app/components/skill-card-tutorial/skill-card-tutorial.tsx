import { Lotties } from '@assets'
import { UserCareerStatsData } from '@services'
import { darkColors as defaultDarkColors, useTheme } from '@theme'
import React, { FC, useRef } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { Icon } from '../icon'
import { CustomFastText, CustomLottieView, CustomTouchableOpacity, ISkillCardFlipViewRef, SkillCardFlipView } from '../index.ts'
import { makeStyles } from './skill-card-tutorial.styles'

export interface ISkillCardTutorialProps {
  isSelf: boolean
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isForceDark?: boolean
  containerStyle?: StyleProp<ViewStyle>
  footerContainerStyle?: StyleProp<ViewStyle>
  onPress: () => void
}

export const SkillCardTutorial: FC<ISkillCardTutorialProps> = (props) => {
  const { isSelf, careerData, selfCareerData, isForceDark = false, containerStyle, footerContainerStyle, onPress } = props

  const { colors, isDark: isThemeDark } = useTheme()
  const isDark = isForceDark ? true : isThemeDark
  const styleColors = isForceDark ? defaultDarkColors : colors
  const styles = makeStyles(styleColors, isDark)

  const skillCardFlipViewRef = useRef<ISkillCardFlipViewRef>(null)

  const onInnerPress = useRef((): void => {
    skillCardFlipViewRef.current?.flipContainer?.()
  }).current

  return (
    <CustomTouchableOpacity style={[styles.Container, containerStyle]} onPress={onPress} activeOpacity={1}>
      <View style={[styles.FooterContainer, footerContainerStyle]}>
        <CustomTouchableOpacity style={styles.TapFlipContainer} onPress={onInnerPress}>
          <CustomFastText style={styles.TapFlipText}>Tap to flip the card</CustomFastText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.CloseButton} onPress={onPress}>
          <Icon name={'header-cross'} size={20} color={styleColors.palette.white}/>
        </CustomTouchableOpacity>
      </View>
      <CustomTouchableOpacity onPress={onInnerPress} activeOpacity={1}>
        <SkillCardFlipView
          ref={skillCardFlipViewRef}
          selfCareerData={selfCareerData}
          careerData={careerData}
          isSelf={isSelf}
          isForceDark={isForceDark}
          supportsFlip={true}
          isTutorialShown={true}
        />
        <CustomLottieView style={styles.PointerLottie} source={Lotties.HandPointerRipple} resizeMode={'contain'} loop={true} autoPlay={true} />
        <CustomLottieView style={styles.RotationLottie} source={Lotties.RotationFlip} resizeMode={'contain'} loop={true} autoPlay={true} />
      </CustomTouchableOpacity>
    </CustomTouchableOpacity>
  )
}
