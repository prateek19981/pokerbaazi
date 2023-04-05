import { PLAYER_INFO_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function getUserExtraTimer(this: DummyRoomHandler, params:any) {
  if (params?.extraHandTime >= 0) {
    return params?.extraHandTime
  }
  return null
}

async function processPlayerInfo(this: DummyRoomHandler, params) {
  try {
    const extraTime: any = { }

    extraTime.availableExtraTime = getUserExtraTimer.call(this, params)
    extraTime.timestamp = null

    if (extraTime.availableExtraTime >= 0) {
      this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
    } else {
      this.fireAnimationEvent('table-player-extra-timer-hide', extraTime)
    }
  } catch (err) {
    Logger.error('Error in Hole Cards', err)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: PLAYER_INFO_REQUEST,
      processMethod: processPlayerInfo,
    },
  ],
}
