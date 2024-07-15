import { Device } from '@utils'
import { Reactotron } from './reactotron'

export const setupDebuggingEnvironment = () => {
  if (Device.isDebug) {
    Reactotron.setup()
    require('react-devtools-core').connectToDevTools?.({ host: 'localhost', port: 8097 })
  }
}
