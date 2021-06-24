import { types } from 'mobx-state-tree'
import { SnackbarStatusType } from '../constants'
import { translate } from '@translate'
import { SnackbarDuration } from '../../components/toaster/constants'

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
    const regex = new RegExp(values.join("|"), "g")
    return text.replace(regex, (matched) => (dynamicValues && dynamicValues[matched]))
  } else {
    return text
  }
}

const getTranslation = (key = '') => {
  return translate(key) || key
}

interface SnackbarData {
  id: string,
  status: string,
  error: string,
  autoHide?: boolean
}

interface DialogData {
  id: string,
  status: string,
  header: string,
  message: string,
  note?: string,
  buttons?: any,
  style?: any
}

const ToasterStore = types
  .model('ToasterStore').volatile(self => ({
    snackbars: [],
    dialogs: []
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

    const addDialog = (header: string, message: string, status: string, note: string, buttons, style) => {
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

    const showSnackbar = (data: SnackbarData, dynamicValues = {}) => {
      const { status, error, autoHide = true } = data
      if (error) {
        const errorMessage = translate(error) || error
        const updatedMessage = updateDynamicValues(errorMessage, dynamicValues)
        addSnackbar(updatedMessage, status, autoHide, SnackbarDuration.MEDIUM)
      }
    }

    const showDialog = (data: DialogData, dynamicValues = {}) => {
      const { header, message, status, note, buttons, style = {} } = data
      if (message) {
        const headerText = updateDynamicValues(getTranslation(header), dynamicValues['header'])
        const messageText = updateDynamicValues(getTranslation(message), dynamicValues['message'])
        const noteText = updateDynamicValues(getTranslation(note), dynamicValues['note'])
        addDialog(headerText, messageText, status, noteText, buttons, style)
      }
    }

    return {
      addSnackbar,
      showSnackbar,
      removeSnackbar,
      addDialog,
      removeDialog,
      showDialog
    }
  })

export default ToasterStore
