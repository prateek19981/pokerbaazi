import * as SFS2X from 'sfs2x-api'
import { TOPUP_LOAD_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function getUserBalance(this:RoomHandler) {
  const currentUser = this.userList.find(user => user.username === this.sfs.mySelf?._name)
  if (currentUser) {
    return currentUser.stake
  }
  return null
}

function processTopUpLoad(this: RoomHandler, response) {
  const result: any = {}
  const userBalance = getUserBalance.call(this)

  if (userBalance && response.topupLoad) {
    if (userBalance >= this.roomProperties.minBuyIn) {
      result.gameMinBuyIn = Math.floor(userBalance) + 1
    } else {
      result.gameMinBuyIn = this.parseFloat(this.roomProperties.minBuyIn)
    }

    if (this.roomProperties.maxBuyIn > response.balance) {
      result.gameMaxBuyIn = this.parseFloat(response.balance)
    } else {
      result.gameMaxBuyIn = this.parseFloat(this.roomProperties.maxBuyIn)
    }
  } else {
    result.gameMinBuyIn = this.parseFloat(this.roomProperties.minBuyIn)
    result.gameMaxBuyIn = this.parseFloat(this.roomProperties.maxBuyIn)
  }

  result.userStake = this.parseFloat(response.balance)
  result.isTopUpAllowed = this.parseBool(response.topupLoad)
  result.topUpAvailabilityMessage = result.isTopUpAllowed ? '' : this.parseString(response.message)
  // result.gameMinBuyIn = this.parseFloat(this.roomProperties.minBuyIn)
  // result.gameMaxBuyIn = this.parseFloat(this.roomProperties.maxBuyIn)
  result.override = this.parseBool(response.message === 'Your previous request will be cancelled. Do you want to continue?')
  result.errorCode = this.parseInt(response.header)
  result.timestamp = null
  result.success = true

  return result
}

async function topUpLoadRequest(this: RoomHandler, seatId, isOverride) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      isOverride: this.parseBool(isOverride),
    })
    data.putUtfString('data', params)
    const response: any = await this.emitAsync(
      TOPUP_LOAD_REQUEST, data, [{
        triggerAction: TOPUP_LOAD_REQUEST,
        processMethod: processTopUpLoad,
      }],
      10000,
    )
    return response[TOPUP_LOAD_REQUEST]
  } catch (err) {
    console.error(err)
  }
}

export default {
  requestMethod: topUpLoadRequest,
  responseHandlers: [{
    triggerAction: TOPUP_LOAD_REQUEST,
    processMethod: processTopUpLoad,
  }],
}
