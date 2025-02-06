import { getFormattedPokerHandStrengthByString } from '@baazi-games/js-common-utils'
import { StoreRef } from '@models'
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

const RESPONSIVE_CARD_SCALE = 0.8

enum CardOpenAnimationType {
  Flop,
  Turn,
}

const OpenCardsTemplate = [
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Flop, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn
]

const DoubleBoardCardsTemplate = [
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn,
  CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn, CardOpenAnimationType.Turn
]

export const ROUND_NAME = {
  PRE_FLOP: 'PREFLOP',
  FLOP: 'FLOP',
  TURN: 'TURN',
  RIVER: 'RIVER'
}

export interface BlockOpenCardsRef {
  open: (animate: boolean, cards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, isDoubleBoard: boolean, onOpenCardsAnimationFinished?: () => void) => Promise<void>
  reset: (animate: boolean) => void
  shiftCardsDown: (animate: boolean, roundName: string) => void
  updateCards: (frontDeckType: DeckType) => void
}

export interface BlockOpenCardsProps {
  blocksNotInitialized: SharedValue<boolean>
}

const openCardsCenter = {
  x: BlockCardStyle[BlockCardSize.Larger].width / 2
}

interface BlockOpenCardsInternalCard extends BlockCardRef {
  isSecondBoard?: boolean
  isThirdBoard?: boolean
  index: number
  key: number
  type: CardOpenAnimationType
}

interface IBlockOpenCard {
  cardRef: BlockOpenCardsInternalCard
  front: CardType
}

interface WinType {
  text: string
  size: BlockCardSize
  isSecondBoard?: boolean
  isThirdBoard?: boolean
}

interface iResponsiveCardStyle {
  scale: number
  translateY: number
  isResponsiveSecondBoard: boolean
  isResponsiveThirdBoard: boolean
}

const WinType: FC<WinType> = (props) => {
  const { text, size, isSecondBoard = false, isThirdBoard = false } = props

  const formattedHandStrength = getFormattedPokerHandStrengthByString(String(text)).handStrength

  const animate = useSharedValue(0, true)

  const width = styles[size].width * 5 + styles[size].margin * 4
  const height = styles[size].height - (32 * Device.tableScale)

  const style: StyleProp<ViewStyle> = [
    styles.FirstBoardWinTypeContainer,
    {
      transform: [
        { translateX: styles[size].margin / 2 },
        { translateY: getTranslateY(size, isSecondBoard, isThirdBoard) + (17 * Device.tableScale) }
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
      <Reanimated.View style={[styles.BorderStyle, styles.TopBorder, topBorderStyle]} />
      <Reanimated.View style={[styles.BorderStyle, styles.BottomBorder, bottomBorderStyle]} />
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
  const prevCards = useRef<CardType[] | null[]>([])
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

  const getResponsiveCardStyle = useRef((iCards: CardType[], index: number): iResponsiveCardStyle => {
    const isResponsiveThirdBoard = iCards.length > 10 && index < 5
    const isResponsiveSecondBoard = (iCards.length > 5 && iCards.length <= 10 && index < 5) || (iCards.length > 10 && index >= 5 && index < 10)
    const scale = isResponsiveSecondBoard || isResponsiveThirdBoard ? RESPONSIVE_CARD_SCALE : 1
    const translateY = getTranslateY(BlockCardSize.Larger, isResponsiveSecondBoard, isResponsiveThirdBoard, scale)

    return { scale, translateY, isResponsiveSecondBoard, isResponsiveThirdBoard }
  }).current

  const _shiftCardsDown = (animate: boolean, roundName?: string, newCardsOverride?: CardType[]): void => {
    const newCards: CardType[] = newCardsOverride || [...prevCards.current]
    if (roundName) {
      if (roundName === ROUND_NAME.PRE_FLOP) {
        newCards.push(...['', '', ''] as CardType[])
      } else if (roundName === ROUND_NAME.FLOP) {
        newCards.push(...[null, null, null, ''] as CardType[])
      } else if (roundName === ROUND_NAME.TURN) {
        newCards.push(...[null, null, null, null, ''] as CardType[])
      }
    }

    if (prevCards.current.length && prevCards.current.length % 5 === 0) {
      const interactiveBoardCards = newCards.map((_, index): void => {
        if (newCards[index + 5] === null) return

        const cardRef = cardRefs.current[index]
        if (!cardRef?.getVariables) return

        const { scale, translateY } = getResponsiveCardStyle(newCards, index)
        const { width, margin } = cardRef.getVariables()
        const firstX = openCardsCenter.x - (2.5 * width + 2 * margin)
        const x = (firstX + ((width + margin) * cardRef.index)) * scale

        if (!animate) {
          cardRef.setVerticalPosition(translateY, false)
          cardRef.setCardScale(scale, false)
          cardRef.setPosition(x, false)
          return
        }

        cardRef.setVerticalPosition(translateY, { delay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
        cardRef.setCardScale(scale, { delay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
        cardRef.setPosition(x, { delay: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
      })
      Promise.all([interactiveBoardCards])
    }
    animQueue.acknowledgement(`Shift Cards Down ${newCards.join(' ')}`)
  }

  const _open = async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, onOpenCardsAnimationFinished, isCardDoubleBoard: boolean): Promise<void> => {
    if (prevCards.current.length && newCards.length && !isCardDoubleBoard) {
      _shiftCardsDown(animate, undefined, newCards)
    }
    const blocks = newCards
      .reduce((previous: IBlockOpenCard[][], front: CardType, index) => {
        if (prevCards.current[index] !== front && cardRefs.current[index]) {
          const cardRef = cardRefs.current[index]
          if (!isCardDoubleBoard) {
            const prevBlocks: IBlockOpenCard[] = previous[previous.length - 1]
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
        } else if (prevCards.current[index] === undefined) {
          prevCards.current[index] = null
        }
        return previous
      }, [[]])

    for (const block of blocks) {
      const promiseBlocksArr = block.map(async ({ cardRef, front }: IBlockOpenCard) => {
        if (!cardRef?.getVariables) {
          prevCards.current[cardRef.key] = null
          return
        }

        const { scale, translateY, isResponsiveSecondBoard, isResponsiveThirdBoard } = getResponsiveCardStyle(newCards, cardRef.key)
        const { width, margin } = cardRef.getVariables()
        const firstX = openCardsCenter.x - (2.5 * width + 2 * margin)
        const initialX = openCardsCenter.x
        const x = firstX + ((width + margin) * cardRef.index)

        cardRef.setCard(front, false)
        cardRef.setDeck(backDeckType, frontDeckType)

        if (!front) return

        await Promise.all([
          cardRef.setPosition(initialX, false),
          cardRef.setVisibility(false)
        ])

        if (!animate || ((isResponsiveSecondBoard || isResponsiveThirdBoard) && !isCardDoubleBoard)) {
          cardRef.setFlip(true, false)
          cardRef.setVisibility(true)
          cardRef.setPosition(x, false)
          cardRef.setFlip(false, false)

          if (!isCardDoubleBoard && newCards[cardRef.key + 5] !== null) {
            cardRef.setVerticalPosition(translateY, false)
            cardRef.setCardScale(scale, false)
            cardRef.setPosition(x * scale, false)
          }
          return
        }

        switch (cardRef?.type) {
          case CardOpenAnimationType.Flop:
            cardRef.setFlip(true, false)
            cardRef.setPosition(firstX, false)
            cardRef.setVisibility(true)
            await delay(50)
            await cardRef.setFlip(false, { duration: StoreRef?.store?.AppStateStore?.flopFlip || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP })
            await cardRef.setPosition(x, { delay: StoreRef?.store?.AppStateStore?.flopDelay || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY, duration: StoreRef?.store?.AppStateStore?.flopSpread || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD })
            break
          case CardOpenAnimationType.Turn:
            cardRef.setFlip(true, false)
            cardRef.setPosition(x, false)
            cardRef.setVisibility(true)
            await delay(50)
            await cardRef.setFlip(false, { duration: StoreRef?.store?.AppStateStore?.turnFlip || DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP })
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
    open: async (animate: boolean, newCards: CardType[], frontDeckType: DeckType, backDeckType: DeckType, isDoubleBoardCard: boolean, onOpenCardsAnimationFinished, allTurns = false, secondBoardCardSize = BlockCardSize.Larger): Promise<void> => {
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
    shiftCardsDown: (animate: boolean, roundName: string): void => {
      animQueue.enqueue(
        _shiftCardsDown.bind(null, animate, roundName),
        `Shift Cards Down ${roundName}`
      )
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
    const size = isDoubleBoard.current ? BlockCardSize.Medium : BlockCardSize.Larger

    if (!cards[key]) {
      return null
    }

    return (
      <BlockCard
        id={id}
        key={id}
        size={size}
        isSecondBoard={false}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(firstBoardRef) => { cardRefs.current[key] = Object.assign({}, { index, key, type }, firstBoardRef) }}
      />
    )
  })

  const secondBoard = openCards.slice(5, 10).map((type: CardOpenAnimationType, key) => {
    key += 5
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const size = isDoubleBoard.current ? BlockCardSize.Medium : BlockCardSize.Larger

    if (!cards[key]) {
      return null
    }

    return (
      <BlockCard
        id={id}
        key={id}
        size={size}
        isSecondBoard={isDoubleBoard.current}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(secondBoardRef) => { cardRefs.current[key] = Object.assign({}, { index, key, isSecondBoard: isDoubleBoard.current, type }, secondBoardRef) }}
      />
    )
  })

  const thirdBoard = openCards.slice(10, 15).map((type: CardOpenAnimationType, key) => {
    key += 10
    const id = `block-open-cards-${type}-${key}`
    const index = key % 5
    const size = isDoubleBoard.current ? BlockCardSize.Medium : secondBoardSize.current

    if (!cards[key]) {
      return null
    }

    return (
      <BlockCard
        id={id}
        key={id}
        size={size}
        isThirdBoard={true}
        style={{ zIndex: -10 + (index <= 2 ? key : -key) }}
        blocksNotInitialized={blocksNotInitialized}
        ref={(thirdBoardRef) => { cardRefs.current[key] = Object.assign({}, { index, key, isThirdBoard: true, type }, thirdBoardRef) }}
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
    <Reanimated.View key={'block-open-cards-board-3'} pointerEvents={'none'} style={styles.BlockOpenCardsContainer}>
      {thirdBoard}
    </Reanimated.View>
  </>)
})
