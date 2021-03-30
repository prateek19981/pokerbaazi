import { TableConnector } from '@services'

async function processFinalTable(this: TableConnector, response: any) {
  const source = response.classObj
  const tableDetails = { timestamp: source.timestamp, isFinalTable: false }

  if (source.themeEngineObject.backGroundType === 4 && source.themeEngineObject.tableType === 4) {
    tableDetails.isFinalTable = true
    this.fireAnimationEvent('table-final-table', tableDetails)
  }

  console.log(response, 'res')
}

export default {
  responseHandlers: [
    {
      triggerAction: 'ThemeEngineResponse',
      processMethod: processFinalTable,
    },
  ],
}
