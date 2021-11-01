import * as SFS2X from 'sfs2x-api'
import { THEME_ENGINE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

export default async function setTableSettings(this:RoomHandler, themeEngineObject) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      themeEngineObject,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(THEME_ENGINE, data))
  } catch (err) {
    console.error(err)
  }
}
