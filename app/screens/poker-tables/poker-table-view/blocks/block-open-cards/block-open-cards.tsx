import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { BlockCard, BlockCardRef, BlockCardSize, BlockCardStyle } from './block-card'
import { AsyncQueue, delay } from '@utils'
import { SharedValue } from 'react-native-reanimated'
import { styles } from './block-card.styles'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { CardType, DeckType } from '@assets'
import { View } from 'react-native'

enum CardOpenAnimationType {
  Flop,
  Turn,
}

const OpenCardsTemplate = [
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
]

const DoubleBoardCardsTemplate = [
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
]

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => void
  updateCards: (frontDeckType: DeckType) => void
}

export interface BlockOpenCardsProps {
  ref: Ref<BlockOpenCardsRef>
  blocksNotInitialized: SharedValue<boolean>
  secondBoardSize?: BlockCardSize
}

const openCardsCenter = {
  x: BlockCardStyle[BlockCardSize.Larger].width / 2,
}

interface BlockOpenCardsInternalCard extends BlockCardRef {
  isSecondBoard: boolean
  index: number
  type: CardOpenAnimationType
}

export const BlockOpenCards = forwardRef((
  props: BlockOpenCardsProps,
  ref: Ref<BlockOpenCardsRef>) => {

  const animQueue = useRef(new AsyncQueue()).current

  const { blocksNotInitialized, secondBoardSize = BlockCardSize.Default } = props

  const cardRefs = useRef<BlockOpenCardsInternalCard[]>([])

  const [openCards, setOpenCards] = useState<CardOpenAnimationType[]>([])
  const [cards, setCards] = useState<CardType[]>([])
  const prevCards = useRef<CardType[]>([])

  const _open = async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished, inSync = true) => {
    const blocks = newCards
      .reduce((previous: any, front: CardType, index) => {
        if (prevCards.current[index] !== front && cardRefs.current[index]) {
          const cardRef = cardRefs.current[index]
          if (inSync) {
            const blocks: any[] = previous[previous.length - 1]
            if (
              cardRef?.type !== CardOpenAnimationType.Flop ||
              (blocks[blocks.length - 1] && blocks[blocks.length - 1].cardRef?.type !== CardOpenAnimationType.Flop)
            ) {
              previous.push([])
            }
            previous[previous.length - 1].push({ cardRef, front })
          } else {
            if (previous[index]) {
              previous[index].push({ cardRef, front })
            } else {
              previous.push([{ cardRef, front }])
            }
          }
          prevCards.current[index] = front
        }
        return previous
      }, [[]])

    for (const block of blocks) {
      const promiseBlocksArr = block.map(async ({ cardRef, front }: any) => {
        if (!cardRef?.getVariables) return

        const { width } = cardRef.getVariables()
        const firstX = openCardsCenter.x - 2.5 * width
        const initialX = openCardsCenter.x
        const x = firstX + (width * cardRef.index)

        cardRef.setCard(front, false)
        cardRef.setDeck(backDeckType, frontDeckType)

        if (!front) return

        await Promise.all([
          cardRef.setPosition(initialX, false),
          cardRef.setVisibility(false),
        ])

        if (!animate) {
          await Promise.all([
            cardRef.setVisibility(true),
            cardRef.setPosition(x, false),
          ])
          return
        }

        switch (cardRef?.type) {
          case CardOpenAnimationType.Flop:
            cardRef.setFlip(true, false)
            cardRef.setPosition(firstX, false)
            cardRef.setVisibility(true)
            await delay(50)
            await cardRef.setFlip(false, { duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP })
            await cardRef.setPosition(x, { delay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
            break
          case CardOpenAnimationType.Turn:
            cardRef.setFlip(true, false)
            cardRef.setPosition(x, false)
            cardRef.setVisibility(true)
            await delay(50)
            await cardRef.setFlip(false, { duration: DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP })
            break
        }
      })

      if (inSync) {
        await Promise.all(promiseBlocksArr)
      } else {
        Promise.all(promiseBlocksArr)
      }
    }

    onOpenCardsAnimationFinished && onOpenCardsAnimationFinished()
    animQueue.acknowledgement(`Open Cards ${newCards.join(' ')}`)
  }

  useImperativeHandle(ref, () => ({
    open: async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished, allTurns = false, inSync = true) => {
      if (!newCards.length) return
      setCards(newCards)
      setOpenCards(allTurns ? DoubleBoardCardsTemplate.slice(0, newCards.length) : OpenCardsTemplate.slice(0, newCards.length))
      await delay(50)
      animQueue.enqueue(
        _open.bind(null, animate, newCards, frontDeckType, backDeckType, onOpenCardsAnimationFinished, inSync),
        `Open ${newCards.join(' ')}`,
      )
    },
    reset: () => {
      animQueue.flush()
      setOpenCards([])
      setCards([])
      prevCards.current = []
      cardRefs.current = []
    },
    updateCards: (deck: DeckType) => {
      cardRefs.current.forEach((card) => card.setDeck(deck, deck))
    },
    highlightCards: async (highlightCards: CardType[]) => {
      await delay(50)
      cardRefs.current.forEach((cardRef: BlockCardRef) => {
        const card = cardRef.getCard()
        cardRef.setBezel(highlightCards?.includes(card as CardType))
      })
    },
  }))

  const components = openCards.map((type: CardOpenAnimationType, key) => {
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const isSecondBoard = key > 4
    const size = isSecondBoard ? secondBoardSize : BlockCardSize.Larger

    if (!cards[key]) {
      return null
    }

    return (
      <BlockCard
        id={id}
        key={id}
        size={size}
        isSecondBoard={isSecondBoard}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(ref) => { cardRefs.current[key] = Object.assign({}, { index, isSecondBoard, type }, ref) }}
      />
    )
  })

  return (<View key={'block-open-cards'} pointerEvents={'none'} style={styles.BlockOpenCardsContainer}>{components}</View>)
})
