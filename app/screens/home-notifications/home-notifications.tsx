import * as React from 'react'
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native'
import { CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import {
  convertNumberToCommasKLC,
  DATE_FORMAT,
  Device,
  getDateDiffInMiliseconds,
  getSplitDateTime,
  getMillis,
} from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './home-notifications.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { useEffect, useCallback, useState, useRef } from 'react'
import ClearNotificationIcon from './assets/clear-notification-icon.svg'
import NotificationIcon from './assets/notification-icon.svg'
import { observer } from 'mobx-react-lite'
import { DialogStateEnum } from '../../models/constants'
import { NotificationDataType } from '../../models/user-notifications/user-notifications-data-store'

export interface UserNotificationsProps {}

const ITEM_HEIGHT = 113

const ScreenID = 'UserNotifications'
export const HomeNotifications: React.FunctionComponent<UserNotificationsProps> = observer(() => {
  const rootStore = useStores()
  useToaster(ScreenID, rootStore.UserNotificationsStore)
  const { getNotifications, notifications, isLoading, showDialog, clearNotifications, markNotificationRead, totalRecords } = rootStore.UserNotificationsStore
  const [isMarked, setIsMarked] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [initalLoader, setInitalLoader] = useState(true)
  const ref = useRef({ offset: 0 }).current
  const [isScrollLoading, setIsScrollLoading] = useState(false)

  const fetchNotifications = async (ScreenID, offset = 0, limit = 10) => {
    await getNotifications(ScreenID, offset, limit)
  }

  useEffect(() => {
    (async () => {
      setInitalLoader(true)
      setIsMarked(false)
      await fetchNotifications(ScreenID)
      setInitalLoader(false)
    })()
  }, [])

  useEffect(() => {
    if (!isLoading && !isMarked && notifications) {
      const dataList: Array<number> = []
      notifications.forEach((item) => {
        const {
          readStatus,
          notificationUserId,
        } = item
        if (readStatus === 0)
          dataList.push(notificationUserId)
      })
      setIsMarked(true)
      markNotificationRead(ScreenID, dataList)
    }
  }, [isLoading])

  const renderItem = useCallback(({ item, index }) => {
    const timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(item.date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))
    const [remainsDays, remainsHours, remainsMins] = getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    const finalDate =
      remainsDays > 0
        ? (`${remainsDays} days ago`)
        : (remainsHours > 0
          ? (`${remainsHours} hours ago`)
          : (`${remainsMins} mins ago`)
        )
    return (
      <CardView style={styles.NotificationContainer}>
        <View style={styles.TopContainer}>
          <View style={styles.NotificationHeader}>
            <View style={styles.NotificationHeaderLeft}>
              <NotificationIcon size={16} style={styles.NotificationIcon}/>
              <Text style={styles.NotificationHeaderText} ellipsizeMode={'tail'} numberOfLines={1}>{item.title}</Text>
            </View>
            <View style={styles.NotificationHeaderRight}>
              <Text style={styles.DateText}>{finalDate}</Text>
            </View>
          </View>
        </View>
        <View style={styles.NotificationBody}>
          <Text style={styles.NotificationDetailText}>{item.description}</Text>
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
      <TouchableOpacity style={styles.Header} onPress={() => {
        clearAllNotifications()
      }}>
        <ClearNotificationIcon />
      </TouchableOpacity>
    </>
  )

  const onRefresh = async () => {
    if (isRefreshing || isScrollLoading || initalLoader) return
    setIsRefreshing(true)
    setIsMarked(false)
    ref.offset = 0
    await fetchNotifications(ScreenID, ref.offset)
    setIsRefreshing(false)
  }

  const renderFooterListComponent = () => {
    return (
      isScrollLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size="large" color={colors.palette.blue04} />
      </View> : null
    )
  }

  const onEndReached = async () => {
    if (isRefreshing || isScrollLoading || initalLoader) return
    if (totalRecords > notifications.length) {
      ref.offset = ref.offset + 1
      setIsScrollLoading(true)
      await fetchNotifications(ScreenID, ref.offset)
      setIsScrollLoading(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader title={'Notifications'} showBackButton={true} rightComponent={getRightComponent()} />
      {initalLoader
        ? (<LoadProgress visible={true} />)
        : (
          <View style={styles.Container}>
            <FlatList
              keyExtractor={(item) => (String(item.notificationUserId))}
              data={notifications}
              renderItem={renderItem}
              onRefresh={onRefresh}
              refreshing={isRefreshing}
              getItemLayout={getItemLayout}
              ListEmptyComponent={<View style={styles.NoNotificationContainer}><Text>No notifications available</Text></View>}
              ListFooterComponent={renderFooterListComponent}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.7}
              removeClippedSubviews={true}
            />
          </View>
        )}
    </View>
  )
})
