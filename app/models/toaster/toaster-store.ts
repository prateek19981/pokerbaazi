import { types } from 'mobx-state-tree'

function generateID() {
  let first: any = (Math.random() * 46656) | 0
  let second: any = (Math.random() * 46656) | 0
  first = ('000' + first.toString()).slice(-3)
  second = ('000' + second.toString()).slice(-3)
  return first + second
}

const ToasterStore = types
  .model('ToasterStore').volatile(self => ({
    snackbars: [],
    dialogs: []
  }))
  .actions((self) => ({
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

    removeSnackbar: id => {
      self.snackbars = self.snackbars.filter(s => s.id !== id)
    },

    addDialog: (header: string, message: string, status: string, note: string, buttons) => {
      const alreadyExistIndex = self.dialogs.findIndex((d) => (d.message === message && d.header === header))
      if (alreadyExistIndex === -1) {
        const id = generateID()
        self.dialogs = [...self.dialogs, { id, message, status, header, note, buttons }]
        return id
      } else {
        return ''
      }
    },

    removeDialog: id => {
      self.dialogs = self.dialogs.filter(d => d.id !== id)
    }
  }))

export default ToasterStore
