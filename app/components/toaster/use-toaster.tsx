import React from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { BottomSheetDialog, BottomSheetDialogProps, Dialog, DialogProps, DialogWithView, DialogWithViewProps, MyTicketsNudge, Notification, NotificationDataType, Snackbar, SnackbarProps } from './component'

export const Toaster = observer(() => {
  const store = useStores()
  const { snackbars, dialogs, dialogsWithView, notifications, bottomSheetDialogs, myTicketsNudge  } = store.ToasterStore
  return (
    <>
      {snackbars.map((snackbar: SnackbarProps) => (
        <Snackbar key={snackbar.id} remove={() => store.ToasterStore.removeSnackbar(snackbar.id)} {...snackbar} />
      ))}
      {dialogs.map((dialog: DialogProps) => (
        <Dialog key={dialog.id} remove={() => store.ToasterStore.removeDialog(dialog.id)} {...dialog} />
      ))}
      {dialogsWithView.map((dialog: DialogWithViewProps) => (
        <DialogWithView key={dialog.id} remove={() => store.ToasterStore.removeDialogWithView(dialog.id)} {...dialog} />
      ))}
      {notifications.map((notification: NotificationDataType) => (
        <Notification key={notification.messageId} notificationData={notification} />
      ))}
      {
        myTicketsNudge && <MyTicketsNudge />
      }
      {bottomSheetDialogs.map((dialog: BottomSheetDialogProps) => (
        <BottomSheetDialog key={dialog.id} onClose={() => store.ToasterStore.removeBottomSheetDialog(dialog.id)} {...dialog} />
      ))}
    </>
  )
})
