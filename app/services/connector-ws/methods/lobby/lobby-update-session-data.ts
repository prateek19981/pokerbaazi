import { LobbyConnector } from '../../connector'

interface UpdateData {
  responsibleGaming: 0 | 1
}

async function updateSessionData(this: LobbyConnector, updateData:UpdateData) {
  const response: any = await this.emitAsync(
    'UserSessionUpdate', updateData
  )

  return response.classObj
}

export default {
  requestMethod: updateSessionData,
}
