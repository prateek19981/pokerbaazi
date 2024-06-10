import React, { useMemo } from 'react'
import { PanGestureHandlerEventPayload, Gesture, GestureDetector } from 'react-native-gesture-handler'
import { GestureUpdateEvent } from 'react-native-gesture-handler/src/handlers/gestureHandlerCommon'
import { Device } from '@utils'
import { BoardCard, CardCellSize, GameCardSize, GameCardStyle, GameCardVars } from './game-cards'
import { runOnJS, runOnUI, withTiming } from 'react-native-reanimated'
import { GameCellVars } from '../game-cells/game-cells'
import { PICKED_CARD_CELLS_COLUMN_COUNT, BOTTOM_CELL_COUNT, generateCardFantasy } from '../../import/use-game-points'
import { GameCardSwitchType } from '../game-cards-switch/game-cards-switch'

const cardStyle = GameCardStyle[GameCardSize.Larger]
const cardMarginHorizontal = cardStyle.margin * 2
const cardMarginVertical = cardStyle.margin * 2

const DRAG_ZOOM_FACTOR_FANTASY = 1.18
export const DRAG_ZOOM_FACTOR = 1.08
const DRAG_ZOOM_DURATION = 100
const DRAG_ANGLE_DURATION = 100
const DROP_DURATION = 150
const REARRANGE_DURATION = 300

function parseCardRank(rank: string) {
  'worklet'
  if (rank === 'T') return 10
  else if (rank === 'J') return 11
  else if (rank === 'Q') return 12
  else if (rank === 'K') return 13
  else if (rank === 'A') return 14
  else return Number(rank)
}

function setDraggable(roomId: number, data) {
  'worklet'

  global[`draggable_${roomId}`] = data
}

function getDraggable(roomId: number) {
  'worklet'

  return global[`draggable_${roomId}`]
}

export function setFantasyCells(roomId: number, fantasyCells: any[]) {
  'worklet'
  const draggable = getDraggable(roomId)
  draggable.fantasyCells = fantasyCells
}

function testIntersection(cell, card) {
  'worklet'

  const width = cell.width + cardMarginHorizontal
  const height = cell.height + cardMarginVertical

  return (
    card.positionX.value < cell.positionX.value + width / 2 &&
    card.positionY.value < cell.positionY.value + height / 2 &&
    card.positionX.value > cell.positionX.value - width / 2 &&
    card.positionY.value > cell.positionY.value - height / 2
  )
}

export const resetActiveCards = (_roomId) => {
  runOnUI(function (roomId: number) {
    'worklet'
    const draggable = getDraggable(roomId)

    draggable.active = {}
    draggable.actives = []
  })(_roomId)
}

export function resetHighlightedCells(roomId: any) {
  'worklet'

  const draggable = getDraggable(roomId)
  draggable.highlightedCells?.forEach((cell) => {
    if (cell.highlightProgress) {
      cell.highlightProgress.value = 0
    }
  })

  draggable.highlightedCells = []
}

function testCanDropCardsInRow(cells, cards): {card: any, cell: any}[] {
  'worklet'

  if (!cards?.length || !cells?.length) return null

  let freeCells = [...cells]
  let matches = []
  let row = 0
  let matchedCellCount = 0
  let matchedActiveCellCount = 0

  for (const card of cards) {
    const cell = freeCells.find((c: any) => testIntersection(c, card))
    if (cell) {
      matchedCellCount++
      row = cell.row
      // Remove matching cell from a list of free cells
      freeCells = freeCells.filter((e) => e !== cell)

      if (cell.active) {
        matchedActiveCellCount++
      }
    }

    matches.push({ card, cell })
  }

  // no card in any cell
  if (matchedCellCount === 0) {
    return null
  } // all cards in active cells
  else if (matchedActiveCellCount === cards.length) {
    return matches
  }

  // find first active cell of matched row
  const firstActiveCell = cells.find((cell) => cell.row === row && cell.active)

  // no active cell in row
  if (!firstActiveCell) return null

  row-- // make row 0 indexed
  const min = firstActiveCell.key
  const max = row * 5 + (row === 2 ? 3 : 5)

  // check if cards can fit in row cells
  if (max - min >= cards.length) {
    // if left most card is outside the row the place cards in left side of row otherwise at right side
    const lastMatch = matches[matches.length - 1]
    const start = lastMatch.cell ? min : max - cards.length
    matches = []
    for (let i = start; i < start + cards.length; i++) {
      matches.push({ card: cards[i - start], cell: cells[i] })
    }
    return matches
  }

  return null
}

function resetCardPositionConfig(card: any, col: number) {
  'worklet'

  // reset initialPosition and previous
  card.initialPosition = {
    row: 0,
    col,
    cell: 0,
    positionX: card.positionX.value,
    positionY: card.positionY.value,
    angleProgress: card.angleProgress.value,
    scale: CardCellSize.Larger,
  }

  card.previous = {
    row: 0,
    col,
    cell: 0,
    x: card.positionX.value,
    y: card.positionY.value,
    angle: card.angleProgress.value,
    scale: card.scaleProgress.value,
  }
}

function resetCardPosition(card: any) {
  'worklet'

  card.scaleProgress.value = withTiming(1, { duration: DRAG_ZOOM_DURATION })
  card.angleProgress.value = withTiming(card.initialPosition?.angleProgress, { duration: DRAG_ANGLE_DURATION })
}

export function setUserCardsDraggable(roomId: number, userCardsDraggable = true) {
  runOnUI(function (roomId: number, userCardsDraggable: boolean) {
    'worklet'

    const draggable = getDraggable(roomId)
    draggable.userCardsDraggable = userCardsDraggable
  })(roomId, userCardsDraggable)
}

function rearrangeFantasyCards(roomId: number) {
  'worklet'

  const draggable = getDraggable(roomId)
  const bottomCards = draggable.cards?.filter?.((c) => !!c && (c.previous.row === undefined || c.previous.row === 0)) ?? []
  const fantasyCells = draggable.fantasyCells ?? []
  const startPos = Math.ceil((fantasyCells.length - bottomCards.length) / 2)

  fantasyCells.forEach(async (cell: any, col: number) => {
    if (col >= startPos) {
      const card = bottomCards[col - startPos]
      if (card) {
        card.positionX.value = withTiming(cell.x, { duration: REARRANGE_DURATION })
        card.positionY.value = withTiming(cell.y, { duration: REARRANGE_DURATION })
        card.angleProgress.value = cell.angle
        card.scaleProgress.value = CardCellSize.Larger
        card.zIndexProgress.value = col

        resetCardPositionConfig(card, col)
      }
    }
  })
}

export function dragInit(roomId: number, cells: Array<GameCellVars>, bottomCells: Array<GameCellVars>) {
  runOnUI(function (cells: Array<GameCellVars>) {
    'worklet'

    const draggableData = {
      cells: cells.map((cell, key) => {
        const col = Math.floor(key % PICKED_CARD_CELLS_COLUMN_COUNT)
        const row = Math.floor(key / PICKED_CARD_CELLS_COLUMN_COUNT) + 1
        return {
          row,
          col,
          key,
          active: true,
          ...cell,
        }
      }),
      bottomCells: bottomCells.map((cell, key) => {
        const col = Math.floor(key % BOTTOM_CELL_COUNT)
        const row = 0
        return {
          row,
          col,
          key,
          active: true,
          ...cell,
        }
      }),
      cards: [],
      active: {},
      actives: [],
      max: 5,
      count: 0,
      fantasyCells: generateCardFantasy(),
      isTapActive: false,
      tappedCards: [],
      draggableCards: [],
      highlightedCells: [],
      userCardsDraggable: false
    }

    setDraggable(roomId, draggableData)
  })(cells)
}

export async function draggablBoardCard(roomId: number, card: BoardCard) {
  runOnUI(function (roomId: number, card: BoardCard) {
    'worklet'

    const draggable = getDraggable(roomId)

    /* For automatic table opening,
      push all cards that were dealt and moved to the board,
      making them draggable. */
    draggable.draggableCards.push(card)
    draggable.userCardsDraggable = true
  })(roomId, card)
}

export async function setDraggableBoardCards(roomId: number, callbackFinish: (showButton: boolean) => void) {
  'worklet'
  const draggable = getDraggable(roomId)

  if (!draggable.draggableCards.length) return

  const isFantasy = draggable.max > 5

  const emptyDealPositions = []

  if (!isFantasy) {
    draggable.dealtCards.forEach((card: any, index: number) => {
      if (!card) {
        emptyDealPositions.push(index)
      }
    })
  }

  draggable.draggableCards.forEach((card, key) => {

    const cell = isFantasy ? draggable.fantasyCells[key] : draggable.bottomCells[emptyDealPositions[key]]
    const col = isFantasy ? key : emptyDealPositions[key]

    if (cell) {
      /* Setting the initial position for a card already on the board, ensuring that if it is dragged outside,
        it will return to the bottom cells, which represent its initial position. */
      const initialPosition = {
        row: 0,
        col: cell.col ?? key,
        key: cell.col ?? key,
        cell: card.cell || 0,
        positionX: cell.positionX?.value ?? cell.x,
        positionY: cell.positionY?.value ?? cell.y,
        angleProgress: card.angleProgress.value ?? cell.angle,
        scale: CardCellSize.Larger,
      }

      const previous = {
        row: card.row,
        col: card.col || 0,
        cell: card.cell || 0,
        x: card.positionX.value,
        y: card.positionY.value,
        angle: card.angleProgress.value,
        scale: card.scaleProgress.value,
      }

      draggable.count++
      draggable.cards.push({ key: col, previous, initialPosition, ...card })
    }
  })

  // To show the "OK" button when the maximum allowable number of draggable cards has been reached.
  if (draggable.count >= draggable.max) {
    runOnJS(callbackFinish)(true)
  } else {
    runOnJS(callbackFinish)(false)
  }
  draggable.draggableCards = []
}

export async function dealCards(roomId: number, cards: Array<GameCardVars>, cells: Array<boolean>, max = 5, dealtCards: string[], callbackFinish: (showButton: boolean) => void) {
  runOnUI(function (cards: Array<GameCardVars>) {
    'worklet'

    const draggable = getDraggable(roomId)
    const finalCards = []
    cards.forEach((card, key) => {
      if (card) {
        finalCards.push({ key, previous: {}, initialPosition: {}, ...card })
      }
    })

    const draggableData = Object.assign({}, getDraggable(roomId), {
      max,
      count: 0,
      active: {},
      actives: [],
      isTapActive: false,
      tappedCards: [],
      cells: cells.map((active, index) => ({ ...draggable.cells[index], active })),
      cards: finalCards,
      dealtCards,
      userCardsDraggable: true,
    })

    setDraggable(roomId, draggableData)

    // Enabling drag functionality for cards that have already been moved to the board before table auto-open.
    setDraggableBoardCards(roomId, callbackFinish)

  })(cards)
}

export async function tapCards(roomId: number, cards: Array<string>) {
  runOnUI(function (cards: Array<string>) {
    'worklet'

    const draggable = getDraggable(roomId)

    // In case already cards were tapped, scale down them
    if (draggable.tappedCards.length) {
      draggable.tappedCards.forEach((card: { scaleProgress: { value: number } }) => {
        card.scaleProgress.value = withTiming(CardCellSize.Larger, { duration: DROP_DURATION })
      })
    }

    draggable.tappedCards = draggable.cards.filter((card) => cards.includes(card.id))
    draggable.isTapActive = true

    draggable.tappedCards.forEach((card) => {
      // card.previous.col value 0 should not be ignored
      const col = Number.isInteger(card?.previous?.col) ? card?.previous.col : card?.key || 0

      // setting initial and previous position of card
      resetCardPositionConfig(card, col)

      // scale new tapped cards
      card.scaleProgress.value = withTiming(draggable.max > 5 ? DRAG_ZOOM_FACTOR_FANTASY : DRAG_ZOOM_FACTOR, { duration: DRAG_ZOOM_DURATION })
    })
  })(cards)
}

export function sortCards(roomId: number, kind: GameCardSwitchType) {
  runOnUI(function () {
    'worklet'
    const draggable = getDraggable(roomId)

    if (Array.isArray(draggable?.cards)) {
      // sort by suits
      if (kind === 'Suits') {
        draggable.cards.sort((a: any, b: any) => {
          if (a.card?.charAt(1) === b.card?.charAt(1)) return 0
          else return a.card?.charAt(1) < b.card?.charAt(1) ? -1 : 1
        })
      } else {
        // sort buy rank
        draggable.cards.sort((a: any, b: any) => {
          const rankA = parseCardRank(a.card?.charAt(0))
          const rankB = parseCardRank(b.card?.charAt(0))

          if (rankA === rankB) return 0
          else return rankA > rankB ? -1 : 1
        })
      }
      rearrangeFantasyCards(roomId)
    }
  })()
}

export function resetTappedCards(roomId: number, callback: () => void) {
  runOnUI(function (roomId: number) {
    'worklet'
    const draggable = getDraggable(roomId)

    if (draggable.isTapActive) {
      draggable.tappedCards.forEach(resetCardPosition)
      draggable.tappedCards = []
      draggable.isTapActive = false
      runOnJS(callback)()
    }

  })(roomId)
}

export function dropTappedCards(
  roomId: number,
  row: number,
  cols: number[],
  callback: (dragged) => void,
  callbackFinish: (showButton: boolean) => void,
) {
  runOnUI(function (cols: number[]) {
    'worklet'

    const draggable = getDraggable(roomId)

    // find available cells in row
    const cells = draggable.cells.filter((cell: any) => cell.active && cell.row === row && cols.findIndex((col) => col === cell.col) === -1)

    if (draggable.tappedCards.length <= cells.length) {
      const dragged = []

      draggable.tappedCards.forEach((card: any, index: number) => {
        const cell = cells[index]

        // move card to cell
        card.scaleProgress.value = withTiming(CardCellSize.Larger, { duration: DROP_DURATION })
        card.positionX.value = withTiming(cell.positionX?.value, { duration: DROP_DURATION })
        card.positionY.value = withTiming(cell.positionY?.value, { duration: DROP_DURATION })
        card.angleProgress.value = withTiming(0, { duration: DRAG_ANGLE_DURATION })

        const from = {
          row: card.previous?.row || 0,
          col: card.previous?.col || 0,
          cell: card.previous?.cell || 0,
        }

        const to = {
          row: cell.row,
          col: cell.col,
          cell: cell.key || 0,
        }

        card.previous.row = cell.row
        card.previous.col = cell.col
        card.previous.cell = cell.key

        dragged.push({ to, from, cardId: card.id, swapCardId: null })
      })

      // update board card count
      draggable.count += dragged.length

      // show OK button
      if (draggable.count >= draggable.max) {
        runOnJS(callbackFinish)(true)
      }

      // rearrange bottom cards in case of fantasy
      if (draggable.max > 5) {
        rearrangeFantasyCards(roomId)
      }

      runOnJS(callback)(dragged)

      // reset
      draggable.actives = []
      draggable.isTapActive = false
      draggable.tappedCards = []
    }
  })(cols)
}

export function dropBoardCards(roomId: number, row: number, callback: (dragged) => void) {
  runOnUI(function () {
    'worklet'

    const draggable = getDraggable(roomId)
    const cards = draggable.cards.filter((card: any) => card.previous.row === row)

    if (cards.length > 0) {
      const dragged = []
      cards.forEach((card: any) => {
        const { row, col, cell, scale, positionX, positionY, angleProgress } = card.initialPosition

        const from = {
          row: card.previous?.row || 0,
          col: card.previous?.col || 0,
          cell: card.previous?.cell || 0,
        }

        const to = { row, col, cell }

        card.scaleProgress.value = withTiming(scale, { duration: DROP_DURATION })
        card.positionX.value = withTiming(positionX, { duration: DROP_DURATION })
        card.positionY.value = withTiming(positionY, { duration: DROP_DURATION })
        card.angleProgress.value = withTiming(angleProgress, { duration: DRAG_ANGLE_DURATION })

        card.previous = {
          row,
          col,
          cell,
          x: positionX,
          y: positionY,
          angle: angleProgress,
          scale,
        }

        dragged.push({ to, from, cardId: card.id, swapCardId: null })
      })

      // update board card count
      draggable.count -= dragged.length

      // rearrange bottom cards in case of fantasy
      if (draggable.max > 5) {
        rearrangeFantasyCards(roomId)
      }
      runOnJS(callback)(dragged)

      // reset
      draggable.actives = []

      // reset tapped cards if active
      if (draggable.isTapActive) {
        draggable.tappedCards.forEach(resetCardPosition)
        draggable.isTapActive = false
        draggable.tappedCards = []
      }
    }
  })()
}

function dragBegin(id: string, roomId: number, onDragBeginCallback) {
  return function () {
    'worklet'

    const draggable = getDraggable(roomId)

    const activeCard = draggable.cards.find((card) => card.id === id)

    // {draggable.active} condition added to ignore other touchables if a card is currently being dragged
    if (activeCard?.card === 'CB') {
      runOnJS(onDragBeginCallback)()
      return
    }
    if (!activeCard || Object.keys(draggable.active).length || !draggable.userCardsDraggable) return

    if (!activeCard.previous?.row && draggable.count < draggable.max) {
      draggable.isTapActive = true
    }

    draggable.actives = [activeCard]
    draggable.active = activeCard

    for (const card of draggable.actives) {
      // card.previous.col value 0 should not be ignored
      const col = Number.isInteger(card?.previous?.col) ? card?.previous.col : card?.key || 0

      // setting initial position of card only for the first time when previous is not set
      if (card?.previous && !Object.keys(card.previous).length) {
        card.initialPosition = {
          row: 0,
          col,
          cell: 0,
          key: 0,
          positionX: card?.positionX.value,
          positionY: card?.positionY.value,
          angleProgress: card?.angleProgress.value,
          scale: CardCellSize.Larger,
        }
      }

      card.previous = {
        row: card?.previous?.row || 0,
        col,
        cell: card?.previous?.cell || 0,
        x: card?.positionX.value,
        y: card?.positionY.value,
        angle: card?.angleProgress.value,
        scale: card?.scaleProgress.value,
      }
      card.scaleProgress.value = withTiming(draggable.max > 5 ? DRAG_ZOOM_FACTOR_FANTASY : DRAG_ZOOM_FACTOR, { duration: DRAG_ZOOM_DURATION })
    }
  }
}

function dragUpdate(id: string, roomId: number) {
  return function (shift: GestureUpdateEvent<PanGestureHandlerEventPayload>) {
    'worklet'
    const draggable = getDraggable(roomId)

    // ignoring other touchables if a card is currently being dragged or drag only if there is any active card
    if (draggable.active.id !== id || !draggable.actives.length || !draggable.userCardsDraggable) {
      return
    }

    // if tapped card
    if (draggable.isTapActive) {

      const tappedCard = draggable.tappedCards.find((card) => card.id === id)

      // if dragged card is not from tapped cards, reposition all tapped cards to bottom
      if (!tappedCard) {
        draggable.tappedCards.forEach(resetCardPosition)
        draggable.tappedCards = []
      } else {
        // sort tap cards based on position from left to right
        draggable.actives = [...draggable.tappedCards].sort((a, b) => a.previous.x - b.previous.x)
        draggable.dragProgress = 0 // dragProgress to be used to bring cards closer in case of multiple cards selected
      }
      draggable.isTapActive = false
    }

    const up = 30 * Device.tableScale
    const width = cardStyle.width + cardMarginHorizontal

    for (let index = 0; index < draggable.actives.length; index++) {
      const card = draggable.actives[index]

      let x = card.previous.x
      let y = card.previous.y

      // if tapped cards then bring all of them closer to the current dragged card
      if (draggable.tappedCards?.length) {
        const position = index - draggable.actives.findIndex(c => c.id === draggable.active.id)

        if (draggable.dragProgress < 1) {
          draggable.dragProgress = Math.min((Math.abs(shift.translationY) / up), 1)
        }

        const to = ((draggable.active.previous.x + width * position) - card.previous.x) * draggable.dragProgress

        x = (card.previous.x + to)
        y = draggable.active.previous.y
      }

      card.positionX.value = x + shift.translationX
      card.positionY.value = y + shift.translationY

      // update card angle on drag
      if (card.angleProgress.value !== 0) {
        card.angleProgress.value = 0
      }
      // update card scale on drag
      if (card.scaleProgress.value !== DRAG_ZOOM_FACTOR) {
        card.scaleProgress.value = DRAG_ZOOM_FACTOR
      }
    }

    const dropMatches = testCanDropCardsInRow(draggable.cells, draggable.actives)

    // check if card was already in picked cell
    const isPickedCellCard = draggable.actives[0].previous.row > 0

    if (dropMatches && (draggable.count < draggable.max || isPickedCellCard)) {
      // highlight cells
      const highlightedCells = []
      for (const { cell } of dropMatches) {
        highlightedCells.push(cell)
        if (cell.highlightProgress.value !== 1) {
          cell.highlightProgress.value = 1
        }
      }

      // unhighlight cells
      draggable.highlightedCells.forEach((c: any) => {
        if (!highlightedCells.find(d => d.id === c.id)) {
          c.highlightProgress.value = 0
        }
      })
      draggable.highlightedCells = highlightedCells
    } else {
      resetHighlightedCells(roomId)
    }
  }
}

function dragFinalize(id: string, roomId: number, callback: (dragged) => void, callbackFinish: (showButton: boolean, showPopup?: boolean) => void, onTap: (cards: number) => void) {
  return function () {
    'worklet'
    const dragged = []

    const draggable = getDraggable(roomId)

    resetHighlightedCells(roomId)
    // ignoring other touchables if a card is currently being dragged
    if (draggable.active.id !== id) {
      return
    }

    draggable.active = {}

    // drag only if there is any active card
    if (!draggable.actives.length) return

    // handle tap
    if (draggable.isTapActive) {

      const activeCard = draggable.cards.find((card) => card.id === id)

      // if tapped card is not from board
      if (!activeCard.previous?.row) {
        const reTappedCard = draggable.tappedCards.find((c) => c.id === activeCard.id)

        if (!reTappedCard) {
          // tapped cards can be <= 5, remove first card to maintain this
          if (draggable.tappedCards.length >= Math.min(draggable.max - draggable.count, 5)) {
            const card = draggable.tappedCards.shift()
            resetCardPosition(card)
          }
          draggable.tappedCards.push(activeCard)
          activeCard.angleProgress.value = withTiming(activeCard.initialPosition?.angleProgress ?? 0, { duration: DRAG_ANGLE_DURATION })
        } else {
          // reposition card back to bottom on tap second time
          draggable.tappedCards = draggable.tappedCards.filter(c => c.id !== reTappedCard.id)
          resetCardPosition(reTappedCard)
        }

        if (draggable.tappedCards.length === 0) {
          draggable.isTapActive = false
        }
        runOnJS(onTap)(draggable.tappedCards.length)
      } else {
        // board tapped card is not considered as tapped card
        activeCard.scaleProgress.value = withTiming(1, { duration: DRAG_ZOOM_DURATION })
      }

      return
    }

    const dropMatches = testCanDropCardsInRow(draggable.cells, draggable.actives)

    const actives = draggable.actives.reduce(
      (accumulator, card, index) => {
        let to = dropMatches?.[index]?.cell
        const swap = to && draggable.cards.find((card) => card?.previous?.row === to?.row && card?.previous?.col === to?.col)

        // when user drop the card anywhere outside the board, it returns to initial position
        // dropMatches condition added in case of tapped card drops during fantasy hand
        if (!to || (to && !dropMatches)) {
          to = card.initialPosition
        }
        accumulator.drop.push([card, to, swap])

        accumulator.count++
        return accumulator
      },
      {
        count: 0,
        drop: [],
      },
    )

    const skip = actives.count !== draggable.actives.length

    for (const [card, cell, swap] of actives.drop) {
      const notRevert = !skip && (swap || card.previous?.row || draggable.count < draggable.max)

      // move card to drop or prev position
      const cellPositionX = cell.positionX?.value ?? cell.positionX
      const cellPositionY = cell.positionY?.value ?? cell.positionY
      const cellAngleProgress = cell.angleProgress?.value ?? cell.angleProgress
      card.scaleProgress.value = withTiming(1, { duration: DROP_DURATION })
      card.positionX.value = withTiming(notRevert ? cellPositionX : card.previous?.x, { duration: DROP_DURATION })
      card.positionY.value = withTiming(notRevert ? cellPositionY : card.previous?.y, { duration: DROP_DURATION })
      card.angleProgress.value = withTiming(notRevert ? cellAngleProgress : card.previous.angle, { duration: DRAG_ANGLE_DURATION })

      if (!notRevert) continue

      const from = {
        row: card.previous?.row || 0,
        col: card.previous?.col || 0,
        cell: card.previous?.cell || 0,
      }

      const to = {
        row: cell.row,
        col: cell.col,
        cell: cell.key || 0,
      }

      // checking if card is dropped on same position or not
      const sameCardDropPosition = JSON.stringify(to) === JSON.stringify(from)

      if (swap && !sameCardDropPosition) {
        swap.positionX.value = withTiming(card.previous?.x, { duration: DROP_DURATION })
        swap.positionY.value = withTiming(card.previous?.y, { duration: DROP_DURATION })
        swap.angleProgress.value = withTiming(card.previous.angle, { duration: DROP_DURATION })
        swap.previous.row = from.row
        swap.previous.col = from.col
        swap.previous.cell = from.cell

        // swapping initial positions too
        const swappedPosition = { ...swap.initialPosition }
        swap.initialPosition = { ...card.initialPosition }
        card.initialPosition = swappedPosition
      } else if (from.row === 0 && to.row !== 0) {
        draggable.count++
      } else if (from.row !== 0 && to.row === 0) {
        draggable.count--
      }

      card.previous.row = cell.row
      card.previous.col = cell.col
      card.previous.cell = cell.key

      dragged.push({ to, from, cardId: card.id, swapCardId: swap?.id || null })
    }

    // show or hide OK button
    if (draggable.count >= draggable.max) {

      /* Handled scenarios where dragging a third card occurs when the maximum allowable cards on the board is set to 2:
        1. Verified if the dragged length is equal to 1, specifically in the case of card swapping.
        2. Checked whether the {row} is from the {from} or {to} deal card.
      */
      const showPopupMessage = dragged.length ? dragged[0].to.row === 0 && dragged[0].from.row === 0 : true

      runOnJS(callbackFinish)(true, showPopupMessage)
    } else {
      runOnJS(callbackFinish)(false)
    }

    // rearrange bottom cards in case of fantasy
    if (draggable.max > 5) {
      rearrangeFantasyCards(roomId)
    }

    runOnJS(callback)(dragged)

    // reset active cards list to empty once drag complete
    draggable.actives = []
    draggable.tappedCards = []
  }
}

export interface GameCardProps {
  id: string
  roomId: number
  onFinalize(showButton: boolean, showPopup?: boolean): void
  onDrag(dragged): void
  onTap(cards: number): void
  onDragBeginCallback(): void
  children?: React.ReactNode
}

export function Draggable(props: GameCardProps) {
  const { id, roomId, onFinalize, onDrag, onTap, children, onDragBeginCallback } = props

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onBegin(dragBegin(id, roomId, onDragBeginCallback))
        .onUpdate(dragUpdate(id, roomId))
        .onFinalize(dragFinalize(id, roomId, onDrag, onFinalize, onTap)),
    [],
  )

  return <GestureDetector gesture={panGesture}>{children}</GestureDetector>
}
