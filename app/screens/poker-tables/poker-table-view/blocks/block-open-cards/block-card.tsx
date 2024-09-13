import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Reanimated, {
  cancelAnimation,
  Extrapolation,
  FadeIn,
  FadeOut,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'

import { animateTiming, AnimationConfig, Device, images, TOGGLE } from '@utils'
import { CustomImage } from '@components'

import { styles } from './block-card.styles'
import { CardType, DeckType, getPokerDeckCardImage } from '@assets'
import { BlockCardImage, BlockCardImageRef } from './block-card-image'

const BlockCardStyle = styles

export { BlockCardStyle }

export enum BlockCardSize {
  Large = 'ContainerLarge', // 50 x 70
  Larger = 'ContainerLarger', // 45 x 63
  Medium = 'ContainerMedium', // 40 x 55
  Default = 'ContainerDefault', // 35 x 49
  Smaller = 'ContainerSmaller', // 30 x 42
  Small = 'ContainerSmall', // 25 x 35
}

export interface BlockCardVars {
  id: string
  width: number
  positionX: SharedValue<number>
  visibilityProgress: SharedValue<number>
  flipProgress: SharedValue<number>
}

export interface BlockCardRef {
  getVariables: () => BlockCardVars
  getCard: () => CardType
  setCard: (card: CardType, frontCompulsory?: boolean) => void
  setDeck: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition: (x: number, animationConfig: AnimationConfig) => Promise<void>
  setVisibility: (value: boolean) => void
  setFlip: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  setBezel: (value: boolean | typeof TOGGLE) => void
  pauseAnimation: () => void
  dimCard: (value: boolean) => void
}

export interface BlockCardProps {
  id: string
  card?: CardType
  deck?: DeckType
  size?: BlockCardSize
  style?: StyleProp<ViewStyle>
  isSecondBoard: boolean
  blocksNotInitialized: SharedValue<boolean>
}

export const getTranslateY = (size: string, isSecondBoard: boolean) => {
  const height = styles[size].height
  const openedY = -18 - height / 2
  return openedY + (isSecondBoard ? height + 5 * Device.tableScale : 0)
}

export const BlockCard = forwardRef((props: BlockCardProps, ref: ForwardedRef<BlockCardRef>) => {

  const { id, size = BlockCardSize.Large, card = 'CB', deck = 'classic', style } = props
  const { isSecondBoard = false, blocksNotInitialized } = props

  const sizeStyle = {
    width: styles[size].width,
    height: styles[size].height,
    borderRadius: styles[size].borderRadius
  }

  const cardImageRef = useRef<BlockCardImageRef>(null)

  const positionX = useSharedValue(0, true)
  const positionXValueRef = useRef<number>(0)

  const visibilityProgress = useSharedValue(0, true)
  const visibilityValueRef = useRef<boolean>(false)

  const flipProgress = useSharedValue(0, true)
  const flipValueRef = useRef<boolean>(false)

  const cardValueRef = useRef<CardType>(card as CardType)
  const deckBackValueRef = useRef<DeckType>(deck as DeckType)
  const deckFrontValueRef = useRef<DeckType>(deck as DeckType)

  const [showBezel, setShowBezel] = useState<boolean>(false)
  const [cardDim, setCardDim] = useState<boolean>(false)

  const translateY = useMemo(() => getTranslateY(size, isSecondBoard), [])

  const cardContainerStyle = useAnimatedStyle(() => {
    const translateX = positionX.value
    const opacity = visibilityProgress.value

    return Device.isIOS || blocksNotInitialized.value
      ? {
        opacity,
        transform: [
          { translateX },
          { translateY }
        ]
      }
      : {
        opacity,
        translateX,
        translateY
      }
  })

  const cardFlipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0], Extrapolation.CLAMP)
    const rotateY = `${rotate}deg`

    return {
      transform: [{ rotateY }]
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getVariables: () => ({
      id,
      width: styles[size].width,
      margin: styles[size].margin,
      positionX,
      visibilityProgress,
      flipProgress
    }),

    getCard: () => cardValueRef.current,

    setCard: (card: CardType, frontCompulsory = true) => {
      if (!cardImageRef.current) {
        return
      }
      if (cardImageRef.current && (card !== cardValueRef.current)) {
        if (frontCompulsory && !getPokerDeckCardImage(deckFrontValueRef.current as DeckType, card as CardType)) {
          return
        }
        cardValueRef.current = card as CardType
        if (!flipValueRef.current) {
          cardImageRef.current?.setImageSource(getPokerDeckCardImage(deckFrontValueRef.current, card as CardType))
        }
      }
    },

    setDeck: (backDeck: DeckType, frontDeck?: DeckType) => {
      if (cardImageRef.current && (backDeck !== deckBackValueRef.current || frontDeck !== deckFrontValueRef.current)) {
        deckBackValueRef.current = backDeck || deckBackValueRef.current
        deckFrontValueRef.current = frontDeck || backDeck || deckFrontValueRef.current
        const card = flipValueRef.current ? 'CB' : cardValueRef.current
        const deck = flipValueRef.current ? deckBackValueRef.current : deckFrontValueRef.current
        cardImageRef.current?.setImageSource(getPokerDeckCardImage(deck, card))
      }
    },

    setPosition: async (x: number, animationConfig?: AnimationConfig): Promise<void> => {
      if (positionXValueRef.current === x) {
        return
      }

      positionXValueRef.current = x
      await animateTiming(positionX, x, animationConfig)
    },

    setVisibility: (value: boolean | typeof TOGGLE): void => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      visibilityValueRef.current = value === TOGGLE ? !visibilityValueRef.current : value
      visibilityProgress.value = toValue
    },

    setFlip: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (value === flipValueRef.current && value !== TOGGLE) {
        return
      }
      const toValue = value ? 1 : 0
      flipValueRef.current = value = value === TOGGLE ? !flipValueRef.current : value
      await animateTiming(flipProgress, 0.5, animationConfig)
      const source = value ? getPokerDeckCardImage(deckBackValueRef.current, 'CB') : getPokerDeckCardImage(deckFrontValueRef.current, cardValueRef.current)
      cardImageRef.current?.setImageSource(source)
      await animateTiming(flipProgress, toValue, animationConfig)
    },

    setBezel: (value: boolean | typeof TOGGLE): void => {
      const toValue = value === TOGGLE ? !showBezel : value
      setShowBezel(toValue)
    },

    dimCard: (value: boolean) => {
      setCardDim(value)
    },

    pauseAnimation: () => {
      const sharedValueArray: Array<SharedValue<any> | false> = [positionX, visibilityProgress, flipProgress]
      sharedValueArray.forEach((sharedVal) => {
        if (sharedVal) {
          cancelAnimation(sharedVal)
        }
      })
    }
  }))

  return (
    <Reanimated.View style={[styles.Container, style, sizeStyle, cardContainerStyle]}>
      <Reanimated.View style={[styles.CardSide, cardFlipStyle]}>
        <BlockCardImage ref={cardImageRef} style={[sizeStyle, styles.Backer]} source={getPokerDeckCardImage('classic', 'CB')} />
        {cardDim
          ? (
            <Reanimated.View entering={FadeIn} style={[sizeStyle, styles.Backer, styles.CardDim]} />
          )
          : null}
        {showBezel
          ? (
            <Reanimated.View entering={FadeIn} style={[styles.Bezel, sizeStyle]}>
              <CustomImage style={[sizeStyle, styles.Highlight]} source={images.image_highlight_overlay} contentFit="contain" />
            </Reanimated.View>
          )
          : null}
      </Reanimated.View>
    </Reanimated.View>
  )

})
