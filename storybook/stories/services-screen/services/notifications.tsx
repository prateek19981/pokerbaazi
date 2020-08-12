import React, { useEffect } from "react"
import { TouchableOpacity, Text } from "react-native"
import { Notification } from '../../../../app/services/notification'
import { Box } from '../components/box'
const debag = (...args) =>  __DEV__ && console.log(...args)

export interface NotificationsServiceProps {
}

const notify = new Notification(notification => debag(notification));

export const NotificationsService: React.FunctionComponent<NotificationsServiceProps> = () => {

    useEffect(() => {
        async function checkPushNotificationsPermissions() {
            notify.checkPermissions()
        }
        checkPushNotificationsPermissions()
    })

  const display = () => {
    notify.display({ title: 'Hot Title', message: 'Hot Message' })
  }


  return (
    <Box
      title={'Local Notifications'}
      headerRight={(
        <TouchableOpacity
          onPress={display}
          delayPressIn={0}
          activeOpacity={0.3}
          accessibilityRole="button"
        >
          <Text style={{ textAlign: 'right' }}>Send Push</Text>
        </TouchableOpacity>
      )}
    />
  )
}
