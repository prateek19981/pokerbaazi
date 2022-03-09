import * as SFS2X from 'sfs2x-api'
import { THEME_ENGINE } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function setTableSettings(this: SfsConnector, autoMuck: boolean, showHandStrength: boolean, avatarId?: number) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      themeEngineObject: {
        seatPreference: null,
        avatarImage: avatarId || 1,
        showTableSwitching: 1,
        tableType: 1,
        backCardType: 1,
        backGroundType: 1,
        frontCardType: 1,
        showBBDetails: 0,
        soundType: 1,
        showHandStrength: showHandStrength ? 1 : 0,
        autoMuck: autoMuck ? 1 : 0,
      },
    })

    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(THEME_ENGINE, data))
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: setTableSettings
}
