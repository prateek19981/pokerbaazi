import { getFormattedCards } from './utils'
import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

function getShowUserCards(this:RoomHandler, response:any) {
  const result = { gameHandId: 0, userCards: [], timestamp: 0, isShowDown: true }

  if (response.userCardListMap) {
    const userCardsInfo = response.userCardListMap
    const seatIdArr = Object.keys(userCardsInfo)
    seatIdArr.forEach((_seatId) => {
      const cards = getFormattedCards.call(this, userCardsInfo[_seatId])
      const seatId = this.parseInt(_seatId) - 1
      result.userCards.push({ cards, seatId })
    })
  }
  result.gameHandId = this.parseInt(response.gameHandId)
  result.timestamp = response.timestamp

  return result

}
async function processRevealCards(this:RoomHandler, response: any) {
  const showCards = getShowUserCards.call(this, response)
  const advanceAction: any = {}
  advanceAction.timestamp = response.timestamp

  if (showCards.userCards?.length) {
    this.fireAnimationEvent('table-deal-cards-open-cards', showCards)
    this.fireAnimationEvent('table-player-advance-action-hide', advanceAction)
  }

}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.REVEAL_CARDS_REQUEST,
    processMethod: processRevealCards
  }]
}
