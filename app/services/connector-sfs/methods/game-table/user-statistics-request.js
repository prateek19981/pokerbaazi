import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from '../sfs-connector-methods'

async function userStatisticsRequest(room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USER_STATISTICS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}

async function processUserStatistics(params) {

}

export default {
  triggerMethod: userStatisticsRequest,
  processMethod: processUserStatistics
}
