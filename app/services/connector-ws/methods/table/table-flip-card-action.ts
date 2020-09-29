import * as util from '../../utils/util-functions'

function getFlipCardsDetails(response) {
  if (!response || !response.flipPlayerCards) return { cards: [] }

  const cards = Object.values(response.flipPlayerCards).map((user: any) => {
    return {
      userCards: util.splitCardsUtil(user.playersCards),
      seatId: Number(user.tableIndex),
    }
  })
  return { cards }
}

export default {
  triggerAction: 'FlipCardResponse',
  responseHandlers: [
    {
      processMethod: getFlipCardsDetails,
      mobxEventName: 'flipCardAction',
    },
  ],
}
