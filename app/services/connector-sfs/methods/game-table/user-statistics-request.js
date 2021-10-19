import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from '../sfs-connector-methods'

export default async function userStatisticsRequest(room) {
  try {
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(USER_STATISTICS_REQUEST, null, room))
  } catch (err) {
    console.error(err)
  }
}
