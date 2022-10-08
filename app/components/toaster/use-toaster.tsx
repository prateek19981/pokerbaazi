import React, { FunctionComponent } from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Dialog } from './component/dialog/dialog'
import { Snackbar } from './component/snackbar/snackbar'
import { DialogWithView } from './component/dialog-with-view/dialog-with-view'
import { Notification } from './component/notification/notification'

export const Toaster: FunctionComponent = observer(() => {
  const store = useStores()
  const { snackbars, dialogs, dialogsWithView, notifications } = store.ToasterStore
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
      {notifications.map(notif => (
        <Notification key={notif.messageId} navigation={notif.navigation} data={notif.data} title={notif.title} body={notif.body} duration={notif.duration} remove={() => store.ToasterStore.removeNotification(notif.messageId)} />
      ))}
    </>
  )
})
