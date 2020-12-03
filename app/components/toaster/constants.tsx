import { colors } from '@theme'

/**
 * Toast auto hide duration in milliseconds
 * */
export const SnackbarDuration = 2000

/**
 * Diffferent toaster variants
 * */
export enum SnackbarStatus {
  PENDING = 'pending',
  DONE = 'done',
  REQUESTED = 'requested',
  ERROR = 'error',
  SUCCESS = 'success'
}

/**
 * Diffferent dialog variants
 * */
export enum DialogStatus {
  NONE = 'none',
  REQUESTED = 'requested',
  UPDATED = 'updated',
  SUCCESS = 'success',
  FAILURE = 'failure',
}

/**
 * Toast color for different status
 * Success - Green, Error - Red, Info - Blue, Warn - Orange
 * */
export const SnackbarStatusColor = {
  [SnackbarStatus.SUCCESS]: colors.palette.goldFB,
  [SnackbarStatus.ERROR]: colors.palette.redFF3,
  [SnackbarStatus.REQUESTED]: colors.palette.goldFB,
}
