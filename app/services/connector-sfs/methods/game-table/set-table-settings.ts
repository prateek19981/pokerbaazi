import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'

async function setTableSettings(this: SfsConnector, autoMuck: boolean, showHandStrength: boolean, requiredBuyInPreferences: any, userId: number, avatarId?: number) {
  const params = {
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
      ...requiredBuyInPreferences,
      userId,
    },
  }
  this.sendExtensionRequest(LOBBY_EVENT.THEME_ENGINE, params)
}

export default {
  requestMethod: setTableSettings
}
