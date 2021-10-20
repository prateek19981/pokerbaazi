import * as SFS2X from 'sfs2x-api'
import { THEME_ENGINE } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

export default async function setTableSettings(this:SfsConnector, themeEngineObject) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      themeEngineObject,
    })
    data.putUtfString('data', params)
    this.sfs[this.sfs["currentServerAddress"]].send(new SFS2X.ExtensionRequest(THEME_ENGINE, data))
  } catch (err) {
    console.error(err)
  }
}
