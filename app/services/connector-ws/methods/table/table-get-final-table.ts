import { TableConnector } from '@services'

async function processFinalTable(this: TableConnector, response: any) {
  const source = response.classObj

  if (this.parseInt(source.themeEngineObject.backGroundType) === 4 && this.parseInt(source.themeEngineObject.tableType) === 4) {

    const tableDetails = {
      isFinalTable: true,
      gameHandId: this.parseInt(source.playGroupId),
      timestamp: source.timestamp
    }

    // Data event
    this.gameState.updateGameState('table-final-table', tableDetails)

    // Animation event
    this.fireAnimationEvent('table-final-table', tableDetails)
  }

}

export default {
  responseHandlers: [
    {
      triggerAction: 'ThemeEngineResponse',
      processMethod: processFinalTable,
    },
  ],
}
