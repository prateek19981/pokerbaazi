import { types } from 'mobx-state-tree'
import { translate } from '@translate'
import { SnackbarDuration, ToasterPriority } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

import { Device, Logger } from '@utils'
import { BottomSheetDialogProps } from '../../components/toaster/component/bottom-sheet/bottom-sheet'
import { SnackbarProps } from '../../components/toaster/component/snackbar/snackbar'
import { ImageStyle, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { TourneyNotificationType, RedirectionData } from '../../components/toaster/component'

const generateID = (customKey = 'toaster-key') => {
  let first: any = (Math.random() * 46656) | 0
  let second: any = (Math.random() * 46656) | 0
  first = ('000' + first.toString()).slice(-3)
  second = ('000' + second.toString()).slice(-3)
  return `${customKey}-${first + second}`
}

const updateDynamicValues = (text, dynamicValues) => {
  const values = Object.keys(dynamicValues || {})
  if (values.length > 0) {
    const regex = new RegExp(values.join('|'), 'g')
    return text.replace(regex, (matched) => (dynamicValues && dynamicValues[matched]))
  } else {
    return text
  }
}

const getTranslation = (key = '') => translate(key) || key

export interface SnackbarData extends Omit<SnackbarProps, 'remove' | 'autoHide' | 'duration' | 'message'> {
  error: string
  dynamicValues?: any
}

interface DialogMessageItem {
  label: string
  description: string
  labelStyle?: any
  descriptionStyle?: any
}

interface DialogData {
  id?: string
  status: string
  header?: string
  message?: string
  messageList?: DialogMessageItem[]
  note?: string
  buttons?: any
  style?: any
  dynamicValues?: any
  backdropPressDisabled?: boolean
  disableDark?: boolean
}

export interface DialogOptions {
  translate?: boolean
  priority?: string
}

interface DialogWithViewData {
  status: string
  header?: string
  note?: string
  buttons?: any
  style?: any
  dynamicValues?: any
  renderCustomView?: any
}

interface DialogWithViewOptions {
  translate?: boolean
  priority?: string
}

interface NotificationData {
  title?: string
  body?: string
  data: any
  messageId: string
  sentTime?: number
  duration?: number
  navigation?: any
  description?: string
  imageUrl?: string
  imageStyle?: StyleProp<ImageStyle>
  redirectionData?: RedirectionData
  containerStyle?: StyleProp<ViewStyle>
  actionButtonStyle?: StyleProp<ViewStyle>
  titleStyle?: StyleProp<TextStyle>
  actionButton?: string | boolean
}

interface BottomSheetOptions {
  translate?: boolean
  priority?: ToasterPriority
}

const toasterActions = (self) => ({
  removeSnackbar: (id) => {
    self.snackbars = self.snackbars.filter((s) => s.id !== id)
  },

  addDialog: (
    header: string,
    message: string | DialogMessageItem[],
    status: string,
    note: string,
    buttons,
    style,
    backdropPressDisabled,
    disableDark
  ) => {
    const alreadyExistIndex = self.dialogs.findIndex((d) => d.message === message && d.header === header)
    if (alreadyExistIndex === -1) {
      const id = generateID()
      self.dialogs = [...self.dialogs, { id, message, status, header, note, buttons, style, backdropPressDisabled, disableDark }]
      return id
    } else {
      return ''
    }
  },

  removeDialog: (id) => {
    self.dialogs = self.dialogs.filter((d) => d.id !== id)
  },

  addDialogWithView: (header: string, status: string, note: string, buttons, style, renderCustomView) => {
    const alreadyExistIndex = self.dialogsWithView.findIndex((d) => d.header === header)
    if (alreadyExistIndex === -1) {
      const id = generateID()
      self.dialogsWithView = [
        ...self.dialogsWithView,
        {
          id,
          status,
          header,
          note,
          buttons,
          style,
          renderCustomView
        }
      ]
      return id
    } else {
      return ''
    }
  },

  removeDialogWithView: (id) => {
    self.dialogsWithView = self.dialogsWithView.filter((d) => d.id !== id)
  },

  removeBottomSheetDialog: (id: string) => {
    self.bottomSheetDialogs = self.bottomSheetDialogs.filter((bottomSheetDialog: { id: string }) => bottomSheetDialog.id !== id)
  },

  removeAllBottomSheets: () => {
    self.bottomSheetDialogs = []
  },

  addNotification: (props: NotificationData) => {
    const alreadyExist = self.notifications.find((notification: { messageId: string; sentTime: number }) => notification.messageId === props.messageId && notification.sentTime === props.sentTime)
    if (!alreadyExist) {
      self.notifications = [...self.notifications, { ...props }]
      return props.messageId
    }
    return ''
  },

  removeNotification: (id: string) => {
    self.notifications = self.notifications.filter((notification: { messageId: string }) => notification.messageId !== id)
  },

  showNotification: (notificationData: NotificationData) => {
    self.addNotification(notificationData)
  },

  showMyTicketsNudge: () => {
    self.myTicketsNudge = true
  },

  removeMyTicketsNudge: () => {
    self.myTicketsNudge = false
  },

  showDialogWithView: (data: DialogWithViewData, option: DialogWithViewOptions = {}) => {
    let { header, note } = data || {}
    const { status, buttons, style = {}, dynamicValues = {}, renderCustomView = null } = data || {}
    const { translate = true, priority = '' } = option || {}
    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
      return null
    }
    if (translate) {
      header = getTranslation(header)
      note = getTranslation(note)
    }
    const headerText = updateDynamicValues(header, dynamicValues.header)
    const noteText = updateDynamicValues(note, dynamicValues.note)
    self.addDialogWithView(headerText, status, noteText, buttons, style, renderCustomView)
  },

  showSnackbar: (data: SnackbarData, option: SnackbarOptions = {}) => {
    let { error } = data
    const { dynamicValues = {} } = data
    const { autoHide = true, duration = SnackbarDuration.MEDIUM, translate = true, priority = '' } = option || {}
    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && (stack?.[0] === 'GuestStack' || self.rootStore.isTableFocused) && priority !== ToasterPriority.HIGH) {
      return null
    }
    if (error) {
      if (translate) {
        error = getTranslation(error)
      }
      const updatedMessage = updateDynamicValues(error, dynamicValues)
      const id = data.id || generateID()
      const alreadyExistIndex = self.snackbars.findIndex(s => (s.message === error || s.id === id))

      if (alreadyExistIndex === -1) {
        self.snackbars = [...self.snackbars, { ...data, message: updatedMessage, autoHide, duration, id } as SnackbarProps]
        return id
      }
    }
    return ''
  },

  showDialog: (data: DialogData, option: DialogOptions = {}) => {
    let { header, message, note } = data || {}
    const { status, buttons, style = {}, dynamicValues = {}, messageList, backdropPressDisabled, disableDark } = data || {}
    const { translate = true, priority = '' } = option || {}
    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
      return null
    }
    if (message) {
      if (translate) {
        header = getTranslation(header)
        message = getTranslation(message)
        note = getTranslation(note)
      }
      const headerText = updateDynamicValues(header, dynamicValues.header)
      const messageText = updateDynamicValues(message, dynamicValues.message)
      const noteText = updateDynamicValues(note, dynamicValues.note)
      self.addDialog(headerText, messageText, status, noteText, buttons, style, backdropPressDisabled, disableDark)
    } else if (messageList) {
      self.addDialog(header, messageList, status, note, buttons, style, backdropPressDisabled, disableDark)
    }
  },

  showBottomSheetDialog: (data: BottomSheetDialogProps, options: BottomSheetOptions = {}) => {
    const { header, message, dynamicValues = {} } = data || {}
    const { translate = true, priority = ToasterPriority.MEDIUM } = options || {}

    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
      return null
    }

    if (translate) {
      data.header = updateDynamicValues(getTranslation(header), dynamicValues.header)
      data.message = updateDynamicValues(getTranslation(message), dynamicValues.message)
    }

    const indexOfBottomSheet = self.bottomSheetDialogs.findIndex(bottomSheetDialog => bottomSheetDialog.header === data?.header)
    if (indexOfBottomSheet === -1) {
      if (!data.id || data.id === '') {
        data.id = generateID('bottom-sheet-dialog-key')
      }
      self.bottomSheetDialogs = [...self.bottomSheetDialogs, data || {} as BottomSheetDialogProps]
      return data.id
    } else {
      return ''
    }
  },

  showTourneyNotification: (data: TourneyNotificationType) => {
    const { messageId, notification_trigger_time, isNPCNotification } = data
    const currentRoute = self.rootStore?.NavigationState.currentRouteName || ''
    const activeTable = self.rootStore?.PokerTables?.activeTable?.c?.gameState
    const { blackListingScreens, enable } = self.rootStore?.AppStaticConfigStore?.tourneyNotificationConfig || {}

    Logger.log('showTourneyNotification', { data, currentRoute, activeTable, blackListingScreens })

    if (self.tourneyNotification.messageId === messageId &&
      self.tourneyNotification.notification_trigger_time === notification_trigger_time) return ''

    if (blackListingScreens.includes(currentRoute) || (currentRoute === 'PokerTableMain' && activeTable?.isPrivateTable)) return ''

    if (isNPCNotification && currentRoute === 'PokerTableMain' && activeTable?.isTourney) {
      self.tourneyNotification = { ...data, isVisible: true }
      return messageId
    }

    if (enable) {
      self.tourneyNotification = { ...data, isVisible: true }
    }
    return messageId
  },

  hideTourneyNotification: () => {
    self.tourneyNotification = {}
  }
})

export const ToasterModel = types.model('ToasterStore')
  .extend(withRootStore)
  .actions(toasterActions)
  .volatile(() => ({
    snackbars: [],
    dialogs: [],
    dialogsWithView: [],
    notifications: [],
    myTicketsNudge: false,
    bottomSheetDialogs: [],
    tourneyNotification: {} as TourneyNotificationType
  }))
