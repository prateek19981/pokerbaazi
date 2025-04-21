import React, { ForwardedRef, forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, {
  interpolate,
  runOnJS,
  runOnUI,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated'

import { CustomImage } from '@components'
import { delay, Device } from '@utils'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { Board, DealCards } from '@services'
import { generateCardFantasy, UseGamePoints } from '../../import/use-game-points'
import { GamePoint, GamePointWithAngle, PointPosition, TOGGLE } from '../common/common'
import {
  dealCards,
  DRAG_ZOOM_FACTOR,
  draggablBoardCard,
  Draggable,
  dropBoardCards,
  dropTappedCards,
  resetTappedCards,
  tapCards,
  resetActiveCards,
  setFantasyCells,
  setUserCardsDraggable
} from './draggable'
import { styles } from './game-cards.styles'
import { CardType, DeckType, getOFCDeckCardImage } from '@assets'

enum CardCellType {
  BOTTOM= 'BOTTOM',
  PICKED = 'PICKED',
  DISCARDS = 'DISCARDS',
}

export enum CardCellSize {
  'Larger' = 1,
  'Large' = 0.9,
  'Smaller' = 0.65,
  'Small' = 0.55,
  'Default' = 0.7
}

const VISIBILITY_SCALE = 0.5
const MOVE_DURATION = 250
const SHOW_DURATION = 250
const HIDE_DURATION = 250
const ANGLE_DURATION = 250
const SCALE_DURATION = 250
const GameCardStyle = styles

export { GameCardStyle }

export enum GameCardSize {
  Large = 'ContainerLarge', // 50 x 70
  Larger = 'ContainerLarger', // 45 x 63
  Default = 'ContainerDefault', // 35 x 49
  Smaller = 'ContainerSmaller', // 30 x 42
  Small = 'ContainerSmall', // 25 x 35
}

export enum GameCardVisibilityAnimationType {
  Default = 'default',
  Top = 'top',
  Right = 'right',
  Bottom = 'bottom',
  Left = 'left',
  TopReversed = 'top-reversed',
  RightReversed = 'right-reversed',
  BottomReversed = 'bottom-reversed',
  LeftReversed = 'left-reversed',
}

export interface GameCardProps {
  id: string
  blocksNotInitialized: SharedValue<boolean>
  isUserCard: boolean
}

export interface GameCardRef {
  getVariables?: () => GameCardVars
  getCard?: () => CardType
  setCard?: (card: CardType) => void
  getDeck?: () => DeckType
  setDeck?: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition?: (value: GamePoint, animate?: boolean, delay?: number) => void
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animate?: boolean, delay?: number) => Promise<void>
  setAngle?: (value: number, animate?: boolean) => void
  setSize?: (animate: boolean, point: GamePoint, cardCellType: CardCellType) => void
}

export interface GameCardVars {
  id: string
  card: CardType
  width: number
  height: number
  positionX: SharedValue<number>
  positionY: SharedValue<number>
  visibilityProgress: SharedValue<number>
  angleProgress: SharedValue<number>
  scaleProgress: SharedValue<number>
  zIndexProgress: SharedValue<number>
}

const getCardSize = (point: GamePoint, cardCellType: CardCellType) => {
  switch (cardCellType) {
    case CardCellType.DISCARDS:
      return point.position === PointPosition.Bottom ? GameCardSize.Smaller : GameCardSize.Small
    default:
      return point.position === PointPosition.Bottom ? GameCardSize.Larger : GameCardSize.Smaller
  }
}

const GameCardComponent = forwardRef((props: GameCardProps, ref: ForwardedRef<GameCardRef>) => {

  const { id, blocksNotInitialized, isUserCard } = props

  const sizeStyle = {
    width: styles[GameCardSize.Larger].width,
    height: styles[GameCardSize.Larger].height,
    borderRadius: styles[GameCardSize.Larger].borderRadius
  }

  const cardImageRef = useRef(null)

  const positionX = useSharedValue(0, true)
  const positionY = useSharedValue(0, true)
  const visibilityProgress = useSharedValue(0, true)
  const angleProgress = useSharedValue(0, true)
  const scaleProgress = useSharedValue(1, true)

  const zIndexProgress = useSharedValue(0, true)

  const cardValueRef = useRef<CardType>('CB' as CardType)
  const deckBackValueRef = useRef<DeckType>('classic' as DeckType)
  const deckFrontValueRef = useRef<DeckType>('classic' as DeckType)
  const visibilityValueRef = useRef<boolean>(false)

  const cardContainerStyle = useAnimatedStyle(() => {
    // if card is not visible then scale down it 0
    const scaleValue = visibilityProgress.value === 0 ? 0 : scaleProgress.value * interpolate(visibilityProgress.value, [0, 1], [VISIBILITY_SCALE, 1])

    // if card is dragging, update its zIndex
    const zIndex = scaleProgress.value === DRAG_ZOOM_FACTOR ? 20 : zIndexProgress.value

    if (Device.isIOS || blocksNotInitialized.value || isUserCard) {
      return {
        transform: [
          { translateX: positionX.value },
          { translateY: positionY.value },
          { rotate: `${angleProgress.value}deg` },
          { scale: scaleValue }
        ],
        opacity: visibilityProgress.value,
        zIndex
      }
    } else {
      return {
        translateX: positionX.value,
        translateY: positionY.value,
        scaleX: scaleValue,
        scaleY: scaleValue,
        opacity: visibilityProgress.value,
        zIndex
      }
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getVariables: () => ({
      id,
      card: cardValueRef.current,
      width: styles[GameCardSize.Larger].width,
      height: styles[GameCardSize.Larger].height,
      positionX,
      positionY,
      visibilityProgress,
      angleProgress,
      scaleProgress,
      zIndexProgress
    }),

    getCard: (): CardType => {
      'worklet'
      return cardValueRef.current
    },

    setSize: (animate, point: GamePoint, cardCellType: CardCellType) => {
      let value: number
      const cardSize = getCardSize(point, cardCellType)
      switch (cardSize) {
        case GameCardSize.Larger:
          value = 1
          break
        // case GameCardSize.Large:
        //   value = 0.9
        //   break
        case GameCardSize.Smaller:
          value = 0.65
          break
        case GameCardSize.Small:
          value = 0.55
          break
        default:
          value = 0.7
      }

      scaleProgress.value = animate ? withTiming(value, { duration: SCALE_DURATION }) : value
    },

    setCard: (card: CardType) => {
      if (!cardImageRef.current) {
        return
      }
      if (cardImageRef.current && (card !== cardValueRef.current)) {
        if (!getOFCDeckCardImage(deckBackValueRef.current, card)) {
          return
        }
        cardValueRef.current = card
        cardImageRef.current.setNativeProps({ source: getOFCDeckCardImage(deckBackValueRef.current, card) })
      }
    },

    getDeck: (): DeckType => deckBackValueRef.current,

    setDeck: (backDeck: DeckType, frontDeck?: DeckType) => {
      if (cardImageRef.current && (backDeck !== deckBackValueRef.current || frontDeck !== deckFrontValueRef.current)) {
        deckBackValueRef.current = backDeck || deckBackValueRef.current
        deckFrontValueRef.current = frontDeck || backDeck || deckFrontValueRef.current

        cardImageRef.current?.setNativeProps({ source: getOFCDeckCardImage(deckFrontValueRef.current, cardValueRef.current) })
      }
    },

    setPosition: (value: GamePoint, animate = true, delay = 0) => {
      positionX.value = animate ? withDelay(delay, withTiming(value.x, { duration: MOVE_DURATION })) : value.x
      positionY.value = animate ? withDelay(delay, withTiming(value.y, { duration: MOVE_DURATION })) : value.y
    },

    getVisibility: () => visibilityValueRef.current,

    setVisibility: (value: boolean | typeof TOGGLE, animate = true, delay = 0) => new Promise<void>((resolve) => {
      if (visibilityValueRef.current !== value || value === TOGGLE) {
        visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
        visibilityProgress.value = animate
          ? withDelay(delay, withTiming(
            value ? 1 : 0,
            { duration: value ? SHOW_DURATION : HIDE_DURATION },
            (finished) => finished && runOnJS(resolve)()
          ))
          : (value ? 1 : 0)
        if (!animate) {
          resolve()
        }
      } else {
        resolve()
      }
    }),

    setAngle: (value: number, animate = true) => {
      angleProgress.value = animate ? withTiming(value, { duration: ANGLE_DURATION }) : value
    }

  }))

  return (
    <Reanimated.View style={[styles.Container, sizeStyle, cardContainerStyle]}>
      <CustomImage style={[styles.Backer, sizeStyle]} contentFit={'fill'} ref={cardImageRef} source={getOFCDeckCardImage('classic', 'CB')} />
    </Reanimated.View>
  )

})

export const GameCard = memo(GameCardComponent)

export interface GameCardsRef {
  board(dealer: GamePoint, params: Array<Board>, frontDeckType: DeckType, backDeckType: DeckType): void
  deal(dealer: GamePoint, params: Array<DealCards>, frontDeckType: DeckType, backDeckType: DeckType): void
  tapCards(params: Array<CardType>): void
  reposition: () => void
  updateCards: (backDeckType: DeckType, frontDeckType: DeckType) => void
  clean(): void
  getVariables(): {
    disabled: Array<string>
    board: Array<string>
  }
  getUserBoard(): BoardCard[]
  dropTappedCards: (row: number) => void
  dropBoardCards: (row: number, callback: () => void) => void
  resetTappedCards: () => void
}

export interface GameCardsProps {
  ref?: Ref<GameCardsRef>
  points: UseGamePoints
  onDrag(dragged?: boolean): void
  onDragFinalize(showButton: boolean, showPopup?: boolean): void
  onTap(cards: number): void
  table: PokerTableViewOFC
  blocksNotInitialized: Reanimated.SharedValue<boolean>
  dragBeginCallback: () => void
  showFirstDealTip: () => void
  enableFirstDealPlacement: boolean
}

// const PLAYER_CARDS_COUNT = 14
const PLAYER_CARDS_COUNT = 17

enum BoardCardStatus {
  None,
  Board,
  Hand,
  Disabled,
}

export interface BoardCard extends GameCardRef {
  status: BoardCardStatus
  row: number
  col: number
  active: boolean
}

const GameCardsComponent = forwardRef((props: GameCardsProps, ref: ForwardedRef<GameCardsRef>) => {
  const { points, onDragFinalize, onDrag, onTap, table, blocksNotInitialized, dragBeginCallback, showFirstDealTip, enableFirstDealPlacement = false } = props

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setRerender] = useState(Date.now())

  const deck = useRef<Array<BoardCard>>([])

  const { pickedCardCells, bottomCardCells, unusedCardCells } = points

  const numberOfSeats = points.numberOfSeats

  const boards = useRef(pickedCardCells.map(() => Array(13)))

  const setCardDeck = (card: BoardCard, frontDeckType: DeckType, backDeckType: DeckType) => {
    if (card && card.getCard() !== 'CB') {
      card.setDeck(frontDeckType)
    } else {
      card.setDeck(backDeckType)
    }
  }

  const handleDragFinalize = useCallback((dragged) => {
    const currentUserSeatId = table.connector?.gameState?.userSeatId
    if (currentUserSeatId === null || currentUserSeatId === undefined || currentUserSeatId === -1) return // fix for NGEB-5977

    const cards = dragged.map((arrange) => {
      const card = deck.current[Number(arrange.cardId)]

      // swapCard should have a card or undefined in case dropped to empty cell
      // this will place swipe card on `from` cell or will make the cell empty
      const swapCard = Object.prototype.toString.call(arrange.swapCardId) === '[object String]' ? deck.current[Number(arrange.swapCardId)] : undefined

      // add card to board only if it dropped to a board cell not bottom cell
      if (arrange.to.row > 0) {
        boards.current[currentUserSeatId][arrange.to.cell] = card
        card.status = BoardCardStatus.Board
      } else {
        card.status = BoardCardStatus.Hand
      }

      card.row = arrange.to.row
      card.col = arrange.to.col

      if (swapCard) {
        swapCard.row = arrange.from.row
        swapCard.col = arrange.from.col
      }

      if (arrange.from.row > 0) {
        boards.current[currentUserSeatId][arrange.from.cell] = swapCard
      }

      if (swapCard && arrange.from.row === 0) {
        swapCard.status = BoardCardStatus.Hand
      }

      return ({
        card: card.getCard(),
        swapCard: swapCard ? swapCard.getCard() : '',
        ...arrange
      })
    })

    onDrag(cards)

  }, [onDragFinalize, deck])

  useImperativeHandle(ref, () => ({
    getVariables: () => {
      const userSeatId = table.connector.gameState?.userSeatId
      return {
        disabled: [
          ...deck.current
            .filter((card, index) => index % numberOfSeats === userSeatId && card.status === BoardCardStatus.Disabled)
            .map((card) => card.getCard())
        ],
        board: [...(boards.current[userSeatId]?.map?.((card) => (card ? card.getCard() || null : null)) || [])]
      }
    },

    getUserBoard: () => {
      const { userSeatId } = table.connector.gameState

      if (userSeatId !== null && userSeatId >= 0) {
        return boards.current[userSeatId]
      }
      return []
    },

    discard(params: Array<DealCards>) {

      params.forEach((param) => {
        const available = deck.current
          .filter((card, index) => index % numberOfSeats === param.seatId && card.status !== BoardCardStatus.Board)
          .sort((a, b) => Number(b.getVisibility()) - Number(a.getVisibility()))

        param.cards.forEach((value, index) => {
          const delay = 100 * index
          const point = unusedCardCells[param.seatId][index]
          const card = available[index]

          if (card.status === BoardCardStatus.Disabled) return

          card.status = BoardCardStatus.Disabled
          card.setCard(value as CardType)
          card.setVisibility(true, true, delay)
          card.setPosition(point, true, delay)
          card.setSize(true, point, CardCellType.DISCARDS)
        })
      })
    },

    reposition() {
      // update state to enable rerender
      setRerender(Date.now())

      const { userSeatId } = table.connector.gameState
      // update cards position after rerender
      setTimeout(() => {
        // arrange cards position if rerender (only in case of seat taking and shifting)
        boards.current.forEach((_, seatId) => {
          // refresh board cards position
          boards.current[seatId].forEach((_, index) => {
            const card = boards.current[seatId][index]
            const point = pickedCardCells[seatId][index]

            card?.setPosition(point)
            card?.setSize(false, point, CardCellType.PICKED)
          })

          // refresh discards cards position
          deck.current
            .filter((card, index) => index % numberOfSeats === seatId && card.status === BoardCardStatus.Disabled)
            .forEach((card, index) => {
              const point = unusedCardCells[seatId][index]
              if (point && card) {
                card.setPosition(point, true)
                card.setSize(false, point, CardCellType.DISCARDS)
              }
            })

          // refresh deal cards position for opponents on board and for self in bottom cell
          if (userSeatId !== seatId) {
            const dealCards = deck.current.filter((card, index) => index % numberOfSeats === seatId && card.status === BoardCardStatus.Hand)

            if (dealCards.length > 0) {
              const availableBoardCardIndex = []

              for (let i = 0; i < 13; i++) {
                if (!boards.current[seatId][i]) {
                  availableBoardCardIndex.push(i)
                }
              }

              // for opponent pickedCardCells to be used
              const cell = pickedCardCells[seatId]

              dealCards.forEach((card, index) => {
                const point = cell[availableBoardCardIndex[index]]
                if (point && card) {
                  card.setPosition(point, true)
                  card.setSize(false, point, CardCellType.PICKED)
                }
              })
            }
          }
        })
      }, 10)
    },

    board(dealer: GamePoint, params: Array<Board>, frontDeckType: DeckType, backDeckType: DeckType) {
      params.forEach((param) => {
        let used = 0

        if (param.isPlayer) {
          // TODO: We can remove it after testing
          resetActiveCards(table.roomId)
          setUserCardsDraggable(table.roomId, false)
        }
        const available = deck.current
          .filter(
            (card, index) =>
              index % numberOfSeats === param.seatId && (card.status === BoardCardStatus.None || card.status === BoardCardStatus.Hand)
          )
          .sort((a, b) => Number(b.getVisibility()) - Number(a.getVisibility()))

        param.cards.forEach((value, index) => {
          const point = pickedCardCells[param.seatId][index]
          let card = boards.current[param.seatId][index]

          if (value === null) return

          if (card && value === card.getCard() && card.getVisibility()) {
            card.setPosition(point, !!param.shouldAnimate)
            return
          }

          // if value is CB this must be case of non player fantasy, in that case no need to update card position
          const cardIndex = value === 'CB' ? -1 : boards.current[param.seatId].findIndex((c) => c && c.getCard() === value)

          // if card with value already present, then update card position
          if (boards.current[param.seatId][cardIndex]) {
            if (card && pickedCardCells[param.seatId][cardIndex]) {
              card.setPosition(pickedCardCells[param.seatId][cardIndex], !!param.shouldAnimate)
            }
            boards.current[param.seatId][cardIndex].setPosition(point, !!param.shouldAnimate)
            boards.current[param.seatId][index] = boards.current[param.seatId][cardIndex]
            boards.current[param.seatId][cardIndex] = card
            return
          }

          if (!card) {
            card = boards.current[param.seatId][index] = available[used++]
          }

          const delay = 100 * used

          if (!card.getVisibility()) {
            card.setPosition(dealer, false)
            card.setVisibility(true, true, delay)
          }

          card.setPosition(point, !!param.shouldAnimate, delay)
          card.setCard(value)
          setCardDeck(card, frontDeckType, backDeckType)

          card.status = BoardCardStatus.Board
        })

        boards.current[param.seatId].forEach((card, index) => {
          if (card) {
            const point = pickedCardCells[param.seatId][index]
            card.setSize(true, point, CardCellType.PICKED)
            card.setAngle(0, false)
            card.active = param.cells[index]
            card.row = Math.floor(index / 5) + 1
            card.col = index % 5
          }

          /* Invoke the draggableBoardCards function only if a value exists, and the cell index is true
           (applicable in the scenario of table auto-open when certain cards have already been placed on the board). */
          if (card && card.active) {
            draggablBoardCard(table.roomId, { ...card.getVariables(), row: card.row, col: card.col, cell: index })
          }
        })

        // discard cards to set post board cards
        const discards = deck.current
          // Added a condition for 'CB' when 3 users are playing during a fantasy hand.
          // This prevents the current user's card backs from being incorrectly set to status 'discards'.
          .filter((card, index) => (card.getCard() !== 'CB' && param.discards.includes(card.getCard())) || (index % numberOfSeats === param.seatId && card.status !== BoardCardStatus.Board))
          .sort((a, b) => Number(b.getVisibility()) - Number(a.getVisibility()))

        param.discards.forEach((value, index) => {
          const delay = 100 * index
          const point = unusedCardCells[param.seatId][index]

          // find card of value (if not CB) from discards cards list
          let card = value !== 'CB' && discards.find((card) => card.getCard() === value)

          if (!card) {
            card = discards[index]
          }

          if (!card) return

          card.status = BoardCardStatus.Disabled
          card.setCard(value as CardType)
          card.setVisibility(true, true, delay)
          card.setPosition(point, !!param.shouldAnimate, delay)
          card.setSize(true, point, CardCellType.DISCARDS)
          card.setAngle(0, false)
          setCardDeck(card, frontDeckType, backDeckType)
        })

      })
    },

    tapCards(params: Array<CardType>) {
      if (!params?.length) return

      const userSeatId = table.connector.gameState?.userSeatId
      const cards = deck.current.filter((card, index) => {
        const seatId = index % numberOfSeats
        return seatId === userSeatId && params.includes(card.getCard())
      })

      tapCards(
        table.roomId,
        cards.map((card) => card.getVariables().id)
      )
    },

    deal(dealer: GamePoint, params: Array<DealCards>, frontDeckType: DeckType, backDeckType: DeckType): void {

      params.forEach(async(param) => {
        const available = deck.current.filter((card, index) => {
          const seatId = index % numberOfSeats
          return seatId === param.seatId && [BoardCardStatus.None, BoardCardStatus.Hand].includes(card.status)
        })

        const isPlayerFantasy = param.isFantasy && param.isPlayer

        // Filtering out cards that are having null value
        const filteredCards = param.cards?.filter((card) => card)
        let dealUserCards = param.isFantasy ? filteredCards : param.cards
        if (available.length < filteredCards.length) return

        const isFirstDeal = filteredCards.length === 5 && enableFirstDealPlacement

        // in case of non player's fantasy cards to be placed in pickedCardCells
        // in case of first time deal happens position all cards in bottom row of board
        let cells = isPlayerFantasy
          ? generateCardFantasy(PointPosition.Bottom, param.cards.length)
          : param.isPlayer && !isFirstDeal
            ? bottomCardCells[param.seatId]
            : pickedCardCells[param.seatId].filter((_, index) => param.cells[index])

        if (isPlayerFantasy) {
          runOnUI(setFantasyCells)(table.roomId, cells)

          // if some fantasy cards are dealt(rest in board) position them in middle
          if (param.cards.length > filteredCards.length) {
            const startPos = Math.ceil((param.cards.length - filteredCards.length) / 2)
            cells = cells.slice(startPos)
          }

        }

        let counter = 0
        let cards = []

        dealUserCards.forEach((value, index) => {
          const card = available[counter]
          if (value && card) {
            const delay = 100 * index
            const point = cells?.[index] as GamePointWithAngle

            if (point) {
              card.setPosition(dealer, false)
              card.setCard(value as CardType)
              card.setAngle(point.angle || 0)
              card.setVisibility(true, true, delay)
              card.setPosition(point, !!param.shouldAnimate, delay)
              setCardDeck(card, frontDeckType, backDeckType)

              card.setSize(true, point, CardCellType.PICKED)
              card.status = BoardCardStatus.Hand
              card.active = true
            }
            cards.push(card)
            counter++
          } else {
            cards.push(null)
          }
        })

        // in case of first time deal happens make board cards draggable and send event to BE
        if (param.isPlayer && !param.isFantasy && isFirstDeal) {
          showFirstDealTip()
          const dragged = []
          cards.forEach((card, index) => {
            draggablBoardCard(table.roomId, { ...card.getVariables(), row: 1, col: index, cell: index })
            dragged.push({ cardId: card.getVariables().id, to: { row: 1, cell: index, col: index }, from: { row: 0, cell: index, col: index } })
          })

          handleDragFinalize(dragged)
          cards = []
          dealUserCards = Array(5)
        }

        if (param.isPlayer && param.cells.length) {
          // delay added to avoid cards getting dragged while they are being dealt
          dealCards(
            table.roomId,
            cards.map((card) => card?.getVariables()),
            param.cells,
            param.maxCard,
            dealUserCards,
            onDragFinalize
          )
          await delay(300)
          setUserCardsDraggable(table.roomId, true)
        }
      })
    },

    updateCards: (backDeckType: DeckType, frontDeckType: DeckType) => {
      deck.current.forEach((cardRef) => {
        setCardDeck(cardRef, frontDeckType, backDeckType)
      })
    },

    dropTappedCards: (row: number) => {
      const { userSeatId } = table.connector.gameState
      if (userSeatId !== null && userSeatId >= 0) {
        const cols = boards.current[userSeatId].filter(card => card && card.row === row).map((card) => card.col)
        dropTappedCards(table.roomId, row, cols, handleDragFinalize, onDragFinalize)
      }
    },

    dropBoardCards: (row: number, callback: () => void) => {
      dropBoardCards(table.roomId, row, (params: any) => {
        handleDragFinalize(params)
        callback()
      })
    },

    resetTappedCards: () => {
      resetTappedCards(table.roomId, onDrag)
    },

    clean() {
      deck.current.forEach((card) => {
        card.setCard('CB')
        card.setVisibility(false, true)
        card.status = BoardCardStatus.None
        card.getVariables().zIndexProgress.value = 0
        card.getVariables().angleProgress.value = 0
      })

      boards.current = pickedCardCells.map(() => [])
    }
  }))

  const board = Array.from({ length: PLAYER_CARDS_COUNT * numberOfSeats }, (empty, index) => {
    const seatId = index % numberOfSeats
    const isUserCard = seatId === table.connector.gameState?.userSeatId

    const card = (
      <GameCard
        id={`${index}`}
        key={`ACTIVE-CARD-${index}`}
        ref={(ref) => {
          const status = deck.current[index]?.status ?? BoardCardStatus.None
          deck.current[index] = Object.assign({}, ref, { status, row: 0, col: 0, active: true })
        }}
        blocksNotInitialized={blocksNotInitialized}
        isUserCard={isUserCard}
      />
    )

    if (isUserCard) {
      return (<Draggable id={`${index}`} roomId={table?.roomId} key={`DRAGGABLE-CARD-${index}`} onDrag={handleDragFinalize} onFinalize={onDragFinalize} onTap={onTap} onDragBeginCallback={dragBeginCallback}>{card}</Draggable>)
    }

    return card
  })

  return (<>{board}</>)
})

export const GameCards = memo(GameCardsComponent)
