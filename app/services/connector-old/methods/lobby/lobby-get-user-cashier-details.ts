import { LobbyConnector } from '../../connector'

async function getUserCashierDetails(this: LobbyConnector, gameType) {
  const request = {
    type: 'BalanceRefreshRequest',
    classObj: {
      userId: this._session.USER_ID,
      sessionId: this._session.SESSION_ID,
      gameType: gameType,
    },
  }

  try {
    await this._socket.emitAsync('request', request)
  } catch (err) {
    console.error('Error at getUserCashierDetails: ', err)
    return err
  }
}

export default {
  requestMethod: getUserCashierDetails,
}
