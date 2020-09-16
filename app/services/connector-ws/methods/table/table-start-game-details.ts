import { splitCardsUtil } from '../../utils/util-functions'

function startGameResponseHandler(response) {
  if (!response.details) {
    return {
      dealerSeatId: -1,
      smallBlindSeatId: -1,
      bigBlindSeatId: -1,
      isPlaying: false,
      // straddleSeatId: -1,
    }
  }

  const res: any = {}
  // res.straddleSeatId = -1

  for (const entries in Object.keys(response.details)) {
    if (response.details[entries].d === true) {
      res.dealerSeatId = response.details[entries].tableIndex
    }
    if (response.details[entries].sb === true) {
      res.smallBlindSeatId = response.details[entries].tableIndex
    }
    if (response.details[entries].bb === true) {
      res.bigBlindSeatId = response.details[entries].tableIndex
    }
    if (response.details[entries].straddle === true) {
      res.straddleSeatId = response.details[entries].tableIndex
    }
  }
  res.isPlaying = true

  return res
}

const getNumberOfCards = (gameType: number) => {
  switch (gameType) {
    case 1:
      return 2
    case 2:
      return 4
    default:
      return 5
  }
}

const getSeatIndices = res => {
  const indices = []
  let cards = []
  let seatId
  const tableIndex = res.tableIndex
  for (const values in Object.values(res.details)) {
    indices.push(Number(res.details[values].tableIndex))
    if (res.playing) {
      const userCards = splitCardsUtil(res.details[values].playersCards)
      if (userCards[0] !== 'CB') {
        cards = userCards
        seatId = res.details[values].tableIndex
      }
    }
  }

  return { seatIndices: indices, numberOfCards: getNumberOfCards(1), userCards: cards, currentUserSeatId: seatId }
}

const flopValueHandler = () => {
  return { flopValue: 'preFlop' }
}

const totalPotResponseHandler = response => {
  return { totalPotAmount: response.totalPotAmount }
}

export default {
  triggerAction: 'StartGameResponse',
  responseHandlers: [
    {
      processMethod: startGameResponseHandler,
      mobxEventName: 'gameInitData',
    },
    {
      processMethod: getSeatIndices,
      mobxEventName: 'dealCards',
    },
    {
      processMethod: flopValueHandler,
      mobxEventName: 'flopValue',
    },
    {
      processMethod: totalPotResponseHandler,
      mobxEventName: 'totalPotInfo',
    },
  ],
}
