import { colors } from '@theme'

/**
 * Toast auto hide duration in milliseconds
 * */
export const SnackbarDuration = 2000

/**
 * Diffferent toaster variants
 * */
export enum SnackbarStatus {
  Success = "success",
  Error = "error",
  Info = "info",
  Warn = "warn",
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
  [SnackbarStatus.Success]: colors.palette.green00,
  [SnackbarStatus.Error]: colors.palette.redFF3,
  [SnackbarStatus.Info]: colors.palette.cyan2C,
  [SnackbarStatus.Warn]: colors.palette.orange,
}
