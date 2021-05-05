
import React, { FunctionComponent, useContext, useEffect, useState } from 'react'
import { DialogStatus, SnackbarDuration, SnackbarStatus } from './constants'
import { SnackbarStatusEnum } from '../../models/constants'
import { translate } from '../../i18n'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Snackbar } from './component/snackbar/snackbar'
import { Dialog } from './component/dialog/dialog'
import { onSnapshot } from 'mobx-state-tree'
import { Sentry } from '@services'

interface SnackbarInfo {
  code: string,
  message: string,
}

interface DialogInfo {
  header: string,
  message: string,
}

const getTranslation = (key = '') => {
  return translate(key) || key
}

export function useSnackbars(key: string, store: any, autoHide?: boolean) {
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const [snackbarInfo, setSnackbarInfo] = useState<SnackbarInfo>(null)

  const snackbarCB = onSnapshot(store, snapshot => {
    try {
      if (store.snackbars.has(key) && store.snackbars.get(key).error) {
        const { error, status, updateDynamicValues } = store.snackbars.get(key)
        const errorMessage = translate(error) || error
        const updatedMessage = updateDynamicValues(errorMessage)
        store.removeRequest(key)
        setSnackbarInfo({ code: error, message: updatedMessage })
        addSnackbar(updatedMessage, status, autoHide, SnackbarDuration.MEDIUM)
      }
    } catch (e) {
      Sentry.log(`Error in snackbar handling: ${e}`)
      console.error('Error in snackbar handling: ', e)
    }
  })

  useEffect(() => snackbarCB, [store.snackbars])

  return snackbarInfo
}

export function useDialogs(key: string, store: any) {
  const rootStore = useStores()
  const { addDialog } = rootStore.ToasterStore

  const [dialogInfo, setDialogInfo] = useState<DialogInfo>(null)

  const dialogCB = onSnapshot(store, snapshot => {
    try {
      if (store.dialogs && store.dialogs.has(key) && store.dialogs.get(key).message) {
        const { header, message, status, note, buttons, updateDynamicValues } = store.dialogs.get(key)
        const headerText = updateDynamicValues(getTranslation(header), 'header')
        const messageText = updateDynamicValues(getTranslation(message), 'message')
        const noteText = updateDynamicValues(getTranslation(note), 'note')
        store.hideDialog(key)
        setDialogInfo({ header, message })
        addDialog(headerText, messageText, status, noteText, buttons)
      }
    } catch (e) {
      Sentry.log(`Error in modal handling: ${e}`)
      console.error('Error in modal handling: ', e)
    }
  })

  useEffect(() => dialogCB, [store.dialogs])

  return dialogInfo
}

export const useToaster = (key: string, store: any, autoHide = true) => {
  const snackbar = useSnackbars(key, store, autoHide)
  const dialog = useDialogs(key, store)
  return { snackbar, dialog }
}

export const Toaster: FunctionComponent = observer((props) => {
  const rootStore = useStores()
  const { snackbars, dialogs, removeDialog, removeSnackbar } = rootStore.ToasterStore
  return (
    <>
      {snackbars.map(t => (
        <Snackbar key={t.id} remove={() => removeSnackbar(t.id)} {...t}/>
      ))}
      {dialogs.map(d => (
        <Dialog key={d.id} remove={() => removeDialog(d.id)} {...d}/>
      ))}
    </>
  )
})
