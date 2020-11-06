import * as util from './utils'
import { TableConnector } from '@services'

function getFlipCardsDetails(this: TableConnector, response) {
  if (response && response.flipPlayerCards) {
    const cards = Object.values(response.flipPlayerCards).map((user: any) => {
      return {
        userCards: util.splitCardsUtil.call(this, user.playersCards),
        seatId: this.parseInt(user.tableIndex)
      }
    })

    return { cards }
  }

  return { cards: [] }
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    mobxEventName: 'flipCardAction',
    processMethod: getFlipCardsDetails,
  }]
}
