import * as React from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './home-notifications.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { useEffect, useCallback, useState } from 'react'
import ClearNotificationIcon from './assets/clear-notification-icon.svg'
import { observer } from 'mobx-react-lite'
import { DialogStateEnum } from '../../models/constants'

export interface UserNotificationsProps {}

const ScreenID = 'UserNotifications'
export const HomeNotifications: React.FunctionComponent<UserNotificationsProps> = observer(() => {
  const rootStore = useStores()
  useToaster(ScreenID, rootStore.UserNotificationsStore)
  const { getNotifications, notifications, isLoading, showDialog, clearNotifications } = rootStore.UserNotificationsStore
  const userNotifications = notifications
  useEffect(() => {
    getNotifications(ScreenID)
  }, [])

  const renderItem = useCallback(({ item, index }) => {
    return (
      <CardView style={styles.NotificationContainer}>
        <View style={styles.TopContainer}>
          <View style={styles.NotificationHeader}>
            <Text style={styles.NotificationHeaderText}>{item.type === 0 ? 'Promotional' : 'Transactional'}</Text>
            <View style={styles.DateTimeHeader}>
              <Text style={styles.DateText}>
                {item.date.split(' ')[0] + ' '}
              </Text>
              <Text style={styles.TimeHeaderText}>{item.date.split(' ')[1]}</Text>
            </View>
          </View>
        </View>
        <View style={styles.NotificationBody}>
          <View style={styles.NotificationBodyContainer}>
            <Text style={styles.NotificationHeaderText}>{item.title}</Text>
            <Text style={styles.NotificationDetailText}>{item.description}
            </Text>
          </View>
        </View>
      </CardView>
    )
  }, [])
  const clearAllNotifications = () => {
    if (notifications.length > 0) {
      showDialog(
        ScreenID,
        DialogStateEnum.REQUESTED,
        'accountApi.clearNotificationHeader',
        'accountApi.clearNotificationConfirmationMessage',
        'accountApi.clearNotificationDisclaimer',
        [{
          actionText: 'YES',
          action: () => {
            clearNotifications('')
          },
        }],
      )
    } else {
      showDialog(
        ScreenID,
        DialogStateEnum.FAILURE,
        'accountApi.clearNotificationHeader',
        'accountApi.clearNotificationNoNotification',
      )
    }
  }
  const getRightComponent = () => (
    <>
      <TouchableOpacity onPress={() => {
        clearAllNotifications()
      }}>
        <ClearNotificationIcon />
      </TouchableOpacity>
    </>
  )
  return (
    // <SafeAreaView edges={Device.isIOS ? ['bottom'] : []}>
    <View style={styles.MainContainer}>
      <ScreenHeader title={'Notifications'} showBackButton={true} rightComponent={getRightComponent()} />
      {isLoading
        ? (<LoadProgress visible={true} />)
        : (
          <View style={styles.Container}>
            <FlatList
              keyExtractor={(item) => (item.date)}
              data={userNotifications}
              renderItem={renderItem}
              // onEndReached={onEndReached}
              // onEndReachedThreshold={0.1}
            />
          </View>
        )}
    </View>
    // </SafeAreaView>
  )
})
