import * as util from '../../utils/util-functions'

function flipCardActionResponseHandler(response) {
  const getFlipPlayerCards = data => {
    let flipCards = []
    flipCards = flipCards.concat(util.splitCardsUtil(data.playersCards))
    return flipCards
  }

  const res = []
  if (response.flipcards) {
    for (const key in Object.keys(response.flipCards)) {
      res.push({
        [key]: getFlipPlayerCards(response.flipCards[key]),
      })
    }
  }
  return res
}

export default {
  triggerAction: 'FlipCardResponse',
  responseHandlers: [
    {
      processMethod: flipCardActionResponseHandler,
      mobxEventName: 'flipCardAction',
    },
  ],
}
