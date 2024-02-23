import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function getUserExtraTimer(this: RoomHandler, params:any) {
  if (params?.extraHandTime >= 0) {
    return {
      availableExtraTime: params?.extraHandTime,
      preflopExtraTime: params?.extraTimePreflop
    }
  }
  return null
}

async function processPlayerInfo(this: RoomHandler, params) {
  try {
    const extraTime: any = { }

    const extraTimeInfo = getUserExtraTimer.call(this, params)

    extraTime.availableExtraTime = extraTimeInfo.availableExtraTime
    extraTime.preflopExtraTime = extraTimeInfo.preflopExtraTime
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
      triggerAction: TABLE_EVENT.PLAYER_INFO,
      processMethod: processPlayerInfo,
    },
  ],
}
