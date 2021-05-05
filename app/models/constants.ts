import { types } from 'mobx-state-tree'

export const CashGameVariants = {
  '1': 'Hold\'em',
  '2': 'PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
}

export enum CashGameLobbyType {
  'Holdem' = 1,
  'PLO' = 2,
  '5 PLO' = 17,
  'Texas 6+' = 18
}

export enum GameListType {
  cashGame = 'cashGame',
  practiceGame = 'practiceGame',
}

export enum LobbyType {
  cashGame = 1,
  tourney = 2,
  practiceGame = 9,
  ofc = 10,
}

export enum TourneyType {
  all = 1,
  satellite = 2,
  special1 = 3,
  special2 = 4,
}

export enum TourneyStatus {
  upcoming = 0,
  registering,
  seating,
  started,
  finished = 5,
  cancelled,
  lateRegistration = 8,
}

export enum DialogStateEnum {
  NONE = 'none',
  REQUESTED = 'requested',
  UPDATED = 'updated',
  SUCCESS = 'success',
  FAILURE = 'failure',
}

export const DialogStatusType = types.enumeration('DialogStatus', [
  DialogStateEnum.NONE,
  DialogStateEnum.REQUESTED,
  DialogStateEnum.UPDATED,
  DialogStateEnum.SUCCESS,
  DialogStateEnum.FAILURE,
])

export const DialogModel = types.model('Dialog', {
  id: types.identifier,
  status: DialogStatusType,
  header: types.maybeNull(types.string),
  message: types.maybeNull(types.string),
  note: types.maybeNull(types.string),
}).volatile(self => ({
  buttons: [],
  dynamicValues: {
    header: {},
    message: {},
    note: {}
  }
})).actions(self => ({
  addDialogButtons(buttons) {
    self.buttons = buttons
  },
  setDynamicValues: (values) => {
    self.dynamicValues = { ...self.dynamicValues, ...values }
  },
  updateDynamicValues: (text, key) => {
    const values = Object.keys(self.dynamicValues[key])
    if (values.length > 0) {
      const regex = new RegExp(values.join("|"), "g")
      return text.replace(regex, (matched) => (self.dynamicValues[key][matched]))
    } else {
      return text
    }
  }
}))

export enum SnackbarStatusEnum {
  PENDING = 'pending',
  DONE = 'done',
  REQUESTED = 'requested',
  ERROR = 'error',
  SUCCESS = 'success',
  FAILURE = 'failure',
}

export const SnackbarStatusType = types.enumeration('SnackbarStatus', [
  SnackbarStatusEnum.PENDING,
  SnackbarStatusEnum.DONE,
  SnackbarStatusEnum.ERROR,
  SnackbarStatusEnum.REQUESTED,
  SnackbarStatusEnum.SUCCESS,
  SnackbarStatusEnum.FAILURE
])

export const SnackbarModel = types.model('Snackbar', {
  id: types.identifier,
  status: SnackbarStatusType,
  error: types.string,
}).volatile(() => ({
  dynamicValues: {}
})).actions(self => ({
  setDynamicValues: (values) => {
    self.dynamicValues = values
  },
  updateDynamicValues: (error) => {
    const values = Object.keys(self.dynamicValues)
    if (values.length > 0) {
      const regex = new RegExp(values.join("|"), "g")
      return error.replace(regex, (matched) => (self.dynamicValues[matched]))
    } else {
      return error
    }
  }
}))

export type typeOfSnackbarStatus = typeof SnackbarStatusType.Type
export type typeOfDialogStatus = typeof DialogStatusType.Type
