import { TableConnector } from '../../connector'
import * as util from '../../utils'
import { getNumberOfCards } from '../../utils'

function createPatch(this: TableConnector, data) {
  return Object.keys(data).map(key => ({
    op: 'replace',
    path: `/${key}`,
    value: data[key]
  }))
}

function processInitDetails(this: TableConnector, response) {
  const result: any = {}

  // Here we can have two animations, spinner and winner animations.

  if (response) {
    const data: any = { timestamp: 0 }

    data.gameTitle = util.getGameTitleInit.call(this)

    data.userSeats = util.getSeatInfoInit.call(this, response)
    data.openCards = util.getOpenCardsInit.call(this, response)
    data.userCards = util.getCardsInit.call(this, response)
    data.userSeated = this.parseInt(response.tableIndex) !== -1
    data.userInGame = this.parseBool(response.playing)
    data.userSeatId = this.parseInt(response.tableIndex)

    data.gameBigBlind = this.parseInt(response.bigBlind)
    data.gameSmallBlind = this.parseInt(response.smallBlind)
    data.gameNumberOfSeats = this.parseInt(response.maxPlayers)
    data.gameAnonymous = this.parseBool(response.anonymousTable)
    data.gameOptionRit = this.parseBool(response.ritCheckBox)
    data.gameAntiBankingTime = this.parseInt(response.antiBankingTime)
    data.gameNumberOfCards = util.getNumberOfCards.call(this, response.gameId)
    data.userState = data.userSeats.find(user => user.seatId === data.seatId)?.state || ''
    data.dealSeatId = util.getDealerSeatIdInit.call(this, response)
    data.userNotes = util.getUserNotesInit.call(this, response)

    // getTurnDetails contains information about spinner animation.
    const turnDetails = util.getTurnDetailsInit.call(this, response)
    data.turnSeatId = turnDetails.turnSeatId

    const postBlindDetails = util.getGameShowPostBlindInit.call(this, response)
    data.gamePostBlind = postBlindDetails.gamePostBlind
    data.showPostBlindCheckbox = postBlindDetails.showPostBlindCheckbox

    data.waitingList = util.getWaitingListInit.call(this, response)
    data.sitOutOptions = util.getSitOutDetailsInit.call(this, response)
    data.flopState = util.getFlopStateInit.call(this, data.openCards)

    // Following details are accquired from init response but not needed in poker-table-view.
    const potInfo = util.getPotInfo.call(this, response)
    const tableChips = util.getTableChips.call(this, response)
    const winnerInfo = util.getWinnerDetails.call(this, response)
    const winnerBalance = util.getWinnerBalance.call(this, response)
    const openCards = util.getOpenCards.call(this, response)
    const dealCardsDetails = util.getDealCardsInit.call(this, response)

    result.data = data
    result.patch = createPatch.call(this, data)

    // Following fields are used for animation only and these fields are not required in poker-table-view model.
    result.data.potInfo = potInfo
    result.data.tableChips = tableChips
    result.data.dealCardsDetails = dealCardsDetails
    result.data.winnerInfo = winnerInfo
    result.data.winnerBalance = winnerBalance
    result.data.openCards = openCards

    result.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('table-init', result)
}

async function init(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      messageId: -1,
      sessionId: session.SESSION_ID
    }
  )

  processInitDetails.call(this, response.classObj)
}

export default {
  requestMethod: init
}
