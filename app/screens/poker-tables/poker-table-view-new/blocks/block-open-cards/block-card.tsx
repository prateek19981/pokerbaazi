import React, { forwardRef, useRef, useImperativeHandle, ForwardedRef, Ref } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, withTiming, SharedValue, withSequence, Extrapolate, withDelay, runOnJS } from 'react-native-reanimated'
import { cards, DeckType, CardType } from './block-card.assets'
import { TOGGLE, RANDOM, AnimationConfig } from '../common/common'
import { CustomFastImage, ReanimatedFastImage } from '../../../../../components/custom-fast-image'
import { colors } from '@theme'
import { styles } from './block-card.styles'
import { StaticPoint } from '../../import/use-game-points'

const FLIP_PERSPECTIVE = 250
const VISIBILITY_SCALE = 0.5
const SHADE_OPACITY = 0.35
const BEZEL_OPACITY = 1.00
const MOVE_DURATION = 250
const SHOW_DURATION = 250
const HIDE_DURATION = 250
const ANGLE_DURATION = 250
const SCALE_DURATION = 250
const FLIP_DURATION = 500
const SHADE_DURATION = 50
const BEZEL_DURATION = 50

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
  setPosition?:(point: StaticPoint, animationConfig?: AnimationConfig) => Promise<{ x: SharedValue<number>, y: SharedValue<number>}>
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animationConfig?: AnimationConfig, animationType?: BlockCardVisibilityAnimationType) => Promise<SharedValue<number>>
  getAngle?: () => boolean
  setAngle?: (value: number, animationConfig?: AnimationConfig, animationType?: BlockCardAngleAnimationType) => Promise<SharedValue<number>>
  getScale?: () => boolean
  setScale?: (value: number, animationConfig?: AnimationConfig) => Promise<SharedValue<number>>
  getFlip?: () => boolean
  setFlip?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<SharedValue<number>>
  getShade?: () => boolean
  setShade?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<SharedValue<number>>
  getBezel?: () => boolean
  setBezel?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<SharedValue<number>>
  getShadow: () => number
  setShadow: (value: number, animationConfig?: AnimationConfig) => Promise<SharedValue<number>>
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

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)

  const visibilityType = useSharedValue(undefined)
  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const angleType = useSharedValue(BlockCardAngleAnimationType.Default)
  const angleProgress = useSharedValue(angle)
  const scaleProgress = useSharedValue(scale)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipProgress = supportFlip && useSharedValue(flip ? 1 : 0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipType = supportFlip && useSharedValue(BlockCardFlipAnimationType.Right)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadeProgress = supportShade && useSharedValue(shade ? 1 : 0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const bezelProgress = supportBezel && useSharedValue(bezel ? 1 : 0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadowProgress = supportShadowAnimation && useSharedValue(0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const enableElevation = supportShadowAnimation && useSharedValue(1)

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
    let visibilityAdditionalAnimation

    const isReset = /(reset)$/.test(visibilityType.value)

    const scale = scaleProgress.value * interpolate(visibilityProgress.value, [0, 1], [VISIBILITY_SCALE, 1])
    const _emergence = emergence ? emergence.value : 1
    const translateX = _emergence * positionX.value * (isReset ? scale : 1)
    const translateY = _emergence * positionY.value * (isReset ? scale : 1)
    const opacity = interpolate(_emergence, [0.5, 1], [0, 1], Extrapolate.CLAMP) * visibilityProgress.value

    if (visibilityType.value === undefined || isReset) {
      visibilityAdditionalAnimation = []
    } else {
      const rotationAngle = /^(top|right)/.test(visibilityType.value) ? 90 : -90
      const translationPercent = /^(top|left)/.test(visibilityType.value) ? -1 / 2 : 1 / 2
      const translateOption = /^(top|bottom)/.test(visibilityType.value) ? 'translateY' : 'translateX'
      const rotateOption = /^(top|bottom)/.test(visibilityType.value) ? 'rotateX' : 'rotateY'
      const reverseMultiplier = /(-reversed)$/.test(visibilityType.value) ? -1 : 1
      const translationDistance = /^(top|bottom)/.test(visibilityType.value) ? sizeStyle.height : sizeStyle.width

      visibilityAdditionalAnimation = [
        { [translateOption]: (translationDistance * translationPercent) * (1 - visibilityProgress.value) },
        { [rotateOption]: `${reverseMultiplier * rotationAngle * (1 - visibilityProgress.value)}deg` },
        { perspective: FLIP_PERSPECTIVE },
      ]

      // if (visibilityProgress.value > 0.05 || visibilityProgress.value < 0.95) {
      //   visibilityAdditionalAnimation.push()
      // }
    }

    // const angleOffset = (sizeStyle.height / 2) * scaleProgress.value
    // const angleRotate = { rotateZ: `${_emergence * angleProgress.value}deg` }
    // const angleAdditionalAnimation = angleType.value === BlockCardAngleAnimationType.Fantasy
    //   ? [{ translateY: +angleOffset }, angleRotate, { translateY: -angleOffset }]
    //   : [angleRotate]

    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale },
        // ...angleAdditionalAnimation,
        ...visibilityAdditionalAnimation,
      ],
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
    shadowOffset: {
      width: 0,
      height: 12,
    },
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
        if (!cards[deckBackValueRef.current] || !cards[deckBackValueRef.current][card]) {
          return
        }
        cardValueRef.current = card
        if (supportDoubleFace || !flipValueRef.current) {
          cardImageRef.current.setNativeProps({ source: cards[deckBackValueRef.current][card] })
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

    setPosition(point: StaticPoint, animationConfig?: AnimationConfig): Promise<{ x: SharedValue<number>, y: SharedValue<number>}> {

      if (positionValueRef.current.x === point.x && positionValueRef.current.y === point.y) {
        return Promise.resolve({ x: positionX, y: positionY })
      }

      return new Promise((resolve) => {
        let i = 0
        const end = (isWait = false) => {
          if (isWait && i++ < 1) return

          positionValueRef.current = { x: point.x, y: point.y }
          resolve({ x: positionX, y: positionY })
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: MOVE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          positionX.value = point.x
          positionY.value = point.y
          return end()
        }
        let newPositionX = withTiming(point.x, animationConfig, () => runOnJS(end)(true))
        let newPositionY = withTiming(point.y, animationConfig, () => runOnJS(end)(true))
        if (animationConfig.delay > 0) {
          newPositionX = withDelay(animationConfig.delay, newPositionX)
          newPositionY = withDelay(animationConfig.delay, newPositionY)
        }
        positionX.value = newPositionX
        positionY.value = newPositionY
      })
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig, animationType: BlockCardVisibilityAnimationType = undefined): Promise<SharedValue<number>> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return Promise.resolve(visibilityProgress)
      }

      return new Promise((resolve) => {
        const toValue = value ? 1 : 0
        visibilityType.value = animationType

        const end = () => {
          visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
          resolve(visibilityProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: value ? SHOW_DURATION : HIDE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          visibilityProgress.value = toValue
          return end()
        }

        const newVisibilityProgress = withTiming(toValue, animationConfig, () => runOnJS(end)())
        visibilityProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newVisibilityProgress)
          : newVisibilityProgress
      })
    },

    getAngle: () => {
      return flipValueRef.current
    },

    setAngle: (value: number, animationConfig?: AnimationConfig, animationType: BlockCardAngleAnimationType = BlockCardAngleAnimationType.Default): Promise<SharedValue<number>> => {
      if (value === angleValueRef.current) {
        return Promise.resolve(angleProgress)
      }

      return new Promise((resolve) => {
        angleType.value = animationType

        const end = () => {
          angleValueRef.current = value
          resolve(angleProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: ANGLE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          angleProgress.value = value
          return end()
        }

        const newAngleProgress = withTiming(value, animationConfig, () => runOnJS(end)())
        angleProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newAngleProgress)
          : newAngleProgress
      })
    },

    getScale: () => {
      return flipValueRef.current
    },

    setScale: (value: number, animationConfig?: AnimationConfig): Promise<SharedValue<number>> => {
      if (value === scaleValueRef.current) {
        return Promise.resolve(scaleProgress)
      }

      return new Promise((resolve) => {
        const end = () => {
          scaleValueRef.current = value
          resolve(scaleProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: SCALE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          scaleProgress.value = value
          return end()
        }

        const newScaleProgress = withTiming(value, animationConfig, () => runOnJS(end)())
        scaleProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newScaleProgress)
          : newScaleProgress
      })
    },

    getFlip: () => {
      return flipValueRef.current
    },

    setFlip: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig, animationType: BlockCardFlipAnimationType = BlockCardFlipAnimationType.Right): Promise<SharedValue<number>> => {
      if (!supportFlip) {
        return Promise.reject(new Error('Card component doesn\'t support flip animation. Please set `supportFlip` prop to true.'))
      }

      if (value === flipValueRef.current && value !== TOGGLE) {
        return Promise.resolve(flipProgress)
      }

      return new Promise((resolve) => {
        const toValue = value ? 1 : 0
        flipType.value = animationType

        const end = () => {
          flipValueRef.current = value = (value === TOGGLE) ? !flipValueRef.current : value
          resolve(flipProgress)
        }

        const setSource = () => {
          const source = value ? cards[deckBackValueRef.current]['CB'] : cards[deckFrontValueRef.current][cardValueRef.current]
          cardImageRef.current?.setNativeProps({ source })
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: FLIP_DURATION }
        } else if (typeof animationConfig !== 'object') {
          flipProgress.value = toValue
          setSource()
          end()
          return
        }

        if (!supportDoubleFace) animationConfig.duration = (animationConfig.duration / 2)

        const newFlipProgress = !supportDoubleFace ? withSequence(
          withTiming(0.5, animationConfig, () => runOnJS(setSource)()),
          withTiming(toValue, animationConfig, () => runOnJS(end)()),
        ) : withTiming(toValue, animationConfig, () => runOnJS(end)())

        flipProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newFlipProgress)
          : newFlipProgress
      })
    },

    getShade: () => {
      return shadeValueRef.current
    },

    setShade: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<SharedValue<number>> => {
      if (!supportShade) {
        throw new Error('Card component doesn\'t support shade animation. Please set `supportShade` prop to true.')
      }

      if (shadeValueRef.current === value && value !== TOGGLE) {
        return Promise.resolve(shadeProgress)
      }

      return new Promise((resolve) => {
        const toValue = value ? 1 : 0

        const end = () => {
          shadeValueRef.current = value = (value === TOGGLE) ? !shadeValueRef.current : value
          resolve(visibilityProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: SHADE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          shadeProgress.value = toValue
          return end()
        }

        const newShadeProgress = withTiming(toValue, animationConfig, () => runOnJS(end)())

        shadeProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newShadeProgress)
          : newShadeProgress
      })
    },

    getBezel: () => {
      return bezelValueRef.current
    },

    setBezel: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<SharedValue<number>> => {
      if (!supportBezel) {
        throw new Error('Card component doesn\'t support bezel animation. Please set `supportBezel` prop to true.')
      }

      if (bezelValueRef.current === value && value !== TOGGLE) {
        return Promise.resolve(bezelProgress)
      }

      return new Promise((resolve) => {
        const toValue = value ? 1 : 0

        const end = () => {
          bezelValueRef.current = value = (value === TOGGLE) ? !bezelValueRef.current : value
          resolve(bezelProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: BEZEL_DURATION }
        } else if (typeof animationConfig !== 'object') {
          bezelProgress.value = toValue
          return end()
        }

        const newBezelProgress = withTiming(toValue, animationConfig, () => runOnJS(end)())

        bezelProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newBezelProgress)
          : newBezelProgress
      })
    },

    getShadow: () => {
      return shadowValueRef.current
    },

    setShadow: (value: number, elevation?: boolean, animationConfig?: AnimationConfig): Promise<SharedValue<number>> => {
      if (!supportShadowAnimation) {
        throw new Error('Card component doesn\'t support shade animation. Please set `supportShadowAnimation` prop to true.')
      }

      if (shadowValueRef.current === value) {
        return Promise.resolve(shadeProgress)
      }

      return new Promise((resolve) => {
        enableElevation.value = elevation ? 1 : 0
        const end = () => {
          shadowValueRef.current = value
          resolve(shadeProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: SHADE_DURATION }
        } else if (typeof animationConfig !== 'object') {
          shadowProgress.value = value
          return end()
        }

        const newShadowProgress = withTiming(value, animationConfig, () => runOnJS(end)())

        shadowProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newShadowProgress)
          : newShadowProgress
      })
    },

  }))

  return (
    <Animated.View style={[styles.Container, style, sizeStyle, cardContainerStyle, !supportFlip && shadowStyle]}>
      {supportFlip ? <>
        {
          supportDoubleFace && (
            <ReanimatedFastImage style={[styles.CardSide, backFlipStyle, shadowStyle, sizeStyle, styles.Backer]} resizeMode={'contain'} ref={backImageRef} source={backImageSource} />
          )
        }
        <Animated.View style={[styles.CardSide, cardFlipStyle, shadowStyle]}>
          {cardImageSource && <CustomFastImage style={[sizeStyle, styles.Backer]} resizeMode={'contain'} ref={cardImageRef} source={cardImageSource} />}
          {supportBezel && <Animated.View style={[sizeStyle, styles.Bezel, bezelStyle]} />}
          {supportShade && <Animated.View style={[sizeStyle, styles.Shade, shadeStyle]} />}
        </Animated.View>
      </> : <>
        {cardImageSource && <CustomFastImage style={styles.Backer} resizeMode={'contain'} ref={cardImageRef} source={cardImageSource} />}
        {supportBezel && <Animated.View style={[sizeStyle, styles.Bezel, bezelStyle]} />}
        {supportShade && <Animated.View style={[sizeStyle, styles.Shade, shadeStyle]} />}
      </>}
    </Animated.View>
  )

})
