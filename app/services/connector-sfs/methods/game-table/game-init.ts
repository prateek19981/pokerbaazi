import { SfsConnector } from '../../connector'

async function processGameInit(this:SfsConnector, params) {
  console.log(params)
}

export default {
  processMethod: processGameInit
}
