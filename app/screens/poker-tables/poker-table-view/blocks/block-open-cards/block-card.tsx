import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Reanimated, {
  cancelAnimation,
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'

import { animateTiming, AnimationConfig, Device, images, TOGGLE } from '@utils'
import { CustomImage, ReanimatedCustomImage } from '@components'

import { styles } from './block-card.styles'
import { CardType, DeckType, getPokerDeckCardImage } from '@assets'

const BlockCardStyle = styles

export { BlockCardStyle }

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
  Reset = 'reset',
}

export interface BlockCardVars {
  id: string,
  width: number,
  positionX: SharedValue<number>,
  visibilityProgress: SharedValue<number>,
  flipProgress: SharedValue<number>,
  bezelProgress: SharedValue<number>,
}

export interface BlockCardRef {
  getVariables?: () => BlockCardVars,
  getCard?: () => CardType
  setCard?: (card: CardType) => void
  getDeck?: () => DeckType
  setDeck?: (backDeck: DeckType, frontDeck?: DeckType) => void
  getPosition?: () => number
  setPosition?:(x: number, animationConfig?: AnimationConfig) => Promise<void>
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animationConfig?: AnimationConfig, animationType?: BlockCardVisibilityAnimationType) => Promise<void>
  getFlip?: () => boolean
  setFlip?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  getBezel?: () => boolean
  setBezel?: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig) => Promise<void>
  pauseAnimation: () => void
}

export interface BlockCardProps {
  id: string
  card?: CardType
  deck?: DeckType
  size?: BlockCardSize
  style?: StyleProp<ViewStyle>
  supportBezel?: boolean
  rit: boolean
  blocksNotInitialized: SharedValue<boolean>,
  ref: Ref<BlockCardRef>
}

export const BlockCard: React.FunctionComponent<BlockCardProps> = forwardRef((props: BlockCardProps, ref: ForwardedRef<BlockCardRef>) => {

  const { id, size = BlockCardSize.Large, card = 'CB', deck = 'classic', style } = props
  const { supportBezel = true, rit = false, blocksNotInitialized } = props

  const sizeStyle = {
    width: styles[size].width,
    height: styles[size].height,
    borderRadius: styles[size].borderRadius,
  }

  const cardImageSource = getPokerDeckCardImage(deck, card)
  const cardImageRef = useRef(null)

  const positionX = useSharedValue(0, true)
  const positionXValueRef = useRef<number>(0)

  const visibilityProgress = useSharedValue(0, true)
  const visibilityValueRef = useRef<boolean>(false)

  const flipProgress = useSharedValue(0, true)
  const flipValueRef = useRef<boolean>(false)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const bezelProgress = supportBezel && useSharedValue(0, true)
  const bezelValueRef = useRef<boolean>(false)

  const cardValueRef = useRef<CardType>(card as CardType)
  const deckBackValueRef = useRef<DeckType>(deck as DeckType)
  const deckFrontValueRef = useRef<DeckType>(deck as DeckType)

  const translateY = useMemo(() => {
    const height = styles[size].height
    const openedY = -18 - (height / 2)
    return openedY + (rit ? height + 5 * Device.tableScale : 0)
  }, [])

  const cardContainerStyle = useAnimatedStyle(() => {
    const translateX = positionX.value
    const opacity = visibilityProgress.value

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [
        { translateX },
        { translateY }
      ],
    } : {
      opacity,
      translateX,
      translateY
    }

  })

  const cardFlipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      flipProgress.value,
      [0, 0.5, 0.5, 1],
      [0, -90, 90, 0],
      Extrapolation.CLAMP,
    )
    return {
      transform: [{ rotateY: `${rotate}deg` }]
    }
  })

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const bezelStyle = supportBezel ? useAnimatedStyle(() => {
    return { opacity: bezelProgress.value }
  }) : {}

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        id,
        width: styles[size].width,
        margin: styles[size].margin,
        positionX,
        visibilityProgress,
        flipProgress,
        bezelProgress,
      }
    },

    getCard: () => {
      return cardValueRef.current
    },

    setCard: (card: CardType) => {
      if (!cardImageRef.current) {
        return
      }
      if (cardImageRef.current && (card !== cardValueRef.current)) {
        if (!getPokerDeckCardImage(deckFrontValueRef.current, card)) {
          return
        }
        cardValueRef.current = card
        if (!flipValueRef.current) {
          cardImageRef.current.setNativeProps({ source: getPokerDeckCardImage(deckFrontValueRef.current, card) })
        }
      }
    },

    getDeck: () => {
      return deckBackValueRef.current
    },

    setDeck: (backDeck: DeckType, frontDeck?: DeckType) => {
      if (cardImageRef.current && (backDeck !== deckBackValueRef.current || frontDeck !== deckFrontValueRef.current)) {
        deckBackValueRef.current = backDeck || deckBackValueRef.current
        deckFrontValueRef.current = frontDeck || backDeck || deckFrontValueRef.current
        const card = flipValueRef.current ? 'CB' : cardValueRef.current
        const deck = flipValueRef.current ? deckBackValueRef.current : deckFrontValueRef.current
        cardImageRef.current?.setNativeProps({ source: getPokerDeckCardImage(deck, card) })
      }
    },

    getPosition: () => {
      return positionXValueRef.current
    },

    setPosition: async (x: number, animationConfig?: AnimationConfig): Promise<void> => {

      if (positionXValueRef.current === x) {
        return
      }

      positionXValueRef.current = x
      // animationConfig = { duration: MOVE_DURATION }
      await animateTiming(positionX, x, animationConfig)
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      visibilityValueRef.current = (value === TOGGLE) ? !visibilityValueRef.current : value
      // animationConfig = { duration: value ? SHOW_DURATION : HIDE_DURATION }
      await animateTiming(visibilityProgress, toValue, animationConfig)
    },

    getFlip: () => {
      return flipValueRef.current
    },

    setFlip: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (value === flipValueRef.current && value !== TOGGLE) {
        return
      }
      const toValue = value ? 1 : 0
      flipValueRef.current = value = (value === TOGGLE) ? !flipValueRef.current : value
      // animationConfig = { duration: FLIP_DURATION }
      // animationConfig.duration = (animationConfig.duration / 2)
      await animateTiming(flipProgress, 0.5, animationConfig)
      const source = value ? getPokerDeckCardImage(deckBackValueRef.current, 'CB') : getPokerDeckCardImage(deckFrontValueRef.current, cardValueRef.current)
      cardImageRef.current?.setNativeProps({ source })
      await animateTiming(flipProgress, toValue, animationConfig)
    },

    getBezel: () => {
      return bezelValueRef.current
    },

    setBezel: async (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<void> => {
      if (!supportBezel) {
        return
      }

      if (bezelValueRef.current === value && value !== TOGGLE) {
        return
      }

      const toValue = value ? 1 : 0
      bezelValueRef.current = (value === TOGGLE) ? !bezelValueRef.current : value

      // animationConfig = { duration: BEZEL_DURATION }
      await animateTiming(bezelProgress, toValue, animationConfig)
    },

    pauseAnimation: () => {
      const sharedValueArray:Array<SharedValue<any>|false> = [positionX, visibilityProgress, flipProgress, bezelProgress]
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
        {cardImageSource && <CustomImage style={[sizeStyle, styles.Backer]} contentFit={'contain'} ref={cardImageRef} source={cardImageSource} />}
        {supportBezel ? (
          <Reanimated.View style={[sizeStyle, styles.Bezel, bezelStyle]}>
            <ReanimatedCustomImage style={[sizeStyle, styles.Highlight]} source={images['image_highlight_overlay']} contentFit={'contain'} />
          </Reanimated.View>
        ) : null}
      </Reanimated.View>
    </Reanimated.View>
  )

})
