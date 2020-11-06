import * as util from './utils'

function getFlipCardsDetails(response) {
  if (!response || !response.flipPlayerCards) return { cards: [] }

  const cards = Object.values(response.flipPlayerCards).map((user: any) => {
    return {
      userCards: util.splitCardsUtil(user.playersCards),
      userSeatId: Number(user.tableIndex),
    }
  })
  return { cards }
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    mobxEventName: 'flipCardAction',
    processMethod: getFlipCardsDetails,
  }]
}
