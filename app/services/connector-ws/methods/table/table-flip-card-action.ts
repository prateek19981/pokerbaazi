import * as util from './utils'
import { TableConnector } from '@services'

function processFlipCardsDetails(this: TableConnector, response) {
  const data = { cards: [] }

  if (response && response.flipPlayerCards) {
    data.cards = Object.values(response.flipPlayerCards).map((user: any) => {
      return {
        userCards: util.splitCardsUtil.call(this, user.playersCards),
        seatId: this.parseInt(user.tableIndex)
      }
    })
  }

  this.emit('auto-flip-card-action', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    processMethod: processFlipCardsDetails
  }]
}
