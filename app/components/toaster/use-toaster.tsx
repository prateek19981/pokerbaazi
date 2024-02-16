import React from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Dialog } from './component/dialog/dialog'
import { Snackbar } from './component/snackbar/snackbar'
import { DialogWithView } from './component/dialog-with-view/dialog-with-view'
import { Notification } from './component/notification/notification'
import { BottomSheetDialog } from './component/bottom-sheet/bottom-sheet'

export const Toaster = observer(({ navigationRef } : any) => {
  const store = useStores()
  const { snackbars, dialogs, dialogsWithView, notifications, bottomSheetDialogs } = store.ToasterStore
  return (
    <>
      {snackbars.map(t => (
        <Snackbar key={t.id} remove={() => store.ToasterStore.removeSnackbar(t.id)} {...t}/>
      ))}
      {dialogs.map(d => (
        <Dialog key={d.id} remove={() => store.ToasterStore.removeDialog(d.id)} {...d}/>
      ))}
      {dialogsWithView.map(d => (
        <DialogWithView key={d.id} remove={() => store.ToasterStore.removeDialogWithView(d.id)} {...d}/>
      ))}
      {notifications.map(notification => (
        <Notification key={notification.messageId} navigationRef={navigationRef} notificationData={notification}/>
      ))}
      {bottomSheetDialogs.map(dialog => (
        <BottomSheetDialog
          key={dialog.id}
          navigationRef={navigationRef}
          onClose={() => store.ToasterStore.removeBottomSheetDialog(dialog.id)}
          {...dialog}
        />
      ))}
    </>
  )
})
