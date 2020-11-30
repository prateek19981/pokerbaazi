
import React, { FunctionComponent, useContext, useEffect, useState } from 'react'
import { DialogStatus, SnackbarDuration, SnackbarStatus } from './constants'
import { autorun } from 'mobx'
import { SnackbarStatusEnum } from '../../models/constants'
import { translate } from '../../i18n'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Snackbar } from './component/snackbar/snackbar'
import { Dialog } from './component/dialog/dialog'

interface SnackbarInfo {
  code: string,
  message: string,
}

interface DialogInfo {
  header: string,
  message: string,
}

export function useSnackbars(key: string, store: any, autoHide?: boolean) {
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const [snackbarInfo, setSnackbarInfo] = useState<SnackbarInfo>(null)

  const snackbarCB = autorun(() => {
    try {
      if (store.snackbars.has(key) && store.snackbars.get(key).error && store.snackbars.get(key).status === SnackbarStatusEnum.ERROR) {
        const errorCode = store.snackbars.get(key).error
        store.removeRequest(key)
        const errorMessage = translate(errorCode) || errorCode
        setSnackbarInfo({ code: errorCode, message: errorCode })
        addSnackbar(errorMessage, SnackbarStatus.Error, autoHide, SnackbarDuration)
      } else if ((store.snackbars.has(key) && store.snackbars.get(key).error && store.snackbars.get(key).status === SnackbarStatusEnum.DONE)) {
        const successCode = store.snackbars.get(key).error
        store.removeRequest(key)
        const successMessage = translate(successCode) || successCode
        setSnackbarInfo({ code: successCode, message: successCode })
        addSnackbar(successMessage, SnackbarStatus.Success, autoHide, SnackbarDuration)
      }
    } catch (e) {
      console.log('Error in snackbar handling: ', e)
    }
  })

  useEffect(() => snackbarCB, [store.snackbars])

  return snackbarInfo
}

export function useDialogs(key: string, store: any) {
  const rootStore = useStores()
  const { addDialog } = rootStore.ToasterStore

  const [dialogInfo, setDialogInfo] = useState<DialogInfo>(null)

  const dialogCB = autorun(() => {
    try {
      if (store.dialogs && store.dialogs.has(key) && store.dialogs.get(key).message) {
        const { header, message, status } = store.dialogs.get(key)
        store.hideDialog(key)
        setDialogInfo({ header, message })
        addDialog(header, message, status)
      }
    } catch (e) {
      console.log('Error in modal handling: ', e)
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
