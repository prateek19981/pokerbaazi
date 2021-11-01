import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function userStatisticsRequest(this:SfsConnector, room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USER_STATISTICS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserStatistics(this:SfsConnector, params) {

}

export default {
  requestMethod: userStatisticsRequest,
  responseHandlers: [{
    triggerAction: USER_STATISTICS_REQUEST,
    processMethod: processUserStatistics
  }]
}
