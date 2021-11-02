import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function userStatisticsRequest(this: RoomHandler, room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USER_STATISTICS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserStatistics(this: RoomHandler, params) {
  const source = params.classObj
  const result = { success: true, gameStats: {} }

  result.gameStats = {
    numberOfPlayedHands: this.parseInt(source.playedHands),
    wonHands: this.parseInt(source.wonHands),
    profit: this.parseInt(source.profit),
    showDown: this.parseInt(source.showDown),
    noShowDown: this.parseInt(source.noShowDown),
    flopSeen: this.parseInt(source.flopSeen),
    flopSeenOnSB: this.parseInt(source.flopSeenOnSB),
    flopSeenOnBB: this.parseInt(source.flopSeenOnBB),
    flopSeenOther: this.parseInt(source.flopSeenOther),
    totalBuyin: this.parseInt(source.totalBuyin),
  }

  return result
}

export default {
  requestMethod: userStatisticsRequest,
  responseHandlers: [{
    triggerAction: USER_STATISTICS_REQUEST,
    processMethod: processUserStatistics,
  }],
}
