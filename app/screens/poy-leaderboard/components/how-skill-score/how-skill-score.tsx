import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { useCallback, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { makeStyles } from './how-skill-score.styles'

const DEFAULT_OPEN_HEIGHT = 120

export interface LayoutEvent {
  nativeEvent: {
    layout: {
      height: number
    }
  }
}
export interface ISkillPoint {
  imageUri: string
  title: string
  subTitle?: string
  weight: number
  description: string
  key: string
}

export interface HowSkillScoreProps {
  title: string
  subTitleText: string[]
  points: ISkillPoint[]
  eventFunction: (eventName: string) => void
}
export const HowSkillScore: React.FC<HowSkillScoreProps> = ({ title, subTitleText = [], points = [], eventFunction }) => {
  const [isSkillPointerView, setIsSkillPointerView] = useState(false)
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const contentHeight = useSharedValue(DEFAULT_OPEN_HEIGHT) // Shared value for animation.
  const measuredHeight = useSharedValue(0) // Measured height of the content.

  const animatedStyle = useAnimatedStyle(() => ({
    height: withTiming(!isSkillPointerView ? DEFAULT_OPEN_HEIGHT : measuredHeight.value, { duration: 300 })
  }))

  const toggleCollapse = (): void => {
    setIsSkillPointerView((prev) => !prev)
  }

  const handleLayout = useCallback(
    (event: LayoutEvent) => {
      const { height } = event.nativeEvent.layout
      measuredHeight.value = height // Store the measured content height.
      if (isSkillPointerView) {
        contentHeight.value = height // Initialize to expanded height.
      }
    },
    [isSkillPointerView, measuredHeight, contentHeight]
  )

  return (
    <CustomView style={styles.HowSkillScore}>
      <CustomText style={styles.TitleText}>{title}</CustomText>
      {subTitleText.map((el, index) => (
        <CustomView style={styles.SkillPointerRow} key={index}>
          <CustomView style={styles.SkillDotStyle} />
          <CustomText style={styles.SubText}>{el}</CustomText>
        </CustomView>
      ))}
      <CustomView style={styles.SkillPointerRules}>
        <Animated.View style={animatedStyle}>
          <CustomView onLayout={handleLayout}>
            {points.map((el, index) => (
              <CustomView style={[styles.RuleCard, index < points.length - 1 && styles.RuleCardBorder]} key={index}>
                <CustomImage style={styles.RuleCardImg} source={{ uri: el?.imageUri }} />
                <CustomView style={styles.WeightView}>
                  <CustomView style={styles.WeightRow}>
                    <CustomView style={styles.NameRow}>
                      <CustomText style={styles.RuleCardTitle}>{el?.title}</CustomText>
                      {el.subTitle ? <CustomText style={styles.RuleCardSubTitle}>{el?.subTitle}</CustomText> : null}
                    </CustomView>
                    <CustomText style={styles.RuleCardWeight}>{`${!isSkillPointerView ? 'Wgt' : 'Weight'}: ${el.weight}`}</CustomText>
                  </CustomView>
                  <CustomText style={styles.RuleCardDescription}>{el?.description}</CustomText>
                </CustomView>
              </CustomView>
            ))}
          </CustomView>
        </Animated.View>
        {!isSkillPointerView && <LinearGradient style={styles.MaskView} colors={[colors.palette.blueF4F, colors.palette.blueF4]} />}
      </CustomView>
      <CustomButton
        onPress={() => {
          eventFunction(!isSkillPointerView ? 'view_more' : 'view_less')
          toggleCollapse()
        }}
        title={!isSkillPointerView ? 'View more' : 'View less'}
        type="solid"
        style={[styles.ViewButton, !isSkillPointerView && styles.NoMarginViewButton]}
        titleStyle={styles.ViewButtonText}
      />
    </CustomView>
  )
}
