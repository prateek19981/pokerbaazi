import * as SFS2X from 'sfs2x-api'

export default async function makeConnectionRequest() {
  try {
    const address = this.sfs['currentServerAddress']
    this.sfs[address].addEventListener(SFS2X.SFSEvent.CONNECTION, this.getConnection, this)
    this.sfs[address].addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost, this)
    this.sfs[address].connect()
  } catch (err) {
    console.error(err)
  }
}
