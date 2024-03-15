import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchable, IconHeader } from '@components'
import { Device } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { styles } from './home-notification-bell.styles'
import { NotificationBell } from '../notification-bell'

export const HomeNotificationBell = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  if (!Device.isFull) {
    return null
  }

  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { appInboxConfig } = store.AppStaticConfigStore

  const navigateToNotifications = useRef(() => {
    navigation.navigate('UserNotifications')
  }).current

  return appInboxConfig?.enabled ? (
    <NotificationBell />
  ) : (
    <CustomTouchable animated={false} testID={'header-notification'} onPress={navigateToNotifications}>
      <IconHeader icon="header-notification" color={colors.palette.white} size={24} style={styles.TableRoundButton} />
      {isNewNotificationsAvailable && <View style={styles.NotificationDot} />}
    </CustomTouchable>
  )
})
