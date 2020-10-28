import { types } from 'mobx-state-tree'

export const NavigationStoreModel = types
  .model('NavigationStore')
  .props({ navigationRoute: types.frozen({ state: undefined }) })
  .actions(self => ({
    onNavStateChange(navState) {
      self.navigationRoute = { state: navState }
    },
    initialNavState() {
      return self.navigationRoute.state
    },
  }))
