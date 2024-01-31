import { types } from 'mobx-state-tree'
import { translate } from '@translate'
import { SnackbarDuration, ToasterPriority } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

import { Device } from '@utils'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

function generateID() {
  let first: any = (Math.random() * 46656) | 0
  let second: any = (Math.random() * 46656) | 0
  first = ('000' + first.toString()).slice(-3)
  second = ('000' + second.toString()).slice(-3)
  return first + second
}

function updateDynamicValues(text, dynamicValues) {
  const values = Object.keys(dynamicValues || {})
  if (values.length > 0) {
    const regex = new RegExp(values.join('|'), 'g')
    return text.replace(regex, (matched) => (dynamicValues && dynamicValues[matched]))
  } else {
    return text
  }
}

const getTranslation = (key = '') => {
  return translate(key) || key
}

export interface SnackbarData {
  id?: string,
  status: string,
  error: string,
  dynamicValues?: any
}

interface DialogMessageItem {
  label: string,
  description: string,
  labelStyle?: any,
  descriptionStyle?: any
}

interface DialogData {
  id?: string,
  status: string,
  header?: string,
  message?: string,
  messageList?: DialogMessageItem[],
  note?: string,
  buttons?: any,
  style?: any,
  dynamicValues?: any
  backdropPressDisabled?: boolean
  disableDark?: boolean
}

export interface DialogOptions {
  translate?: boolean,
  priority?: string
}

interface DialogWithViewData {
  status: string,
  header?: string,
  note?: string,
  buttons?: any,
  style?: any,
  dynamicValues?: any,
  renderCustomView?: any
}

interface DialogWithViewOptions {
  translate?: boolean,
  priority?: string
}

interface NotificationData {
  title: string,
  body: string,
  data: any,
  messageId: string,
  sentTime: number,
  duration?: number,
  navigation?: any
}

interface BottomSheetDialog {
  header: string
  message: string
  image: string
  containerStyle: ViewStyle
  indicatorStyle: ViewStyle
  contentContainerStyle: ViewStyle
  headerStyle: TextStyle
  descriptionStyle: TextStyle
  imageStyle: ImageStyle
  dynamicValues?: any,
}

interface BottomSheetOptions {
  translate?: boolean
  priority?: ToasterPriority
}

const toasterActions = (self) => ({
  addSnackbar: (message: string, status: string, autoHide: boolean, duration: number) => {
    const alreadyExistIndex = self.snackbars.findIndex((s) => s.message === message)
    if (alreadyExistIndex === -1) {
      const id = generateID()
      self.snackbars = [...self.snackbars, { id, message, status, autoHide, duration }]
      return id
    } else {
      return ''
    }
  },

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
    disableDark,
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
          renderCustomView,
        },
      ]
      return id
    } else {
      return ''
    }
  },

  removeDialogWithView: (id) => {
    self.dialogsWithView = self.dialogsWithView.filter((d) => d.id !== id)
  },

  addBottomSheetDialog: (data: BottomSheetDialog) => {
    const { header, message, image, containerStyle, indicatorStyle, contentContainerStyle, headerStyle, descriptionStyle, imageStyle } =
      data || {}

    const alreadyExistIndex = self.bottomSheetDialogs.findIndex((d) => d.header === header)
    if (alreadyExistIndex === -1) {
      const id = generateID()
      self.bottomSheetDialogs = [
        ...self.bottomSheetDialogs,
        {
          id,
          header,
          message,
          image,
          containerStyle,
          indicatorStyle,
          contentContainerStyle,
          headerStyle,
          descriptionStyle,
          imageStyle,
        },
      ]
      return id
    } else {
      return ''
    }
  },

  removeBottomSheetDialog: (id) => {
    self.bottomSheetDialogs = self.bottomSheetDialogs.filter((d) => d.id !== id)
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

  showDialogWithView: (data: DialogWithViewData, option: DialogWithViewOptions = {}) => {
    let { header, status, note, buttons, style = {}, dynamicValues = {}, renderCustomView = null } = data || {}
    const { translate = true, priority = '' } = option || {}
    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
      return null
    }
    if (translate) {
      header = getTranslation(header)
      note = getTranslation(note)
    }
    const headerText = updateDynamicValues(header, dynamicValues['header'])
    const noteText = updateDynamicValues(note, dynamicValues['note'])
    self.addDialogWithView(headerText, status, noteText, buttons, style, renderCustomView)
  },

  showSnackbar: (data: SnackbarData, option: SnackbarOptions = {}) => {
    let { status, error, dynamicValues = {} } = data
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
      self.addSnackbar(updatedMessage, status, autoHide, duration)
    }
  },

  showDialog: (data: DialogData, option: DialogOptions = {}) => {
    let { header, message, status, note, buttons, style = {}, dynamicValues = {}, messageList, backdropPressDisabled, disableDark } = data || {}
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
      const headerText = updateDynamicValues(header, dynamicValues['header'])
      const messageText = updateDynamicValues(message, dynamicValues['message'])
      const noteText = updateDynamicValues(note, dynamicValues['note'])
      self.addDialog(headerText, messageText, status, noteText, buttons, style, backdropPressDisabled, disableDark)
    } else if (messageList) {
      self.addDialog(header, messageList, status, note, buttons, style, backdropPressDisabled, disableDark)
    }
  },

  showBottomSheetDialog: (data: BottomSheetDialog, options: BottomSheetOptions = {}) => {
    const { header, message, dynamicValues = {} } = data || {}
    const { translate = true, priority = ToasterPriority.MEDIUM } = options || {}
    const stack = self.rootStore.NavigationState?.state?.routeNames
    if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
      return null
    }
    if (translate) {
      data.header = updateDynamicValues(getTranslation(header), dynamicValues['header'])
      data.message = updateDynamicValues(getTranslation(message), dynamicValues['message'])
    }

    self.addBottomSheetDialog(data)
  },
})

export const ToasterModel = types.model('ToasterStore')
  .extend(withRootStore)
  .actions(toasterActions)
  .volatile(() => ({
    snackbars: [],
    dialogs: [],
    dialogsWithView: [],
    notifications: [],
    bottomSheetDialogs: [],
  }))
