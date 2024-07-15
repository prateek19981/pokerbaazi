import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { StaticPoint } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { animateTiming, AsyncQueue, delay, Device } from '../../../../../utils'
import { BlockCard, BlockCardRef, BlockCardSize, BlockCardStyle, CardType, DeckType } from './block-card'
import { styles } from './block-card.styles'

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType?: string, backDeckType?: string) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  hideCards: (index: number) => void
}

export interface BlockOpenCardsProps {
  ref: Ref<BlockOpenCardsRef>
  numberOfCards: number
  duration: DURATION_TYPE
  pointInitial?: StaticPoint
  pointOpened?: StaticPoint
}

const openCardsCenter = {
  y: 0,
  x: BlockCardStyle[BlockCardSize.Large].width / 2,
}

enum CardOpenAnimationType {
  Flop,
  Turn,
}

interface BlockOpenCardsInternalCard extends BlockCardRef {
  rit: boolean
  index: number
  type: CardOpenAnimationType
}

export const BlockOpenCards: React.FunctionComponent<BlockOpenCardsProps> = forwardRef(
  (props: BlockOpenCardsProps, ref: Ref<BlockOpenCardsRef>) => {
    const animQueue = new AsyncQueue()

    const {
      numberOfCards,
      pointInitial = { y: openCardsCenter.y + 120, x: openCardsCenter.x },
      pointOpened = { y: openCardsCenter.y - 18, x: openCardsCenter.x },
      duration: DURATION,
    } = props

    const template = [
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Turn,
      CardOpenAnimationType.Turn,
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Flop,
      CardOpenAnimationType.Turn,
      CardOpenAnimationType.Turn,
    ]

    const cardLength = useRef<number>(0)
    const cardRefs = useRef<BlockOpenCardsInternalCard[]>([])
    const wrap = useSharedValue(0, true)
    const timestampRef = useRef(Date.now()) // used dump open cards animation if hideCards event triggers

    const style = useAnimatedStyle(() => {
      const opacity = wrap.value
      const scale = interpolate(wrap.value, [0, 1], [0.25, 0.5])
      return { opacity, transform: [{ scale }] }
    }, [wrap])

    const _open = async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, timestamp) => {
      wrap.value = 1

      const isPLO6 = numberOfCards === 6

      const blocks = newCards.slice(cardLength.current).reduce(
        (previous: any, front: CardType, index) => {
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
        },
        [[]],
      )

      cardLength.current = newCards.length

      for (let blockIndex = 0; blockIndex < blocks.length; blockIndex++) {
        const enableElevation = blockIndex !== 9 && !isPLO6

        await Promise.all(
          blocks[blockIndex].map(async ({ cardRef, front }) => {
            if (!front || !cardRef || timestampRef.current !== timestamp) return

            const { width, height } = cardRef.getVariables()
            const firstX = pointOpened.x - 2.5 * width - (cardRef.rit ? 10 : 0)
            const initialX = pointOpened.x
            const initialY = pointInitial.y
            const openedY = pointOpened.y - height / 2
            const x = firstX + (width + (cardRef.rit ? 1.5 : 0)) * cardRef.index
            const y = openedY + (cardRef.rit ? height + 5 * Device.tableScale : 0)

            cardRef.setCard(front)
            cardRef.setDeck(backDeckType, frontDeckType)

            await Promise.all([
              cardRef.setPosition({ x: initialX, y: initialY }, false),
              cardRef.setScale(1.2, false),
              cardRef.setVisibility(false, false),
            ])

            if (!animate) {
              await Promise.all([
                cardRef.setVisibility(true, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
                cardRef.setPosition({ x, y }, false),
                cardRef.setScale(1, false),
                cardRef.setShadow(0.5, enableElevation, false),
              ])
              return
            }

            const flopConfig = {
              delay: DURATION.OPEN_CARDS_FLIP_FLOP_MOVE_DELAY * cardRef.index,
              duration: DURATION.OPEN_CARDS_FLIP_FLOP_MOVE,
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

                await delay(DURATION.OPEN_CARDS_FLIP_FLOP_MOVE_DELAY * 3 - flopConfig.delay)

                await Promise.all([
                  cardRef.setPosition(
                    { x: firstX + (width / 2 + (cardRef.rit ? 1.5 : 0)) * cardRef.index, y },
                    { duration: DURATION.OPEN_CARDS_FLIP_FLOP_DROP },
                  ),
                  delay(DURATION.OPEN_CARDS_FLIP_FLOP_DROP),
                ])

                await delay(DURATION.OPEN_CARDS_FLIP_FLOP_FLIP_DELAY * cardRef.index)

                await Promise.all([
                  cardRef.setFlip(false, { duration: DURATION.OPEN_CARDS_FLIP_FLOP_FLIP }),
                  cardRef.setPosition({ x, y }, { duration: DURATION.OPEN_CARDS_FLIP_FLOP_FLIP }),
                ])

                break

              case CardOpenAnimationType.Turn:
                await cardRef.setShadow(1, false)
                await Promise.all([
                  cardRef.setFlip(true, false),
                  cardRef.setVisibility(true, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
                  cardRef.setPosition({ x, y }, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
                  cardRef.setShadow(0.5, enableElevation, {
                    duration: DURATION.OPEN_CARDS_TURN_MOVE,
                  }),
                  cardRef.setScale(1, { duration: DURATION.OPEN_CARDS_TURN_MOVE }),
                ])
                await cardRef.setFlip(false, { duration: DURATION.OPEN_CARDS_TURN_FLIP })
                break
            }
          }),
        )
      }
      animQueue.acknowledgement(`Open Cards ${newCards.join(' ')}`)
    }

    const pauseAnimation = () => {
      timestampRef.current = Date.now()
      cancelAnimation(wrap)
      cardRefs.current.map(async (card) => {
        card.pauseAnimation()
      })
    }

    const _reset = async (animate: boolean) => {
      pauseAnimation()
      cardLength.current = 0

      if (animate) {
        await animateTiming(wrap, 0, { duration: DURATION.RESET })
      } else {
        wrap.value = 0
      }

      await Promise.all([
        cardRefs.current.map(async (card: any) => {
          card.setCard('CB')
          await card.setVisibility(false, false)
          await card.setPosition({ x: 0, y: 0 }, false)
        }),
      ])

      animQueue.acknowledgement('Reset OpenCards')
    }

    useImperativeHandle(ref, (): any => ({
      open: async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType) => {
        if (!newCards.length) return null
        animQueue.enqueue(_open.bind(null, animate, newCards, frontDeckType, backDeckType, timestampRef.current), `Open ${newCards.join(' ')}`)
      },
      reset: async (animate = true) => {
        pauseAnimation()
        animQueue.flush()
        animQueue.enqueue(_reset.bind(null, animate), 'Reset OpenCards')
      },
      hideCards: (index: number) => {
        pauseAnimation()
        cardLength.current = index
        Promise.all([
          cardRefs.current.map(async (card: any, i: number) => {
            if (i >= index) {
              await card.setCard('CB')
              await card.setVisibility(false, false)
              await card.setPosition({ x: 0, y: 0 }, false)
            }
          }),
        ])
      }
    }))

    const components = template.map((type: CardOpenAnimationType, key) => {
      const id = `block-open-cards-${type}-${key}`
      const index = key % 5
      const rit = key > 4
      const size = rit ? BlockCardSize.Small : BlockCardSize.Large

      return (
        <BlockCard
          id={id}
          key={id}
          size={size}
          visibility={false}
          style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
          ref={(ref) => {
            cardRefs.current[key] = Object.assign({}, { index, rit, type }, ref)
          }}
        />
      )
    })

    return (
      <Animated.View pointerEvents={'none'} style={[styles.wrap, style]}>
        {components}
      </Animated.View>
    )
  },
)
