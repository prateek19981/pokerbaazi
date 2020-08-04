import * as SFS2X from 'sfs2x-api'

export default async function makeConnectionRequest() {
  try {
    this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION, this.getConnection, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost, this)
    this.sfs.connect()
  } catch (err) {
    console.log('error', err)
  }
}
