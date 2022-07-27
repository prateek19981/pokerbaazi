import { LobbyConnector } from '../../connector'

async function updateResponsibleGamingData(this: LobbyConnector) {

  console.log('updateResponsibleGamingData=========>')
  const response: any = await this.emitAsync(
    'UserSessionUpdate', {
      responsibleGaming: 1
    }
  )
  console.log('updateResponsibleGamingData=========>response', response)

  return response.classObj
}

export default {
  requestMethod: updateResponsibleGamingData,
}
