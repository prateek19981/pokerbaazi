import React, { forwardRef, useRef, useImperativeHandle, ForwardedRef, Ref } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue, Extrapolate, cancelAnimation } from 'react-native-reanimated'
import { cards, DeckType, CardType } from './block-card.assets'
import { colors } from '@theme'
import { Device, TOGGLE, RANDOM, AnimationConfig, animateTiming, images } from '@utils'
import { styles } from './block-card.styles'
import { StaticPoint } from '../../import/use-game-points'
import { CustomImage, ReanimatedCustomImage } from '@components'

// Explicitly allow shadowOffset.
// https://github.com/nandorojo/moti/issues/155#issuecomment-1018630111
Animated.addWhitelistedUIProps({ shadowOffset: true })

const VISIBILITY_SCALE = 0.5
const SHADE_OPACITY = 0.35
const BEZEL_OPACITY = 1.00

const ALL_DECKS = Object.keys(cards) as DeckType[]
const ALL_CARDS = Object.keys(cards['classic']) as CardType[]
const BlockCardStyle = styles

export { DeckType, CardType, BlockCardStyle, ALL_DECKS, ALL_CARDS }

export enum BlockCardSize {
  Large = 'ContainerLarge', // 50 x 70
  Larger = 'ContainerLarger', // 45 x 63
  Default = 'ContainerDefault', // 35 x 49
  Smaller = 'ContainerSmaller', // 30 x 42
  Small = 'ContainerSmall', // 25 x 35
}

export enum BlockCardVisibilityAnimationType {
  Default = 'default',
  Top = 'top',
  Right = 'right',
  Bottom = 'bottom',
  Left = 'left',
  TopReversed = 'top-reversed',
  RightReversed = 'right-reversed',
  BottomReversed = 'bottom-reversed',
  LeftReversed = 'left-reversed',
  Reset = 'reset',
}

export enum BlockCardAngleAnimationType {
  Default = 'default',
  Fantasy = 'fantasy'
}

export enum BlockCardFlipAnimationType {
  Left = 'left',
  Right = 'right',
}

export interface BlockCardVars {
  id: string,
  width: number,
  height: number,
  positionX: SharedValue<number>,
  positionY: SharedValue<number>,
  visibilityType: SharedValue<string>,
  visibilityProgress: SharedValue<number>,
  angleProgress: SharedValue<number>,
  scaleProgress: SharedValue<number>,
  flipProgress: SharedValue<number>,
  shadeProgress: SharedValue<number>,
  bezelProgress: SharedValue<number>,
}

export interface BlockCardRef {
  getVariables?: () => BlockCardVars,
  getCard?: () => CardType
  setCard?: (card: CardType | typeof RANDOM) => void
  getDeck?: () => DeckType
  setDeck?: (backDeck: DeckType | typeof RANDOM, frontDeck?: DeckType) => void
  getPosition?: () => StaticPoint
  setPosition?:(point: StaticPoint, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animationConfig?: AnimationConfig, animationType?: BlockCardVisibilityAnimationType) => Promise<void>
  getAngle?: () => boolean
  setAngle?: (value: number, animationConfig?: AnimationConfig, animationType?: BlockCardAngleAnimationType) => Promise<void>
  getScale?: () => boolean
  setScale?: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  getFlip?: () => boolean
  setFlip?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  getShade?: () => boolean
  setShade?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  getBezel?: () => boolean
  setBezel?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  getShadow: () => number
  setShadow: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  pauseAnimation: () => void
}

export interface BlockCardProps {
  id: string
  card?: CardType
  deck?: DeckType
  emergence?: SharedValue<number>
  size?: BlockCardSize
  position?: StaticPoint
  visibility?: boolean
  angle?: number
  scale?: number
  flip?: boolean
  shade?: boolean
  bezel?: boolean
  style?: StyleProp<ViewStyle>
  supportFlip?: boolean
  supportShade?: boolean
  supportBezel?: boolean
  supportDoubleFace?: boolean
  supportShadowAnimation?: boolean
  supportShadow?: boolean
  blocksNotInitialized: Animated.SharedValue<boolean>,
  ref: Ref<BlockCardRef>
}

export const BlockCard: React.FunctionComponent<BlockCardProps> = forwardRef((props: BlockCardProps, ref: ForwardedRef<BlockCardRef>) => {

  const { id, size = BlockCardSize.Large, card = 'CB', deck = 'classic', style } = props
  const { supportFlip = true, supportShade = true, supportBezel = true, supportDoubleFace = false } = props
  const { emergence, position = { x: 0, y: 0 }, visibility = true, angle = 0, scale = 1.00, flip = false, shade = false, bezel = false } = props
  const { supportShadow = true, supportShadowAnimation = true } = props

  const sizeStyle = {
    width: styles[size].width,
    height: styles[size].height,
    borderRadius: styles[size].borderRadius,
  }
  const backImageSource = cards[deck]['CB']
  const cardImageSource = cards[deck][card]

  const cardImageRef = useRef(null)
  const backImageRef = useRef(null)

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)

  const visibilityType = useSharedValue(undefined, true)
  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const angleType = useSharedValue(BlockCardAngleAnimationType.Default, true)
  const angleProgress = useSharedValue(angle, true)
  const scaleProgress = useSharedValue(scale, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipProgress = supportFlip && useSharedValue(flip ? 1 : 0, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipType = supportFlip && useSharedValue(BlockCardFlipAnimationType.Right, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadeProgress = supportShade && useSharedValue(shade ? 1 : 0, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const bezelProgress = supportBezel && useSharedValue(bezel ? 1 : 0, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadowProgress = supportShadowAnimation && useSharedValue(0, true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const enableElevation = supportShadowAnimation && useSharedValue(1, true)

  const cardValueRef = useRef<CardType>(card as CardType)
  const deckBackValueRef = useRef<DeckType>(deck as DeckType)
  const deckFrontValueRef = useRef<DeckType>(deck as DeckType)
  const positionValueRef = useRef<StaticPoint>(position)
  const visibilityValueRef = useRef<boolean>(visibility)
  const shadowValueRef = useRef<number>(0)
  const angleValueRef = useRef<number>(angle)
  const scaleValueRef = useRef<number>(scale)
  const flipValueRef = useRef<boolean>(flip)
  const shadeValueRef = useRef<boolean>(shade)
  const bezelValueRef = useRef<boolean>(bezel)

  const cardContainerStyle = useAnimatedStyle(() => {
    const isReset = /(reset)$/.test(visibilityType.value)

    const scale = scaleProgress.value * interpolate(visibilityProgress.value, [0, 1], [VISIBILITY_SCALE, 1])
    const _emergence = emergence ? emergence.value : 1
    const translateX = _emergence * positionX.value * (isReset ? scale : 1)
    const translateY = _emergence * positionY.value * (isReset ? scale : 1)
    const opacity = interpolate(_emergence, [0.5, 1], [0, 1], Extrapolate.CLAMP) * visibilityProgress.value

    // const angleOffset = (sizeStyle.height / 2) * scaleProgress.value
    // const angleRotate = { rotateZ: `${_emergence * angleProgress.value}deg` }
    // const angleAdditionalAnimation = angleType.value === BlockCardAngleAnimationType.Fantasy
    //   ? [{ translateY: +angleOffset }, angleRotate, { translateY: -angleOffset }]
    //   : [angleRotate]

    return Device.isIOS ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale },
        // ...angleAdditionalAnimation,
        // ...visibilityAdditionalAnimation,
      ],
    } : {
      opacity,
      translateX,
      translateY,
      scaleX: scale,
      scaleY: scale,
    }

  })

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const cardFlipStyle = supportFlip && useAnimatedStyle(() => {
    const rotate = !supportDoubleFace ? interpolate(
      flipProgress.value,
      [0, 0.5, 0.5, 1],
      flipType.value === BlockCardFlipAnimationType.Left ? [0, 90, -90, 0] : [0, -90, 90, 0],
      Extrapolate.CLAMP,
    ) : flipType.value === BlockCardFlipAnimationType.Left ? flipProgress.value * 180 : flipProgress.value * -180
    return {
      transform: [{ rotateY: `${rotate}deg` }]
    }
  })

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const backFlipStyle = (!supportDoubleFace && {}) || useAnimatedStyle(() => {
    return { transform: [{ rotateY: `${180 + flipProgress.value * 180}deg` }] }
  })

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadeStyle = supportShade ? useAnimatedStyle(() => {
    return { opacity: interpolate(shadeProgress.value, [0, 1], [0, SHADE_OPACITY]) }
  }) : {}

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const bezelStyle = supportBezel ? useAnimatedStyle(() => {
    return { opacity: interpolate(bezelProgress.value, [0, 1], [0, BEZEL_OPACITY]) }
  }) : {}

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadowStyle = supportShadow ? (supportShadowAnimation ? useAnimatedStyle(() => {
    const _emergence = emergence ? emergence.value : 1
    const shadowOpacity = _emergence * (shadowProgress.value * 0.58)
    const shadowRadius = _emergence * (shadowProgress.value * 16)
    const height = _emergence * (shadowProgress.value * 12)
    const elevation = enableElevation.value * _emergence * (shadowProgress.value * 24)

    return {
      backgroundColor: 'transparent',
      elevation,
      shadowRadius,
      shadowOpacity,
      shadowColor: colors.palette.shadowColor,
      shadowOffset: { width: 0, height },
    }
  }
  ) : {
    backgroundColor: 'transparent',
    shadowColor: colors.palette.shadowColor,
    shadowOpacity: 0.58,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 12 },
    elevation: enableElevation.value ? 24 : 0,
  }) : {}

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        id,
        width: styles[size].width,
        height: styles[size].height,
        margin: styles[size].margin,
        positionX,
        positionY,
        visibilityType,
        visibilityProgress,
        angleProgress,
        scaleProgress,
        flipProgress,
        shadeProgress,
        bezelProgress,
      }
    },

    getCard: () => {
      return cardValueRef.current
    },

    setCard: (card: CardType | typeof RANDOM) => {
      if (!cardImageRef.current) {
        return
      }
      if (card === RANDOM) {
        const allCards = ALL_CARDS.filter(item => item !== cardValueRef.current)
        card = allCards[Math.round(Math.random() * (allCards.length - 1))] as CardType
      }
      if (cardImageRef.current && (card !== cardValueRef.current)) {
        if (!cards[deckFrontValueRef.current] || !cards[deckFrontValueRef.current][card]) {
          return
        }
        cardValueRef.current = card
        if (supportDoubleFace || !flipValueRef.current) {
          cardImageRef.current.setNativeProps({ source: cards[deckFrontValueRef.current][card] })
        }
      }
    },

    getDeck: () => {
      return deckBackValueRef.current
    },

    setDeck: (backDeck: DeckType | typeof RANDOM, frontDeck?: DeckType) => {
      if (backDeck === RANDOM) {
        const allDecks = ALL_DECKS.filter(item => item !== deckBackValueRef.current)
        backDeck = allDecks[Math.round(Math.random() * (allDecks.length - 1))] as DeckType
      }
      if (cardImageRef.current && (backDeck !== deckBackValueRef.current || frontDeck !== deckFrontValueRef.current)) {
        deckBackValueRef.current = backDeck || deckBackValueRef.current
        deckFrontValueRef.current = frontDeck || backDeck || deckFrontValueRef.current
        if (!supportDoubleFace) {
          const card = flipValueRef.current ? 'CB' : cardValueRef.current
          const deck = flipValueRef.current ? deckBackValueRef.current : deckFrontValueRef.current
          cardImageRef.current?.setNativeProps({ source: cards[deck][card] })
        } else {
          backImageRef.current?.setNativeProps({ source: cards[deckBackValueRef.current]['CB'] })
          cardImageRef.current?.setNativeProps({ source: cards[deckFrontValueRef.current][cardValueRef.current] })
        }
      }
    },

    getPosition: () => {
      return positionValueRef.current
    },

    setPosition: async (point: StaticPoint, animationConfig?: AnimationConfig): Promise<void> => {

      if (positionValueRef.current.x === point.x && positionValueRef.current.y === point.y) {
        return
      }

      positionValueRef.current = { x: point.x, y: point.y }
      // animationConfig = { duration: MOVE_DURATION }
      await Promise.all([
        animateTiming(positionX, point.x, animationConfig),
        animateTiming(positionY, point.y, animationConfig)
      ])
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig, animationType: BlockCardVisibilityAnimationType = undefined): Promise<void> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      visibilityType.value = animationType
      visibilityValueRef.current = (value === TOGGLE) ? !visibilityValueRef.current : value
      // animationConfig = { duration: value ? SHOW_DURATION : HIDE_DURATION }
      await animateTiming(visibilityProgress, toValue, animationConfig)
    },

    getAngle: () => {
      return flipValueRef.current
    },

    setAngle: async (value: number, animationConfig?: AnimationConfig, animationType: BlockCardAngleAnimationType = BlockCardAngleAnimationType.Default): Promise<void> => {
      if (value === angleValueRef.current) {
        return
      }

      angleType.value = animationType
      angleValueRef.current = value
      //  animationConfig = { duration: ANGLE_DURATION }
      await animateTiming(angleProgress, value, animationConfig)
    },

    getScale: () => {
      return flipValueRef.current
    },

    setScale: async (value: number, animationConfig?: AnimationConfig): Promise<void> => {
      if (value === scaleValueRef.current) {
        return
      }

      scaleValueRef.current = value
      // animationConfig = { duration: SCALE_DURATION }
      await animateTiming(scaleProgress, value, animationConfig)
    },

    getFlip: () => {
      return flipValueRef.current
    },

    setFlip: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig, animationType: BlockCardFlipAnimationType = BlockCardFlipAnimationType.Right): Promise<void> => {
      if (!supportFlip) {
        return Promise.reject(new Error("Card component doesn't support flip animation. Please set `supportFlip` prop to true."))
      }

      if (value === flipValueRef.current && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      flipType.value = animationType
      flipValueRef.current = value = (value === TOGGLE) ? !flipValueRef.current : value
      // animationConfig = { duration: FLIP_DURATION }

      if (supportDoubleFace) {
        await animateTiming(flipProgress, toValue, animationConfig)
      } else {
        // animationConfig.duration = (animationConfig.duration / 2)
        await animateTiming(flipProgress, 0.5, animationConfig)
        const source = value ? cards[deckBackValueRef.current]['CB'] : cards[deckFrontValueRef.current][cardValueRef.current]
        cardImageRef.current?.setNativeProps({ source })
        await animateTiming(flipProgress, toValue, animationConfig)
      }
    },

    getShade: () => {
      return shadeValueRef.current
    },

    setShade: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (!supportShade) {
        throw new Error('Card component doesn\'t support shade animation. Please set `supportShade` prop to true.')
      }

      if (shadeValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      shadeValueRef.current = (value === TOGGLE) ? !shadeValueRef.current : value
      //   animationConfig = { duration: SHADE_DURATION }
      await animateTiming(shadeProgress, toValue, animationConfig)
    },

    getBezel: () => {
      return bezelValueRef.current
    },

    setBezel: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (!supportBezel) {
        throw new Error('Card component doesn\'t support bezel animation. Please set `supportBezel` prop to true.')
      }

      if (bezelValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      bezelValueRef.current = (value === TOGGLE) ? !bezelValueRef.current : value

      // animationConfig = { duration: BEZEL_DURATION }
      await animateTiming(bezelProgress, toValue, animationConfig)
    },

    getShadow: () => {
      return shadowValueRef.current
    },

    setShadow: async (value: number, elevation?: boolean, animationConfig?: AnimationConfig): Promise<void> => {
      if (!supportShadowAnimation) {
        throw new Error('Card component doesn\'t support shade animation. Please set `supportShadowAnimation` prop to true.')
      }

      if (shadowValueRef.current === value) {
        return
      }

      enableElevation.value = elevation ? 1 : 0
      shadowValueRef.current = value

      //  animationConfig = { duration: SHADE_DURATION }
      await animateTiming(shadowProgress, value, animationConfig)
    },

    pauseAnimation: () => {
      const sharedValueArray:Array<SharedValue<any>|false> = [positionX, positionY, visibilityType, visibilityProgress, angleType, angleProgress, scaleProgress, flipProgress, flipType, shadeProgress, bezelProgress, shadeProgress, enableElevation]
      sharedValueArray.forEach((sharedVal) => {
        if (sharedVal) {
          cancelAnimation(sharedVal)
        }
      })
    }

  }))

  return (
    <Animated.View style={[styles.Container, style, sizeStyle, cardContainerStyle, !supportFlip && shadowStyle]}>
      {supportFlip ? <>
        {
          supportDoubleFace && (
            <ReanimatedCustomImage style={[styles.CardSide, backFlipStyle, shadowStyle, sizeStyle, styles.Backer]} resizeMode={'contain'} ref={backImageRef} source={backImageSource} />
          )
        }
        <Animated.View style={[styles.CardSide, cardFlipStyle, shadowStyle]}>
          {cardImageSource && <CustomImage style={[sizeStyle, styles.Backer]} resizeMode={'contain'} ref={cardImageRef} source={cardImageSource} />}
          {supportBezel && <Animated.View style={[sizeStyle, styles.Bezel, bezelStyle]}>
            <ReanimatedCustomImage style={[sizeStyle, styles.Highlight]} source={images['image_highlight_overlay']} resizeMode="contain" />
          </Animated.View>}
          {supportShade && <Animated.View style={[sizeStyle, styles.Shade, shadeStyle]} />}
        </Animated.View>
      </> : <>
        {cardImageSource && <CustomImage style={styles.Backer} resizeMode={'contain'} ref={cardImageRef} source={cardImageSource} />}
        {supportBezel && <Animated.View style={[sizeStyle, styles.Bezel, bezelStyle]}>
            <ReanimatedCustomImage style={[sizeStyle, styles.Highlight]} source={images['image_highlight_overlay']} resizeMode="stretch" />
          </Animated.View>}
        {supportShade && <Animated.View style={[sizeStyle, styles.Shade, shadeStyle]} />}
      </>}
    </Animated.View>
  )

})
