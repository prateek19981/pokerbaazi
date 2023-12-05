import { View } from 'react-native'
import React, { useEffect } from 'react'
import Animated, {
  SlideInLeft,
  SlideInRight,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { WIDTH, gradientTextColor, styles } from './poker-shuffled-lakhpatis.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { RadialGradientBackground, CustomImage, CustomText, GradientText } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 1000,
  slidingTitleText: 1000,
  descriptionText: 1500,
}

export const PokerShuffledLakhpatis = observer(() => {
  const store = useStores()
  const { winners10Lac, winners20Lac, winners30Lac, winners1Lac } = store.PokerShuffledStore?.publicData || {}
  const slide = useSharedValue(0)

  useEffect(() => {
    slide.value = withDelay(500, withTiming(1, { duration: 500 }))
  }, [])

  const scaleWidthLineAnimationStyle = useAnimatedStyle(() => ({
    width: interpolate(slide.value, [0, 1], [0, WIDTH - 100]),
    opacity: interpolate(slide.value, [0, 1], [0, 1]),
  }))
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.orange} />
        <PokerShuffledSingleSlidingImage source={images.public_lakhpatis_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.ScreenWidth}>

            <View>
              <Animated.View entering={SlideInLeft.delay(1000)}>
                <CustomText style={styles.TextBlueMedium48}>{'Lakhpatis'}</CustomText>
              </Animated.View>
              <Animated.View entering={SlideInRight.delay(1000)}>
                <CustomText style={styles.TextWhiteMedium48}>{'of the Year'}</CustomText>
              </Animated.View>
              <Animated.View style={[styles.LineContainer, scaleWidthLineAnimationStyle]}>
                <CustomImage source={images.club_and_heart_blue} style={styles.DoubleSuitStyle} />
                <View style={styles.Line} />
                <CustomImage source={images.diamond_and_spade_blue} style={styles.DoubleSuitStyle} />
              </Animated.View>
            </View>

            <View style={styles.LakhpatiFirstContainer}>
              <Animated.View entering={SlideInRight.delay(2000)}>
                <CustomText style={styles.TextWhiteMedium41}>{'Players won 1 LAC+'}</CustomText>
              </Animated.View>
              <Animated.View entering={SlideInLeft.delay(2000)}>
                <GradientText gradientColors={gradientTextColor} style={styles.GradientBold}>
                  {`${convertNumberToCommasKLC(Math.round(winners1Lac))} ${winners1Lac === 1 ? 'Time' : 'Times'}`}
                </GradientText>
              </Animated.View>
            </View>

            <View style={styles.LakhpatiDetailsContainer}>
              <Animated.View entering={SlideInRight.delay(3000)}>
                <CustomText style={styles.TextWhiteMedium41}>{'Players won 10 LAC+'}</CustomText>
              </Animated.View>
              <Animated.View entering={SlideInLeft.delay(3000)}>
                <GradientText gradientColors={gradientTextColor} style={styles.GradientBold}>
                  {`${convertNumberToCommasKLC(Math.round(winners10Lac))} ${winners10Lac === 1 ? 'Time' : 'Times'}`}
                </GradientText>
              </Animated.View>
            </View>

            <View style={styles.LakhpatiDetailsContainer}>
              <Animated.View entering={SlideInRight.delay(4000)}>
                <CustomText style={styles.TextWhiteMedium41}>{'Players won 20 LAC+'}</CustomText>
              </Animated.View>
              <Animated.View entering={SlideInLeft.delay(4000)}>
                <GradientText gradientColors={gradientTextColor} style={styles.GradientBold}>
                  {`${convertNumberToCommasKLC(Math.round(winners20Lac))} ${winners20Lac === 1 ? 'Time' : 'Times'}`}
                </GradientText>
              </Animated.View>
            </View>

            <View style={styles.LakhpatiDetailsContainer}>
            <Animated.View entering={SlideInRight.delay(5000)}>
              <CustomText style={styles.TextWhiteMedium41}>{'Players won 30 LAC+'}</CustomText>
            </Animated.View>
            <Animated.View entering={SlideInLeft.delay(5000)}>
              <GradientText gradientColors={gradientTextColor} style={styles.GradientBold}>
                {`${convertNumberToCommasKLC(Math.round(winners30Lac))} ${winners30Lac === 1 ? 'Time' : 'Times'}`}
              </GradientText>
            </Animated.View>
            </View>
        </View>
      </View>
    </View>
  )
})
