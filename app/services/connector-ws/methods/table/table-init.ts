import { TableConnector } from '../../connector'
import * as util from '../../utils'
import { getNumberOfCards } from '../../utils'

// FIXME: Move into utils, make geneic
// function createPatch(this: TableConnector, data) {
//   return Object.keys(data).map(key => ({
//     op: 'replace',
//     path: `/${key}`,
//     value: data[key]
//   }))
// }

function processInitDetails(this: TableConnector, response) {

  const result: any = { timestamp: Date.now() }

  // FIXME: Only pass response into utility methods instead of classObj (read classObj internally)
  // FIXME: Pass arguments to getGameTitleInit consistently, read response.classObj.gameId internally
  // FIXME: Apply result to PokerTableView via applySnapshot (or use populateFieldsFromResponse)
  // FIXME: Normalize userCards, rename getCardsInit -> getUserCardsInit
  // FIXME: Pass response to getFlopStateInit, not openCards
  // FIXME: Create a method for userState, e.g. getUserState()
  // FIXME: Avoid creating one parse method per field/value
  // FIXME: Merge dealCards -> openCards
  // FIXME: Remove getGameTitleInit, might use a gameTitle view + translate call instead
  // FIXME: The showRitCheckbox and showStraddleCheckbox are missing in initResponse
  // FIXME: Split all fields into 3 groups: auto-update game state (PokerTableView model), animations, game UI state
  // FIXME: Rename turnInfo -> spinnerInfo
  // FIXME: Move/copy all processing/utility methods to table-init.ts

  const classObj = response.classObj

  const turnInfo = util.getTurnDetailsInit.call(this, classObj)
  const postBlindDetails = util.getGameShowPostBlindInit.call(this, classObj)
  const gameTitle = util.getGameTitleInit.call(this)
  const userSeats = util.getSeatInfoInit.call(this, classObj)
  const openCards = util.getOpenCardsInit.call(this, classObj)
  const userCards = util.getCardsInit.call(this, classObj)
  const dealCards = util.getDealCardsInit.call(this, classObj)

  const potInfo = util.getPotInfo.call(this, classObj)
  const tableChips = util.getTableChips.call(this, classObj)
  const winnerInfo = util.getWinnerDetails.call(this, classObj)

  result.gameTitle = gameTitle // FIXME: Make it a view + update usages
  result.openCards = openCards
  result.userSeats = userSeats
  result.userCards = userCards
  result.potInfo = potInfo
  result.tableChips = tableChips

  result.userSeated = this.parseInt(classObj.tableIndex) >= 0
  result.userInGame = this.parseBool(classObj.playing)
  result.userSeatId = this.parseInt(classObj.tableIndex)
  result.gameBigBlind = this.parseInt(classObj.bigBlind)
  result.gameSmallBlind = this.parseInt(classObj.smallBlind)
  result.gameNumberOfSeats = this.parseInt(classObj.maxPlayers)
  result.gameAnonymous = this.parseBool(classObj.anonymousTable)
  result.gameOptionRit = this.parseBool(classObj.ritCheckBox)
  result.gameAntiBankingTime = this.parseInt(classObj.antiBankingTime)

  result.gameNumberOfCards = util.getNumberOfCards.call(this, classObj.gameId)
  result.userState = userSeats.find(user => user.seatId === result.userSeatId)?.state || ''
  result.dealSeatId = util.getDealerSeatIdInit.call(this, classObj)
  result.userNotes = util.getUserNotesInit.call(this, classObj)
  result.turnSeatId = turnInfo.turnSeatId

  result.gamePostBlind = postBlindDetails.gamePostBlind
  result.showPostBlindCheckbox = postBlindDetails.showPostBlindCheckbox
  result.waitingList = util.getWaitingListInit.call(this, classObj)
  result.sitOutOptions = util.getSitOutDetailsInit.call(this, classObj)
  result.flopState = util.getFlopStateInit.call(this, openCards)

  // Following fields are used for animation only
  // and are not required in poker-table-view model.
  result.turnInfo = turnInfo
  result.winnerInfo = winnerInfo

  this.fireEvent('table-init', result)
}

async function init(this: TableConnector) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      messageId: -1,
    }
  )

  processInitDetails.call(this, response)

}

export default {
  requestMethod: init
}
