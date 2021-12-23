import React, { FunctionComponent } from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Dialog } from './component/dialog/dialog'
import { Snackbar } from './component/snackbar/snackbar'
import { DialogWithView } from './component/dialog-with-view/dialog-with-view'

export const Toaster: FunctionComponent = observer(() => {
  const rootStore = useStores()
  const { snackbars, dialogs, removeDialog, removeSnackbar, dialogsWithView, removeDialogWithView } = rootStore.ToasterStore
  return (
    <>
      {snackbars.map(t => (
        <Snackbar key={t.id} remove={() => removeSnackbar(t.id)} {...t}/>
      ))}
      {dialogs.map(d => (
        <Dialog key={d.id} remove={() => removeDialog(d.id)} {...d}/>
      ))}
      {dialogsWithView.map(d => (
        <DialogWithView key={d.id} remove={() => removeDialogWithView(d.id)} {...d}/>
      ))}
    </>
  )
})
