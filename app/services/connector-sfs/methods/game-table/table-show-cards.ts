import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { getFormattedCard } from './utils'

function processShowCard(this: RoomHandler, params) {
  if (params.seatId === -1 || !params?.showCardIndexMap || Object.keys(params?.showCardIndexMap)?.length === 0) {
    return
  }
  const cards = []
  for (const index in params.showCardIndexMap) {
    cards.push({ index, card: getFormattedCard.call(this, params.showCardIndexMap[index]) })
  }

  const showCardInfo = { seatId: params.seatId - 1, cards }

  this.fireAnimationEvent('table-deal-cards-show-cards', showCardInfo)
}

function showCardsRequest(this: RoomHandler, showCardsList) {
  const params = { showCardsList }
  this.sendExtensionRequest(TABLE_EVENT.SHOW_CARDS_REQUEST, params, this.room)
}

export default {
  requestMethod: showCardsRequest,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.SHOW_CARDS_REQUEST,
      processMethod: processShowCard,
    },
  ],
}
