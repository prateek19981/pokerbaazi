import * as util from './utils'
import { TableConnector } from '@services'

function getFlipCardsDetails(this: TableConnector, response) {
  if (!response || !response.flipPlayerCards) return { cards: [] }

  const cards = Object.values(response.flipPlayerCards).map((user: any) => {
    return {
      userCards: util.splitCardsUtil.call(this, user.playersCards),
      userSeatId: this.parseInt(user.tableIndex),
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
