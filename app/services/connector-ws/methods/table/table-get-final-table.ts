import { TableConnector } from '@services'

async function processFinalTable(this: TableConnector, response: any) {
  const source = response.classObj
  const tableDetails = { timestamp: source.timestamp, isFinalTable: false }

  if (source.themeEngineObject.backGroundType === 4 && source.themeEngineObject.tableType === 4) {
    tableDetails.isFinalTable = true
    this.fireDataEvent('table-final-table', tableDetails)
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
