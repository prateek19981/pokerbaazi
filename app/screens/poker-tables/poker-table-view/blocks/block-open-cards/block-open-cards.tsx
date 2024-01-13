import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { BlockCard, BlockCardRef, BlockCardSize, BlockCardStyle, CardType, DeckType } from './block-card'
import { AsyncQueue, delay } from '@utils'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { styles } from './block-card.styles'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { useStores } from '@models'

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType?: string, backDeckType?: string, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  updateCards: (frontDeckType: string, backDeckType: string) => void
}

export interface BlockOpenCardsProps {
  ref: Ref<BlockOpenCardsRef>
  blocksNotInitialized: Animated.SharedValue<boolean>
  supportBezel?: boolean
}

const openCardsCenter = {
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

export const BlockOpenCards: React.FunctionComponent<BlockOpenCardsProps> = forwardRef((
  props: BlockOpenCardsProps,
  ref: Ref<BlockOpenCardsRef>) => {

  const animQueue = new AsyncQueue()
  const store = useStores()

  const {
    blocksNotInitialized,
    supportBezel = false
  } = props

  const template = [
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  ]

  const cardLength = useRef<number>(0)
  const cardRefs = useRef<BlockOpenCardsInternalCard[]>([])
  const blockOpacity = useSharedValue(0, true)

  const blockStyle = useAnimatedStyle(() => {
    return {
      opacity: blockOpacity.value,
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
    blockOpacity.value = 1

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

      await Promise.all(blocks[blockIndex].map(async ({ cardRef, front }) => {

        if (!front || !cardRef) return

        const { width } = cardRef.getVariables()
        const firstX = openCardsCenter.x - 2.5 * width - (cardRef.rit ? 10 : 0)
        const initialX = openCardsCenter.x
        const x = firstX + ((width + (cardRef.rit ? 1.5 : 0)) * cardRef.index)

        cardRef.setCard(front)
        cardRef.setDeck(backDeckType, frontDeckType)

        await Promise.all([
          cardRef.setPosition(initialX, false),
          cardRef.setVisibility(false, false),
        ])

        if (!animate) {
          await Promise.all([
            cardRef.setVisibility(true, false),
            cardRef.setPosition(x, false),
          ])
          return
        }

        switch (cardRef.type) {

          case CardOpenAnimationType.Flop:

            cardRef.setFlip(true, false)
            cardRef.setPosition(firstX, false)
            cardRef.setVisibility(true, false)
            await delay(50)
            // await cardRef.setFlip(false, { duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP })
            // await cardRef.setPosition(x, { delay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
            await cardRef.setFlip(false, { duration: Number(store.AppStateStore.flopFlip) })
            await cardRef.setPosition(x, { delay: Number(store.AppStateStore.flopDelay), duration: Number(store.AppStateStore.flopSpread) })

            break

          case CardOpenAnimationType.Turn:
            cardRef.setFlip(true, false)
            cardRef.setPosition(x, false)
            cardRef.setVisibility(true, false)
            await delay(50)
            // await cardRef.setFlip(false, { duration: DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP })
            await cardRef.setFlip(false, { duration: Number(store.AppStateStore.turnFlip) })
            break

        }

      }))
    }

    cardLength.current = newCards.length
    onOpenCardsAnimationFinished && onOpenCardsAnimationFinished()
    animQueue.acknowledgement(`Open Cards ${newCards.join(' ')}`)
  }

  const pauseAnimation = () => {
    cancelAnimation(blockOpacity)
    cardRefs.current.map(async card => {
      card.pauseAnimation()
    })
  }

  const _reset = async (animate = true) => {
    pauseAnimation()
    cardLength.current = 0

    blockOpacity.value = 0

    cardRefs.current.forEach((card) => {
      card.setVisibility(false, false)
      card.setPosition(0, false)
      card.setCard('CB')
      card.setBezel(0)
    })

    animQueue.acknowledgement('Reset OpenCards')
  }

  const _highlight = (highlightCards: CardType[]) => {
    cardRefs.current.forEach((cardRef) => {
      const card = cardRef?.getCard()
      cardRef.setBezel(highlightCards?.includes(card))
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
        rit={rit}
        supportBezel={supportBezel}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(ref) => { cardRefs.current[key] = Object.assign({}, { index, rit, type }, ref) }}
      />
    )
  })

  return (<Animated.View pointerEvents={'none'} style={[styles.BlockOpenCardsContainer, blockStyle]}>{components}</Animated.View>)
})
