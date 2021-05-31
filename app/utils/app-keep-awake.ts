import * as KeepAwake from 'expo-keep-awake'

export const AppKeepAwake = {

  activateKeepAwake: () => KeepAwake.activateKeepAwake(),

  deactivateKeepAwake: () => KeepAwake.deactivateKeepAwake()
}
