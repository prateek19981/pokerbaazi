import * as util from '../../utils/util-functions'

function tableFlipCardResponseHandler(response) {
  const getFlipPlayerCards = data => {
    let flipCards = []
    const splitCards = data.playersCards.split(',')
    flipCards = flipCards.concat(util.splitCardsUtil(splitCards))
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
      processMethod: tableFlipCardResponseHandler,
      mobxEventName: 'flipCardResponse',
    },
  ],
}
