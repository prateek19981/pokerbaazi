import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { AndroidUtils } from '@utils'

const App = types.model({
  appName: types.string,
  isSystem: types.boolean,
  packageName: types.string
})

export const InstalledAppsModel = types
  .model({
    installedApps: types.array(App),
  })
  .extend(withRootStore)
  .actions((self) => ({
    getInstalledApps: flow(function* () {
      const installedAppsResponse = yield AndroidUtils.getApps()
      if (installedAppsResponse?.success && installedAppsResponse?.installedApps) {
        console.log(installedAppsResponse?.installedApps)
        self.installedApps = installedAppsResponse?.installedApps
      }
    }),
  }))
