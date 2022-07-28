import { LobbyConnector } from '../../connector'

async function updateResponsibleGamingData(this: LobbyConnector) {

  const response: any = await this.emitAsync(
    'UserSessionUpdate', {
      responsibleGaming: 1
    }
  )

  return response.classObj
}

export default {
  requestMethod: updateResponsibleGamingData,
}
