import * as util from '../../utils'
import { TableConnector } from '@services'

function processFlipCardsDetails(this: TableConnector, response) {
  const data = {
    cards: [],
    timestamp: 0
  }

  if (response && response.flipPlayerCards) {
    data.cards = Object.values(response.flipPlayerCards).map((user: any) => {
      return {
        userCards: util.splitCardsUtil.call(this, this.parseString(user.playersCards)),
        seatId: this.parseInt(user.tableIndex)
      }
    })

    data.timestamp = this.parseInt(response.timestamp)
  }

  // this.fireEvent('table-auto-flip-card-action', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'FlipCardResponse',
    processMethod: processFlipCardsDetails
  }]
}
