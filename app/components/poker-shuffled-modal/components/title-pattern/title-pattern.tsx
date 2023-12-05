import { Image } from 'react-native'
import React, { useEffect } from 'react'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { WIDTH, styles } from './title-pattern.styles'
import { TITLE_PATTERN_DURATION } from '../../shuffled-constants'
import { CustomImage, CustomText } from '@components'
import { images } from '@utils'

const backgroundStyle = {
  blue: styles.TitlePatternBlue,
  chalk: styles.TitlePatternChalk,
  orange: styles.TitlePatternOrange,
  purple: styles.TitlePatternPurple,
}

const patternImage = {
  blue: images.title_pattern_blue,
  chalk: images.title_pattern_chalk,
  orange: images.title_pattern_orange,
  purple: images.title_pattern_purple,
}

const textStyle = {
  blue: styles.TitlePatternBlueText,
  chalk: styles.TitlePatternChalkText,
  orange: styles.TitlePatternOrangeText,
  purple: styles.TitlePatternPurpleText,
}

/**
 * TitlePattern component displays a title with a sliding animation and customizable background and text colors.
 * @param {string} props.title - The title text to be displayed.
 * @param {number} [props.delay=0] - The delay before the sliding animation starts, in milliseconds.
 * @param {string} [props.backgroundColor='purple'] - The background color for the title container. Should be one of 'chalk', 'blue', 'orange', or 'purple'.
 * @param {string} [props.textColor='chalk'] - The text color for the title. Should be one of 'chalk', 'blue', 'orange', or 'purple'.
 * @returns {JSX.Element} Returns the TitlePattern component.
 */
const TitlePattern = (props: TitlePatternProps): JSX.Element => {
  const { title = '', delay = 0, backgroundColor = 'purple', textColor = 'chalk' } = props

  const titleSlideSharedValue = useSharedValue(0)

  const slideIn = useDerivedValue(() => {
    return interpolate(titleSlideSharedValue.value, [0, 1], [WIDTH, 0])
  })

  const slideInTitleAnimationStyles = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: -slideIn.value }],
    }
  })
  useEffect(() => {
    titleSlideSharedValue.value = withDelay(
      delay,
      withTiming(1, {
        duration: TITLE_PATTERN_DURATION,
        easing: Easing.linear,
      }),
    )
  }, [])
  return (
    <Animated.View style={[styles.TitlePatternContainer, slideInTitleAnimationStyles]}>
      <CustomImage source={patternImage[textColor]} style={backgroundStyle[backgroundColor]} />
      <CustomText numberOfLines={1} style={textStyle[textColor]}>
        {title}
      </CustomText>
    </Animated.View>
  )
}

interface TitlePatternProps {
  title: string
  delay?: number
  backgroundColor: 'chalk' | 'blue' | 'orange' | 'purple'
  textColor: 'chalk' | 'blue' | 'orange' | 'purple'
}

export { TitlePattern }
