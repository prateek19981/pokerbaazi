import React, { forwardRef, useRef, useImperativeHandle, Ref, Fragment } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { DeckType, CardType, BlockCardSize, BlockCardStyle, BlockCardRef, BlockCardTutorial, BlockCardVisibilityAnimationType } from './block-card'
import { DURATION_TYPE } from '../../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import { PlayerPoints, StaticPoint } from '../../import/use-game-points'
import { animateTiming, delay, Device } from '@utils'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'
import { styles } from './block-open-cards-tutorial.styles'

export interface BlockOpenCardsTutorialRef {
  open: (animate: boolean, cards: CardType[], frontDeckType?: string, backDeckType?: string, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  updateCards: (frontDeckType: string, backDeckType: string) => void
}

export interface BlockOpenCardsTutorialProps {
  ref: Ref<BlockOpenCardsTutorialRef>
  points: PlayerPoints
  duration: DURATION_TYPE
  pointInitial?: StaticPoint
  pointOpened?: StaticPoint
  table: PokerTableView | PokerTableViewNew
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

interface BlockOpenCardsTutorialCard extends BlockCardRef {
  rit: boolean,
  index: number,
  type: CardOpenAnimationType,
}

// const MOVE_DURATION = 250
// const SHOW_DURATION = 250

export const BlockOpenCardsTutorial: React.FunctionComponent<BlockOpenCardsTutorialProps> = forwardRef((
  props: BlockOpenCardsTutorialProps,
  ref: Ref<BlockOpenCardsTutorialRef>) => {

  const {
    points,
    pointInitial = { y: openCardsCenter.y + 120, x: openCardsCenter.x },
    pointOpened = { y: openCardsCenter.y - 14, x: openCardsCenter.x },
    duration: DURATION,
    blocksNotInitialized,
    table
  } = props
  const overlayOpacity = useSharedValue(0, true)

  const template = [
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
    CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  ]

  const cardLength = useRef<number>(0)
  const cardRefs = useRef<BlockOpenCardsTutorialCard[]>([])

  const showOverlay = useAnimatedStyle(() => {
    return { opacity: interpolate(overlayOpacity.value, [0, 1], [0, 1]) }
  })

  useImperativeHandle(ref, () => ({
    open: async (
      animate: boolean,
      newCards: CardType[],
      frontDeckType: DeckType,
      backDeckType: DeckType,
      onOpenCardsAnimationFinished,
      cards = []) => {

      if (!newCards.length) return null

      const isPLO6 = points.numberOfCards === 6
      const oldCardLength = cardLength.current
      cardLength.current = newCards.length // cardLength should be updated first to handle hideCards case

      const blocks = newCards.slice(oldCardLength)
        .reduce((previous, front: CardType, index) => {
          const id = oldCardLength + index
          const cardRef = cardRefs.current[id]
          const blocks = previous[previous.length - 1]
          if (
            cardRef.type !== CardOpenAnimationType.Flop ||
            (blocks[blocks.length - 1] && blocks[blocks.length - 1].cardRef.type !== CardOpenAnimationType.Flop)
          ) {
            previous.push([])
          }
          previous[previous.length - 1].push({ cardRef, front, highlight: cards?.includes(front) })
          return previous
        }, [[]])

      for (let blockIndex = 0; blockIndex < blocks.length; blockIndex++) {

        const enableElevation = blockIndex !== 9 && !isPLO6

        await Promise.all(blocks[blockIndex].map(async ({ cardRef, front, highlight }) => {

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

              if (highlight) {
                cardRef.setHighlight(1)
              }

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
              if (highlight) {
                cardRef.setHighlight(1)
              }
              // await Promise.all([
              //   cardRef.setShadow(0.5, enableElevation, { duration: DURATION.OPEN_CARDS_TURN_DROP }),
              //   cardRef.setScale(1, { duration: DURATION.OPEN_CARDS_TURN_DROP })
              // ])
              break
          }
          if (newCards.length === 3) {
            cardRef.setShadowCard(1)
          }

        }))
      }

      if (table.isTutorial) {
        const oldCards = newCards.slice(0, oldCardLength).reduce((previous, front: CardType, index) => {
          const cardRef = cardRefs.current[index]
          previous.push({ cardRef, front, highlight: cards.includes(front) })
          return previous
        }, [])

        for (let blockIndex = 0; blockIndex < blocks.length; blockIndex++) {
          await Promise.all(oldCards.map(async ({ cardRef, highlight }) => {
            cardRef.setHighlight(highlight ? 1 : 0)
          }))
        }
      }

      onOpenCardsAnimationFinished && onOpenCardsAnimationFinished()
    },

    updateCards: (deck: DeckType) => {
      cardRefs.current.forEach((card) => card.setDeck(deck, deck))
    },

    hideCards: (index: number) => {
      cardLength.current = index
      Promise.all([
        cardRefs.current.map(async (card: any, i: number) => {
          if (i >= index) {
            await card.setCard('CB')
            await card.setVisibility(false, false)
            await card.setPosition({ x: 0, y: 0 }, false)
            card.setShadowCard(0)
            card.setHighlight(0)
          }
        }),
      ])
    },

    reset: async (animate = true) => {

      cardLength.current = 0

      await Promise.all([
        cardRefs.current.map(async card => {
          card.setShadowCard(0)
          card.setHighlight(0)
          await card.setVisibility(false, animate && { duration: DURATION.RESET }, BlockCardVisibilityAnimationType.Reset)
          await card.setPosition({ x: 0, y: 0 }, false)
          card.setCard('CB')
        })
      ])
    },

    setOverlayOpacity: async (params): Promise<void> => {
      const toValue = params.show ? 1 : 0
      animateTiming(overlayOpacity, toValue, { duration: 400 })
      cardRefs.current.map(async cardRef => {
        if (params.highlights?.includes(cardRef?.getCard())) {
          cardRef.focusHighlightCards(6)
          cardRef.setHighlight(1)
        } else {
          cardRef.focusHighlightCards(1)
          cardRef.setHighlight(0)
        }
      })
    }

  }))

  const components = template.map((type: CardOpenAnimationType, key) => {
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const rit = key > 4
    const size = rit ? BlockCardSize.Smaller : BlockCardSize.Larger

    return (
      <Fragment key={id}>
        <Animated.View style={[styles.Overlay, showOverlay]}></Animated.View>
        <BlockCardTutorial
          id={id}
          size={size}
          visibility={false}
          supportFlip={true}
          supportBezel={false}
          supportShade={false}
          bezel={true}
          highlight={true}
          showShadowCard={key === 0}
          blocksNotInitialized={blocksNotInitialized}
          ref={(ref) => {
            cardRefs.current[key] = Object.assign({}, { index, rit, type }, ref)
          }}
        />
      </Fragment>
    )
  })

  return (<>{components}</>)
})
