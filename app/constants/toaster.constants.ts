import { colors } from '@theme'
import { AppHaptics } from '@utils'

/**
 * Toast auto hide duration in milliseconds
 * */
export const SnackbarDuration = {
  SHORT: 2000,
  MEDIUM: 4000,
  LONG: 6000
}

/**
 * Different toaster variants
 * */
export enum SnackbarStatus {
  PENDING = 'pending',
  DONE = 'done',
  REQUESTED = 'requested',
  ERROR = 'error',
  SUCCESS = 'success',
  FAILURE = 'failure',
}

export enum ToasterPriority {
  HIGH = 'high',
  LOW = 'low',
  MEDIUM = 'medium'
}

/**
 * Different dialog variants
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
  [SnackbarStatus.SUCCESS]: colors.palette.green04,
  [SnackbarStatus.DONE]: colors.palette.green04,
  [SnackbarStatus.ERROR]: colors.palette.goldFB,
  [SnackbarStatus.PENDING]: colors.palette.goldFB,
  [SnackbarStatus.REQUESTED]: colors.palette.goldFB,
  [SnackbarStatus.FAILURE]: colors.palette.redFF,
}

export const SnackbarStatusVibration = {
  [SnackbarStatus.SUCCESS]: AppHaptics.NotificationFeedbackType.Success,
  [SnackbarStatus.DONE]: AppHaptics.NotificationFeedbackType.Success,
  [SnackbarStatus.ERROR]: AppHaptics.NotificationFeedbackType.Error,
  [SnackbarStatus.PENDING]: AppHaptics.NotificationFeedbackType.Warning,
  [SnackbarStatus.REQUESTED]: AppHaptics.NotificationFeedbackType.Warning,
  [SnackbarStatus.FAILURE]: AppHaptics.NotificationFeedbackType.Error,
}
