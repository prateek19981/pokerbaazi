import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent } from 'react'
import { Dialog } from './component/dialog/dialog'
import { Snackbar } from './component/snackbar/snackbar'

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
