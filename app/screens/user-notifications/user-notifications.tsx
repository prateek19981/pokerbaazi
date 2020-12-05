import * as React from 'react'
// import { LobbyMore, LoginCredentialsProps } from '@screens'
import { Text, View } from 'react-native'
import { CardView, ScreenHeader } from '@components'
// import { styles } from '../guest-login-username/guest-login-username.styles'
import { Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './user-notifications.styles'
import { colors } from '@theme'

export interface UserNotificationsProps {}

export const UserNotifications: React.FunctionComponent<UserNotificationsProps> = () => {
  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []}>
      <View>
        <ScreenHeader title={'Notifications'} showBackButton={true} />
        <View style={styles.Container}>
          <CardView>
            <View style={styles.TopContainer}>
              <View style={styles.NotificationHeader}>
                <Text style={styles.NotificationHeaderText}>Transactional</Text>
                <View style={styles.DateTimeHeader}>
                  <Text style={styles.DateText}>
                    13th May, 2020{' '}
                  </Text>
                  <Text style={styles.TimeHeaderText}>14:58:08</Text>
                </View>
              </View>
            </View>
            <View style={styles.NotificationBody}>
              <View style={styles.NotificationBodyContainer}>
                <Text style={styles.NotificationHeaderText}>Withdrawal Approved</Text>
                <Text style={styles.NotificationDetailText}>
                  Your withdrawal amount of ₹5000 with reference no. 13113696905052020052400 has been approved.
                </Text>
              </View>
            </View>
          </CardView>
        </View>
      </View>
    </SafeAreaView>
  )
}
