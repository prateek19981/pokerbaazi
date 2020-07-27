import * as SFS2X from 'sfs2x-api'
import { USER_STATISTICS_REQUEST } from "../sfs-connector-methods"

export default async function userStatisticsRequest(room) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(USER_STATISTICS_REQUEST, null, room))
  } catch (err) {
    console.log('error', err)
  }
}
