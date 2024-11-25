import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useState, FC, useEffect } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { BlockCard, BlockCardRef, BlockCardSize, BlockCardStyle, getTranslateY } from './block-card'
import { AsyncQueue, delay, Device } from '@utils'
import Reanimated, {
  FadeInLeft,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'
import { styles } from './block-card.styles'
import { DURATION_BLOCKS } from '../../poker-table-view.config'
import { CardType, DeckType, getImage } from '@assets'
import { CustomImageBackground, CustomReanimatedFastText } from '@components'

enum CardOpenAnimationType {
  Flop,
  Turn,
}

const OpenCardsTemplate = [
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn
]

const DoubleBoardCardsTemplate = [
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn
]

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, isDoubleBoard: boolean, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => void
  updateCards: (frontDeckType: DeckType) => void
}

export interface BlockOpenCardsProps {
  blocksNotInitialized: SharedValue<boolean>
}

const openCardsCenter = {
  x: BlockCardStyle[BlockCardSize.Larger].width / 2
}

interface BlockOpenCardsInternalCard extends BlockCardRef {
  isSecondBoard: boolean
  index: number
  type: CardOpenAnimationType
}

interface WinType {
  text: string
  size: BlockCardSize
  isSecondBoard: boolean
}

const WinType: FC<WinType> = (props) => {
  const { text, size, isSecondBoard } = props

  const formattedHandStrength = getFormattedPokerHandStrengthByString(String(text)).handStrength

  const animate = useSharedValue(0, true)

  const width = styles[size].width * 5 + styles[size].margin * 4
  const height = styles[size].height - (32 * Device.tableScale)

  const style: StyleProp<ViewStyle> = [
    styles.FirstBoardWinTypeContainer,
    {
      transform: [
        { translateX: styles[size].margin / 2 },
        { translateY: getTranslateY(size, isSecondBoard) + (17 * Device.tableScale) }
      ],
      height,
      width
    }
  ]

  const topBorderStyle = useAnimatedStyle(() => {
    const translateX = interpolate(animate.value, [0, 1], [0, width])
    const opacity = interpolate(animate.value, [0, 0.25, 0.5, 0.75, 1], [1, 1, 1, 0, 0])
    return {
      transform: [{
        translateX: translateX
      }],
      opacity
    }
  })

  const bottomBorderStyle = useAnimatedStyle(() => {
    const translateX = interpolate(animate.value, [0, 1], [0, styles[size].width * 5 + styles[size].margin * 4])
    const opacity = interpolate(animate.value, [0, 0.25, 0.5, 0.75, 1], [1, 1, 1, 0, 0])
    return {
      transform: [{
        translateX: -translateX
      }],
      opacity
    }
  })

  useEffect(() => {
    animate.value = withTiming(1, { duration: 600 })
  }, [])

  return (
    <View style={style}>
      <CustomImageBackground source={getImage('winner_info_win_type_bg')} resizeMode={'stretch'} style={styles.GradientWinTypeContainer}>
        <CustomReanimatedFastText entering={FadeInLeft} style={styles.WinTypeText}>{formattedHandStrength}</CustomReanimatedFastText>
      </CustomImageBackground>
      <Reanimated.View style={[styles.BorderStyle, styles.TopBorder, topBorderStyle]}/>
      <Reanimated.View style={[styles.BorderStyle, styles.BottomBorder, bottomBorderStyle]}/>
    </View>
  )
}

export const BlockOpenCards = forwardRef((props: BlockOpenCardsProps, ref: Ref<BlockOpenCardsRef>) => {

  const animQueue = useRef(new AsyncQueue()).current

  const { blocksNotInitialized } = props

  const cardRefs = useRef<BlockOpenCardsInternalCard[]>([])

  const [openCards, setOpenCards] = useState<CardOpenAnimationType[]>([])
  const [cards, setCards] = useState<CardType[]>([])
  const [winTypes, setWinTypes] = useState<string[]>([])
  const prevCards = useRef<CardType[]>([])
  const secondBoardSize = useRef<BlockCardSize>(BlockCardSize.Default)
  const isDoubleBoard = useRef<boolean>(false)

  const scaleFirstBoard = useSharedValue(1, true)
  const scaleSecondBoard = useSharedValue(1, true)

  const sizeFirstBoard = isDoubleBoard.current ? BlockCardSize.Medium : BlockCardSize.Larger
  const sizeSecondBoard = isDoubleBoard.current ? BlockCardSize.Medium : secondBoardSize.current

  const firstBoardAnimatedStyle = useAnimatedStyle(() => (
    Device.isIOS || blocksNotInitialized
      ? {
        transform: [
          { scale: scaleFirstBoard.value }
        ]
      }
      : {
        scale: scaleFirstBoard.value
      }
  ))

  const secondBoardAnimatedStyle = useAnimatedStyle(() => (
    Device.isIOS || blocksNotInitialized
      ? {
        transform: [
          { scale: scaleSecondBoard.value }
        ]
      }
      : {
        scale: scaleSecondBoard.value
      }
  ))

  const _open = async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished, isCardDoubleBoard: boolean): Promise<void> => {
    const blocks = newCards
      .reduce((previous: any, front: CardType, index) => {
        if (prevCards.current[index] !== front && cardRefs.current[index]) {
          const cardRef = cardRefs.current[index]
          if (!isCardDoubleBoard) {
            const prevBlocks: any[] = previous[previous.length - 1]
            if (
              cardRef?.type !== CardOpenAnimationType.Flop ||
              (prevBlocks[prevBlocks.length - 1] && prevBlocks[prevBlocks.length - 1].cardRef?.type !== CardOpenAnimationType.Flop)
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

        const { width, margin } = cardRef.getVariables()
        const firstX = openCardsCenter.x - (2.5 * (width + margin))
        const initialX = openCardsCenter.x
        const x = firstX + ((width + margin) * cardRef.index)
        cardRef.setCard(front, false)
        cardRef.setDeck(backDeckType, frontDeckType)

        if (!front) return

        await Promise.all([
          cardRef.setPosition(initialX, false),
          cardRef.setVisibility(false)
        ])

        if (!animate) {
          await Promise.all([
            cardRef.setVisibility(true),
            cardRef.setPosition(x, false)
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

      if (!isCardDoubleBoard) {
        await Promise.all(promiseBlocksArr)
      } else {
        Promise.all(promiseBlocksArr)
      }
    }

    onOpenCardsAnimationFinished && onOpenCardsAnimationFinished()
    animQueue.acknowledgement(`Open Cards ${newCards.join(' ')}`)
  }

  useImperativeHandle(ref, () => ({
    open: async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, isDoubleBoardCard: boolean, onOpenCardsAnimationFinished, allTurns = false, secondBoardCardSize = BlockCardSize.Default): Promise<void> => {
      if (!newCards.length) return
      secondBoardSize.current = secondBoardCardSize
      isDoubleBoard.current = isDoubleBoardCard
      setCards(newCards)
      setOpenCards(allTurns ? DoubleBoardCardsTemplate.slice(0, newCards.length) : OpenCardsTemplate.slice(0, newCards.length))
      await delay(50)
      animQueue.enqueue(
        _open.bind(null, animate, newCards, frontDeckType, backDeckType, onOpenCardsAnimationFinished, isDoubleBoardCard),
        `Open ${newCards.join(' ')}`
      )
    },
    reset: (): void => {
      animQueue.flush()
      setOpenCards([])
      setCards([])
      prevCards.current = []
      cardRefs.current = []
      scaleFirstBoard.value = 1
      scaleSecondBoard.value = 1
      setWinTypes([])
    },
    updateCards: (deck: DeckType): void => {
      cardRefs.current.forEach((card) => card.setDeck(deck, deck))
    },
    highlightCards: async (highlightCards: CardType[]): Promise<void> => {
      await delay(50)
      cardRefs.current.forEach((cardRef: BlockCardRef) => {
        const card = cardRef.getCard()
        cardRef.setBezel(highlightCards?.includes(card as CardType))
      })
    },
    showBestCards: (bestCards: CardType[], isSecondBoard: boolean, winType: string): void => {
      cardRefs.current.forEach((cardRef: BlockCardRef) => {
        const card = cardRef.getCard()
        cardRef.dimCard(!bestCards?.includes(card as CardType))
      })
      if (isSecondBoard) {
        scaleFirstBoard.value = withTiming(0.85, { duration: 200 })
        scaleSecondBoard.value = withTiming(1, { duration: 200 })
        setWinTypes(['', winType])
      } else {
        scaleSecondBoard.value = withTiming(0.85, { duration: 200 })
        scaleFirstBoard.value = withTiming(1, { duration: 200 })
        setWinTypes([winType, ''])
      }
    }
  }))

  const firstBoard = openCards.slice(0, 5).map((type: CardOpenAnimationType, key) => {
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const isSecondBoard = key > 4
    const size = isDoubleBoard.current ? BlockCardSize.Medium : isSecondBoard ? secondBoardSize.current : BlockCardSize.Larger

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

  const secondBoard = openCards.slice(5, 10).map((type: CardOpenAnimationType, key) => {
    key += 5
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const isSecondBoard = key > 4
    const size = isDoubleBoard.current ? BlockCardSize.Medium : isSecondBoard ? secondBoardSize.current : BlockCardSize.Larger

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

  return (<>
    <Reanimated.View key={'block-open-cards-board-1'} pointerEvents={'none'} style={[styles.BlockOpenCardsContainer, firstBoardAnimatedStyle]}>
      {firstBoard}
      {winTypes[0]
        ? (
          <WinType text={winTypes[0]} isSecondBoard={false} size={sizeFirstBoard} />
        )
        : null}
    </Reanimated.View>
    <Reanimated.View key={'block-open-cards-board-2'} pointerEvents={'none'} style={[styles.BlockOpenCardsContainer, secondBoardAnimatedStyle]}>
      {secondBoard}
      {winTypes[1]
        ? (
          <WinType text={winTypes[1]} isSecondBoard={true} size={sizeSecondBoard} />
        )
        : null}
    </Reanimated.View>
  </>)
})
