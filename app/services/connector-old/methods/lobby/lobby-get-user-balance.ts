import { LobbyConnector } from '../../connector'

async function getUserBalance(this: LobbyConnector, gameType) {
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
    console.error('Error at getUserBalance: ', err)
    return err
  }
}

export default {
  requestMethod: getUserBalance,
}
