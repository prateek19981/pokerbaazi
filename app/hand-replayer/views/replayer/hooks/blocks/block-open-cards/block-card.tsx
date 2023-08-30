import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { cancelAnimation, Extrapolate, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { CustomImage } from '../../../../../components'
import { colors } from '../../../../../theme'
import { animateTiming, AnimationConfig, RANDOM, TOGGLE } from '../../../../../utils'
import { StaticPoint } from '../../import/use-game-points'
import { cards, CardType, DeckType } from '../card.assets'
import { styles } from './block-card.styles'

// Explicitly allow shadowOffset.
// https://github.com/nandorojo/moti/issues/155#issuecomment-1018630111
Animated.addWhitelistedUIProps({ shadowOffset: true })

const VISIBILITY_SCALE = 0.5

const ALL_DECKS = Object.keys(cards) as DeckType[]
const ALL_CARDS = Object.keys(cards['classic']) as CardType[]
const BlockCardStyle = styles

export { BlockCardStyle, ALL_DECKS, ALL_CARDS }
export type { DeckType, CardType }

export enum BlockCardSize {
  Large = 'ContainerLarge',
  Small = 'ContainerSmall',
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
  Fantasy = 'fantasy',
}

export enum BlockCardFlipAnimationType {
  Left = 'left',
  Right = 'right',
}

export interface BlockCardVars {
  id: string
  width: number
  height: number
  positionX: SharedValue<number>
  positionY: SharedValue<number>
  visibilityType: SharedValue<string>
  visibilityProgress: SharedValue<number>
  angleProgress: SharedValue<number>
  scaleProgress: SharedValue<number>
  flipProgress: SharedValue<number>
}

export interface BlockCardRef {
  getVariables?: () => BlockCardVars
  getCard?: () => CardType
  setCard?: (card: CardType | typeof RANDOM) => void
  getDeck?: () => DeckType
  setDeck?: (backDeck: DeckType | typeof RANDOM, frontDeck?: DeckType) => void
  getPosition?: () => StaticPoint
  setPosition?: (point: StaticPoint, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animationConfig?: AnimationConfig, animationType?: BlockCardVisibilityAnimationType) => Promise<void>
  getScale?: () => boolean
  setScale?: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  getFlip?: () => boolean
  setFlip?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  setShadow: (value: number, animationConfig?: AnimationConfig) => Promise<void>
  pauseAnimation: () => void
}

export interface BlockCardProps {
  id: string
  card?: CardType
  deck?: DeckType
  size?: BlockCardSize
  position?: StaticPoint
  visibility?: boolean
  angle?: number
  scale?: number
  flip?: boolean
  style?: StyleProp<ViewStyle>
  ref: Ref<BlockCardRef>
}

export const BlockCard: React.FunctionComponent<BlockCardProps> = forwardRef((props: BlockCardProps, ref: ForwardedRef<BlockCardRef>) => {
  const { id, size = BlockCardSize.Large, card = 'CB', deck = 'classic', style } = props
  const { position = { x: 0, y: 0 }, visibility = true, angle = 0, scale = 1.0, flip = false } = props

  const [cardImageSource, setCardImageSource] = useState(cards[deck][card])

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)

  const visibilityType = useSharedValue('')
  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const angleType = useSharedValue(BlockCardAngleAnimationType.Default)
  const angleProgress = useSharedValue(angle)
  const scaleProgress = useSharedValue(scale)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipProgress = useSharedValue(flip ? 1 : 0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const flipType = useSharedValue(BlockCardFlipAnimationType.Right)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadowProgress = useSharedValue(0)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const enableElevation = useSharedValue(1)

  const cardValueRef = useRef<CardType>(card as CardType)
  const deckBackValueRef = useRef<DeckType>(deck as DeckType)
  const deckFrontValueRef = useRef<DeckType>(deck as DeckType)
  const positionValueRef = useRef<StaticPoint>(position)
  const visibilityValueRef = useRef<boolean>(visibility)
  const shadowValueRef = useRef<number>(0)
  const scaleValueRef = useRef<number>(scale)
  const flipValueRef = useRef<boolean>(flip)

  const cardContainerStyle = useAnimatedStyle((): any => {
    const isReset = /(reset)$/.test(visibilityType.value)

    const scale = scaleProgress.value * interpolate(visibilityProgress.value, [0, 1], [VISIBILITY_SCALE, 1])
    const translateX = positionX.value * (isReset ? scale : 1)
    const translateY = positionY.value * (isReset ? scale : 1)
    const opacity = interpolate(1, [0.5, 1], [0, 1], Extrapolate.CLAMP) * visibilityProgress.value

    return {
      opacity,
      transform: [{ translateX }, { translateY }, { scale }],
    }
  }, [scaleProgress, visibilityProgress, positionX, positionY, visibilityType])

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const cardFlipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      flipProgress.value,
      [0, 0.5, 0.5, 1],
      flipType.value === BlockCardFlipAnimationType.Left ? [0, 90, -90, 0] : [0, -90, 90, 0],
      Extrapolate.CLAMP,
    )
    return {
      transform: [{ rotateY: `${rotate}deg` }],
    }
  }, [flipProgress, flipType])

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const shadowStyle = useAnimatedStyle(() => {
    const shadowOpacity = shadowProgress.value * 0.58
    const shadowRadius = shadowProgress.value * 16
    const height = shadowProgress.value * 12
    const elevation = enableElevation.value * (shadowProgress.value * 24)

    return {
      backgroundColor: 'transparent',
      elevation,
      shadowRadius,
      shadowOpacity,
      shadowColor: colors.palette.shadowColor,
      shadowOffset: { width: 0, height },
    }
  }, [shadowProgress, enableElevation])

  // Externally exposed methods
  useImperativeHandle(ref, (): any => ({
    getVariables: () => {
      return {
        id,
        width: styles[size].width,
        height: styles[size].height,
        positionX,
        positionY,
        visibilityType,
        visibilityProgress,
        angleProgress,
        scaleProgress,
        flipProgress,
      }
    },

    getCard: () => {
      return cardValueRef.current
    },

    setCard: (card: CardType | typeof RANDOM) => {
      if (!cardImageSource) {
        return
      }
      if (card === RANDOM) {
        const allCards = ALL_CARDS.filter((item) => item !== cardValueRef.current)
        card = allCards[Math.round(Math.random() * (allCards.length - 1))] as CardType
      }
      if (cardImageSource && card !== cardValueRef.current) {
        if (!cards[deckFrontValueRef.current] || !cards[deckFrontValueRef.current][card]) {
          return
        }
        cardValueRef.current = card
        if (!flipValueRef.current) {
          setCardImageSource(cards[deckFrontValueRef.current][card])
        }
      }
    },

    getDeck: () => {
      return deckBackValueRef.current
    },

    setDeck: (backDeck: DeckType | typeof RANDOM, frontDeck?: DeckType) => {
      if (backDeck === RANDOM) {
        const allDecks = ALL_DECKS.filter((item) => item !== deckBackValueRef.current)
        backDeck = allDecks[Math.round(Math.random() * (allDecks.length - 1))] as DeckType
      }
      if (cardImageSource && (backDeck !== deckBackValueRef.current || frontDeck !== deckFrontValueRef.current)) {
        deckBackValueRef.current = backDeck || deckBackValueRef.current
        deckFrontValueRef.current = frontDeck || backDeck || deckFrontValueRef.current

        const card = flipValueRef.current ? 'CB' : cardValueRef.current
        const deck = flipValueRef.current ? deckBackValueRef.current : deckFrontValueRef.current
        setCardImageSource(cards[deck][card])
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
      await Promise.all([animateTiming(positionX, point.x, animationConfig), animateTiming(positionY, point.y, animationConfig)])
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      visibilityType.value = ''
      visibilityValueRef.current = value === TOGGLE ? !visibilityValueRef.current : value
      // animationConfig = { duration: value ? SHOW_DURATION : HIDE_DURATION }
      await animateTiming(visibilityProgress, toValue, animationConfig)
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

    setFlip: async (
      value: boolean | typeof TOGGLE,
      animationConfig?: AnimationConfig,
      animationType: BlockCardFlipAnimationType = BlockCardFlipAnimationType.Right,
    ): Promise<void> => {
      if (value === flipValueRef.current && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      flipType.value = animationType
      flipValueRef.current = value = value === TOGGLE ? !flipValueRef.current : value
      await animateTiming(flipProgress, 0.5, animationConfig)
      const source = value ? cards[deckBackValueRef.current]['CB'] : cards[deckFrontValueRef.current][cardValueRef.current]
      setCardImageSource(source)
      await animateTiming(flipProgress, toValue, animationConfig)
    },

    setShadow: async (value: number, elevation?: boolean, animationConfig?: AnimationConfig): Promise<void> => {
      if (shadowValueRef.current === value) {
        return
      }

      enableElevation.value = elevation ? 1 : 0
      shadowValueRef.current = value

      //  animationConfig = { duration: SHADE_DURATION }
      await animateTiming(shadowProgress, value, animationConfig)
    },

    pauseAnimation: () => {
      const sharedValueArray: Array<SharedValue<any> | false> = [
        positionX,
        positionY,
        visibilityType,
        visibilityProgress,
        angleType,
        angleProgress,
        scaleProgress,
        flipProgress,
        flipType,
        enableElevation,
      ]
      sharedValueArray.forEach((sharedVal) => {
        if (sharedVal) {
          cancelAnimation(sharedVal)
        }
      })
    },
  }))

  return (
    <Animated.View style={[styles.Container, style, styles[size], cardContainerStyle]}>
      <Animated.View style={[styles.CardSide, cardFlipStyle, shadowStyle]}>
        {cardImageSource && <CustomImage style={styles[size]} resizeMode={'contain'} source={cardImageSource} />}
      </Animated.View>
    </Animated.View>
  )
})
