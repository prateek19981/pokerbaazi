import { View, ViewStyle } from 'react-native'
import React from 'react'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, delay, images } from '@utils'
import { CustomImage, CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, SlideInDown, SlideInLeft, SlideInRight, SlideInUp } from 'react-native-reanimated'
import { styles } from './poker-shuffled-highest-win-hand.styles'
import { TitlePattern } from '../title-pattern'
import { translate } from '@translate'
import MoneyChest from '../../assets/lotties/money-chest.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'
// lottie used
const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
  hole: 500,
  flop: 1000,
  turn: 1500,
  river: 2000,
  win: 2500,
  group1: 1300,
  group2: 1600,
  group3: 1900,
}
const ANIMATION_TIME = 500
export const PokerShuffledHighestWinHand = observer(() => {
  const store = useStores()
  const { lottieRef } = useLottieReinit(false)
  const { personalData } = store.PokerShuffledStore
  const { isRitGame, playerCard, tableCard1, tableCard2, } = personalData
  const hand2: Hand2 = {
    handGroup1: playerCard,
    handGroup2: tableCard1,
    handGroup3: tableCard2,
  }
  const translateStyle = (mulitplier) => ({ transform: [{ translateX: -mulitplier * 10 }] })
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.private_self_background_pattern_3} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.EmojiWithPodiumBackground}>
          <Animated.Image
            entering={BounceIn.delay(100).duration(600)}
            source={images.podium_orange}
            resizeMode={'contain'}
            style={styles.PodiumImageBackground}
          />
          <Animated.View style={styles.EmojiDefaultContainer}>
            {/* TODO: proper lottie for money chest */}
            <CustomLottieView ref = {lottieRef} autoPlay loop={false} source={MoneyChest} style={styles.AbsoluteFill} />
          </Animated.View>
        </View>

        {/* description */}
        <View>
          <TitlePattern title="THE VICTORIOUS HAND" delay={DELAY.slidingTitleText} backgroundColor="orange" textColor="blue" />
          {/* change on condition */}
          <Animated.View style={styles.CardHandGroupContainer}>
            {/* hand group 1 */}
            <Animated.View entering={SlideInDown.delay(DELAY.group1)} style={styles.FlexRowCenter}>
              <Card suitValue={hand2.handGroup1[0]} containerStyle={translateStyle(0)} />
              <Card suitValue={hand2.handGroup1[1]} containerStyle={translateStyle(1)} />
              <Card suitValue={hand2.handGroup1[2]} containerStyle={translateStyle(2)} />
              <Card suitValue={hand2.handGroup1[3]} containerStyle={translateStyle(3)} />
              <Card suitValue={hand2.handGroup1[4]} containerStyle={translateStyle(4)} />
              <Card suitValue={hand2.handGroup1[5]} containerStyle={translateStyle(5)} />
            </Animated.View>

            {/* hand2 handGroup1 2 and 3 */}
            <View>
              { tableCard1?.length
                ? <Animated.View entering={SlideInDown.delay(DELAY.group2)} style={styles.FlexRowCenter}>
                  <Card suitValue={hand2.handGroup2[0]} />
                  <View style={styles.CardGap} />
                  <Card suitValue={hand2.handGroup2[1]} />
                  <View style={styles.CardGap} />
                  <Card suitValue={hand2.handGroup2[2]} />
                  <View style={styles.CardGap} />
                  <Card suitValue={hand2.handGroup2[3]} />
                  <View style={styles.CardGap} />
                  <Card suitValue={hand2.handGroup2[4]} />
                </Animated.View>
                : <></>
              }
              {
              (isRitGame && tableCard2?.length)
                ? <>
                    <View style={styles.CardGap} />
                    <Animated.View entering={SlideInDown.delay(DELAY.group3)} style={styles.FlexRowCenter}>
                      <Card suitValue={hand2.handGroup3[0]} />
                      <View style={styles.CardGap} />
                      <Card suitValue={hand2.handGroup3[1]} />
                      <View style={styles.CardGap} />
                      <Card suitValue={hand2.handGroup3[2]} />
                      <View style={styles.CardGap} />
                      <Card suitValue={hand2.handGroup3[3]} />
                      <View style={styles.CardGap} />
                      <Card suitValue={hand2.handGroup3[4]} />
                    </Animated.View>
                  </>
                : <></>
              }
            </View>
          </Animated.View>

          <View style={styles.WonContainer}>
            <Animated.View entering={SlideInLeft.duration(ANIMATION_TIME).delay(DELAY.win)}>
              <CustomText style={styles.DescriptionWhite}>{'You won'}</CustomText>
            </Animated.View>
            <Animated.View entering={SlideInRight.duration(ANIMATION_TIME).delay(DELAY.win)}>
              <GradientText style={styles.AmountGradient}>{translate('common.rupee')} {convertNumberToCommasKLC(Math.round(personalData?.biggestWinAmount))}</GradientText>
            </Animated.View>
          </View>
        </View>
      </View>
    </View>
  )
})

const Card = (props: CardProps) => {
  const { suitValue, containerStyle = {} } = props
  if (!suitValue)
    return <View style={[styles.CardStyle, containerStyle]}></View>
  const imageSource = images?.[`image_deck_1_${suitValue?.toLowerCase()}`]
  return (
      <View style={[styles.CardStyle, containerStyle]}>
      <CustomImage source={imageSource} style={styles.AbsoluteFill} />
    </View>
  )
}

type Value = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'j' | 'q' | 'k' | 'a'
type Suit = 's' | 'd' | 'h' | 'c'
interface CardProps {
  containerStyle?: ViewStyle
  suitValue:`${Suit}${Value}`
}
interface Hand {
  hole: `${Suit}${Value}`[]
  flop: `${Suit}${Value}`[]
  turn: `${Suit}${Value}`[]
  river: `${Suit}${Value}`[]
}
interface Hand2 {
  handGroup1: `${Suit}${Value}`[]
  handGroup2: `${Suit}${Value}`[]
  handGroup3: `${Suit}${Value}`[]
}
