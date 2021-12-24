import { types } from 'mobx-state-tree'
import { translate } from '@translate'
import { SnackbarDuration, ToasterPriority } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'

import { Device } from '@utils'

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

interface SnackbarData {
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
  id: string,
  status: string,
  header: string,
  message?: string,
  messageList?: DialogMessageItem[],
  note?: string,
  buttons?: any,
  style?: any,
  dynamicValues?: any
}

interface DialogOptions {
  translate?: boolean,
  priority?: string
}

interface DialogWithViewMessageItem {
  label: string,
  description: string,
  labelStyle?: any,
  descriptionStyle?: any
}

interface DialogWithViewData {
  id: string,
  status: string,
  header: string,
  note?: string,
  buttons?: any,
  style?: any,
  dynamicValues?: any,
  renderableView?: any
}

interface DialogWithViewOptions {
  translate?: boolean,
  priority?: string
}

export interface SnackbarOptions {
  translate?: boolean,
  autoHide?: boolean,
  duration?: number,
  priority?: string
}

const ToasterStore = types
  .model('ToasterStore')
  .extend(withRootStore)
  .volatile(() => ({
    snackbars: [],
    dialogs: [],
    dialogsWithView: [],
  }))
  .actions((self) => {
    const addSnackbar = (message: string, status: string, autoHide: boolean, duration: number) => {
      const alreadyExistIndex = self.snackbars.findIndex((s) => s.message === message)
      if (alreadyExistIndex === -1) {
        const id = generateID()
        self.snackbars = [...self.snackbars, { id, message, status, autoHide, duration }]
        return id
      } else {
        return ''
      }
    }

    const removeSnackbar = id => {
      self.snackbars = self.snackbars.filter(s => s.id !== id)
    }

    const addDialog = (header: string, message: string | DialogMessageItem[], status: string, note: string, buttons, style) => {
      const alreadyExistIndex = self.dialogs.findIndex((d) => (d.message === message && d.header === header))
      if (alreadyExistIndex === -1) {
        const id = generateID()
        self.dialogs = [...self.dialogs, { id, message, status, header, note, buttons, style }]
        return id
      } else {
        return ''
      }
    }

    const removeDialog = id => {
      self.dialogs = self.dialogs.filter(d => d.id !== id)
    }

    const addDialogWithView = (header: string, status: string, note: string, buttons, style, renderableView) => {
      const alreadyExistIndex = self.dialogsWithView.findIndex((d) => (d.header === header))
      if (alreadyExistIndex === -1) {
        const id = generateID()
        self.dialogsWithView = [...self.dialogsWithView, {
          id,
          status,
          header,
          note,
          buttons,
          style,
          renderableView,
        }]
        return id
      } else {
        return ''
      }
    }

    const removeDialogWithView = id => {
      self.dialogsWithView = self.dialogsWithView.filter(d => d.id !== id)
    }

    const showDialogWithView = (data: DialogWithViewData, option: DialogWithViewOptions = {}) => {
      let {
        header,
        status,
        note,
        buttons,
        style = {},
        dynamicValues = {},
        renderableView = null,
      } = data || {}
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
      addDialogWithView(headerText, status, noteText, buttons, style, renderableView)
    }

    const showSnackbar = (data: SnackbarData, option: SnackbarOptions = {}) => {
      let { status, error, dynamicValues = {} } = data
      const { autoHide = true, duration = SnackbarDuration.MEDIUM, translate = true, priority = '' } = option || {}
      const stack = self.rootStore.NavigationState?.state?.routeNames
      if (!Device.isDebug && stack?.[0] === 'GuestStack' && priority !== ToasterPriority.HIGH) {
        return null
      }
      if (error) {
        if (translate) {
          error = getTranslation(error)
        }
        const updatedMessage = updateDynamicValues(error, dynamicValues)
        addSnackbar(updatedMessage, status, autoHide, duration)
      }
    }

    const showDialog = (data: DialogData, option: DialogOptions = {}) => {
      let { header, message, status, note, buttons, style = {}, dynamicValues = {}, messageList } = data || {}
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
        addDialog(headerText, messageText, status, noteText, buttons, style)
      } else if (messageList) {
        addDialog(header, messageList, status, note, buttons, style)
      }
    }

    return {
      showSnackbar,
      removeSnackbar,
      removeDialog,
      showDialog,
      showDialogWithView,
      removeDialogWithView,
    }
  })

export default ToasterStore
