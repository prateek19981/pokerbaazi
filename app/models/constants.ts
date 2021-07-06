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
  sng = 3
}

export enum TourneyType {
  all = 1,
  satellite = 2,
  special1 = 3,
  special2 = 4,
}

export enum TourneyStatus {
  upcoming = 0,
  registering = 1,
  seating = 2,
  started = 3,
  finished = 5,
  cancelled = 6,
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

export type typeOfSnackbarStatus = typeof SnackbarStatusType.Type
export type typeOfDialogStatus = typeof DialogStatusType.Type
