import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processUserStatistics(this: RoomHandler, params) {
  const source = params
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

async function userStatisticsRequest(this: RoomHandler) {
  try {
    const response: any = await this.emitAsync(
      USER_STATISTICS_REQUEST, null, [{
        triggerAction: USER_STATISTICS_REQUEST,
        processMethod: processUserStatistics,
      }],
      10000,
    )
    return response[USER_STATISTICS_REQUEST]
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: userStatisticsRequest,
  responseHandlers: [{
    triggerAction: USER_STATISTICS_REQUEST,
    processMethod: processUserStatistics,
  }],
}
