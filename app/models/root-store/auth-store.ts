import { Instance, types } from 'mobx-state-tree'
import { withEnvironment } from './../extensions/with-environment'
import { withRootStore } from './../extensions/with-root-store'
import { authViews } from './auth-store.views'
import { authActions, rootStoreTableSettingsActions, rootStoreUserDataActions } from './auth-store.actions'

const PlayersCountModel = types.model('PlayersCount').props({
  'cash-games': 0,
  'tournaments': 0,
  'open-face': 0,
  'freerolls': 0,
  'sit-and-go': 0,
})

export const AuthStoreModel = types
  .model('Auth')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    isSessionVerified: false,
    authToken: '',
    sessionId: '',
    isLoggedIn: false,
    autoLogout: false,
    userId: -1,
    loginError: '',
    isAppLoaded: true,
    userNickname: '',
    userBalance: types.optional(types.maybeNull(types.number), 0),
    avatarId: 0,
    userLevel: 'Bronze',
    playersCount: types.optional(PlayersCountModel, {}),
  })
  .views(authViews)
  .actions(authActions)
  .actions(rootStoreUserDataActions)
  .actions(rootStoreTableSettingsActions)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
