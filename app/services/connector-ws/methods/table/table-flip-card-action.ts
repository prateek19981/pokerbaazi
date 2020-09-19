import * as util from '../../utils/util-functions'

function getFlipCardsDetails(response) {
  if (!response || !response.flipPlayerCards) return {}

  return Object.values(response.flipPlayerCards).map((user: any) => {
    return {
      cards: util.splitCardsUtil(user.playersCards),
      seatId: Number(user.tableIndex),
    }
  })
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
