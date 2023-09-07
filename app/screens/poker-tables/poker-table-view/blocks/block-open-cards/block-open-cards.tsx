import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { DeckType, CardType, BlockCardSize, BlockCardStyle, BlockCardRef, BlockCard } from './block-card'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { PlayerPoints, StaticPoint } from '../../import/use-game-points'
import { delay, Device, AsyncQueue, animateTiming } from '@utils'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, cancelAnimation } from 'react-native-reanimated'
import { styles } from './block-card.styles'

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType?: string, backDeckType?: string, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  updateCards: (frontDeckType: string, backDeckType: string) => void
}

export interface BlockOpenCardsProps {
  ref: Ref<BlockOpenCardsRef>
  points: PlayerPoints
  duration: DURATION_TYPE
  pointInitial?: StaticPoint
  pointOpened?: StaticPoint
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const openCardsCenter = {
  y: 0,
  x: BlockCardStyle[BlockCardSize.Larger].width / 2,
}

enum CardOpenAnimationType {
  Flop,
  Turn,
}

interface BlockOpenCardsInternalCard extends BlockCardRef {
  rit: boolean,
  index: number,
  type: CardOpenAnimationType,
}

// const MOVE_DURATION = 250
// const SHOW_DURATION = 250

export const BlockOpenCards: React.FunctionComponent<BlockOpenCardsProps> = forwardRef((
  props: BlockOpenCardsProps,
  ref: Ref<BlockOpenCardsRef>) => {

  const animQueue = new AsyncQueue()

  const {
    points,
    blocksNotInitialized,
    pointInitial = { y: openCardsCenter.y + 120, x: openCardsCenter.x },
    pointOpened = { y: openCardsCenter.y - 18, x: openCardsCenter.x },
    duration: DURATION,
  } = props

  const template = [
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  ]

  const cardLength = useRef<number>(0)
  const cardRefs = useRef<BlockOpenCardsInternalCard[]>([])
  const wrap = useSharedValue(0, true)

  const style = useAnimatedStyle(() => {
    const opacity = wrap.value
    const scale = interpolate(wrap.value, [0, 1], [0.5, 1])
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [{ scale }],
    } : {
      opacity,
      scaleX: scale,
      scaleY: scale,
    }

  }, [])

  const _open = async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished) => {
    // Resetting community cards before opening new cards
    // Case - previous card not getting reset in some cases
    // GPN - 117 https://moonshinetechnology.atlassian.net/browse/GPN-117
    if (cardLength.current >= newCards.length) {
      _reset()
      await delay(100)
    }
    wrap.value = 1

    const isPLO6 = points.numberOfCards === 6

    const blocks = newCards.slice(cardLength.current)
      .reduce((previous, front: CardType, index) => {
        const id = cardLength.current + index
        const cardRef = cardRefs.current[id]
        const blocks = previous[previous.length - 1]
        if (
          cardRef.type !== CardOpenAnimationType.Flop ||
          (blocks[blocks.length - 1] && blocks[blocks.length - 1].cardRef.type !== CardOpenAnimationType.Flop)
        ) {
          previous.push([])
        }
        previous[previous.length - 1].push({ cardRef, front })
        return previous
      }, [[]])

    for (let blockIndex = 0; blockIndex < blocks.length; blockIndex++) {
      const enableElevation = blockIndex !== 9 && !isPLO6

      await Promise.all(blocks[blockIndex].map(async ({ cardRef, front }) => {

        if (!front || !cardRef) return

        const { width, height } = cardRef.getVariables()
        const firstX = pointOpened.x - 2.5 * width - (cardRef.rit ? 10 : 0)
        const initialX = pointOpened.x // - width / 2
        const initialY = pointInitial.y // - height / 2
        const openedY = pointOpened.y - height / 2
        const x = firstX + ((width + (cardRef.rit ? 1.5 : 0)) * cardRef.index)
        const y = openedY + (cardRef.rit ? (height + (5 * Device.tableScale)) : 0)

        cardRef.setCard(front)
        cardRef.setDeck(backDeckType, frontDeckType)

        await Promise.all([
          cardRef.setPosition({ x: initialX, y: initialY }, false),
          cardRef.setScale(1.20, false),
          cardRef.setVisibility(false, false),
        ])

        if (!animate) {
          await Promise.all([
            cardRef.setVisibility(true, false),
            cardRef.setPosition({ x, y }, false),
            cardRef.setScale(1, false),
            cardRef.setShadow(0.5, enableElevation, false),
          ])
          return
        }

        const flopConfig = {
          delay: DURATION.OPEN_CARDS_FLIP_FLOP_MOVE_DELAY * cardRef.index,
          duration: DURATION.OPEN_CARDS_FLIP_FLOP_MOVE
        }

        switch (cardRef.type) {

          case CardOpenAnimationType.Flop:
            await Promise.all([
              cardRef.setFlip(true, false),
              cardRef.setVisibility(true, flopConfig),
              cardRef.setPosition({ x: firstX, y }, flopConfig),
              cardRef.setShadow(1, enableElevation, flopConfig),
              cardRef.setScale(1, flopConfig),
              cardRef.setShadow(0.5, enableElevation, flopConfig),
            ])

            await delay((DURATION.OPEN_CARDS_FLIP_FLOP_MOVE_DELAY * 3) - flopConfig.delay)

            await Promise.all([
              cardRef.setPosition(
                { x: firstX + (((width / 2) + (cardRef.rit ? 1.5 : 0)) * cardRef.index), y },
                { duration: DURATION.OPEN_CARDS_FLIP_FLOP_DROP }
              ),
              delay(DURATION.OPEN_CARDS_FLIP_FLOP_DROP)
            ])

            await delay(DURATION.OPEN_CARDS_FLIP_FLOP_FLIP_DELAY * cardRef.index)

            await Promise.all([
              cardRef.setFlip(false, { duration: DURATION.OPEN_CARDS_FLIP_FLOP_FLIP }),
              cardRef.setPosition({ x, y }, { duration: DURATION.OPEN_CARDS_FLIP_FLOP_FLIP })
            ])

            break

          case CardOpenAnimationType.Turn:
            await cardRef.setShadow(1, false)
            await Promise.all([
              cardRef.setFlip(true, false),
              cardRef.setVisibility(true, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
              cardRef.setPosition({ x, y }, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
              cardRef.setShadow(0.5, enableElevation, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
              cardRef.setScale(1, { duration: DURATION.OPEN_CARDS_TURN_MOVE })
            ])
            // await Promise.all([
            //   cardRef.setShadow(1, enableElevation, { duration: DURATION.OPEN_CARDS_TURN_DROP }),
            //   cardRef.setScale(1.20, { duration: DURATION.OPEN_CARDS_TURN_DROP })
            // ])
            await cardRef.setFlip(false, { duration: DURATION.OPEN_CARDS_TURN_FLIP })
            // await Promise.all([
            //   cardRef.setShadow(0.5, enableElevation, { duration: DURATION.OPEN_CARDS_TURN_DROP }),
            //   cardRef.setScale(1, { duration: DURATION.OPEN_CARDS_TURN_DROP })
            // ])
            break
        }

      }))
    }

    cardLength.current = newCards.length
    onOpenCardsAnimationFinished && onOpenCardsAnimationFinished()
    animQueue.acknowledgement(`Open Cards ${newCards.join(' ')}`)
  }

  const pauseAnimation = () => {
    cancelAnimation(wrap)
    cardRefs.current.map(async card => {
      card.pauseAnimation()
    })
  }

  const _reset = async (animate = true) => {
    pauseAnimation()

    cardLength.current = 0

    await animateTiming(wrap, 0, animate && { duration: DURATION.RESET })

    await Promise.all([
      cardRefs.current.map(async card => {
        card.setCard('CB')
        card?.setBezel(0)
        await card.setVisibility(false, false)
        await card.setPosition({ x: 0, y: 0 }, false)
      })
    ])

    animQueue.acknowledgement('Reset OpenCards')
  }

  const _highlight = (highlightCards: CardType[]) => {
    cardRefs.current.forEach((cardRef) => {
      const card = cardRef.getCard()
      cardRef.setBezel(highlightCards.includes(card))
    })
    animQueue.acknowledgement('Highlight OpenCards')
  }

  useImperativeHandle(ref, () => ({

    open: async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished) => {
      if (!newCards.length) return null
      animQueue.enqueue(_open.bind(null, animate, newCards, frontDeckType, backDeckType, onOpenCardsAnimationFinished), `Open ${newCards.join(' ')}`)
    },
    reset: async (animate = true) => {
      animQueue.flush()
      animQueue.enqueue(_reset.bind(null, animate), 'Reset OpenCards')
    },
    updateCards: (deck: DeckType) => {
      cardRefs.current.forEach((card) => card.setDeck(deck, deck))
    },
    highlightCards: (highlightCards: CardType[]) => {
      animQueue.enqueue(_highlight.bind(null, highlightCards))
    }

  }))

  const components = template.map((type: CardOpenAnimationType, key) => {
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const rit = key > 4
    const size = rit ? BlockCardSize.Smaller : BlockCardSize.Larger

    return (
      <BlockCard
        id={id}
        key={id}
        size={size}
        visibility={false}
        supportFlip={true}
        supportBezel={true}
        supportShade={false}
        bezel={false}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(ref) => { cardRefs.current[key] = Object.assign({}, { index, rit, type }, ref) }}
      />
    )
  })

  return (<Animated.View pointerEvents={'none'} style={[styles.wrap, style]}>{components}</Animated.View>)
})
