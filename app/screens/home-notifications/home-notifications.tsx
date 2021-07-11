import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, LoadProgress, ScreenHeader } from '@components'
import { DATE_FORMAT, getDateDiffInMiliseconds, getMillis, getSplitDateTime } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import ClearNotificationIcon from './assets/clear-notification-icon.svg'
import NotificationIcon from './assets/notification-icon.svg'

import { styles } from './home-notifications.styles'

export interface UserNotificationsProps { }

const ITEM_HEIGHT = 113

const ScreenID = 'UserNotifications'
export const HomeNotifications: React.FunctionComponent<UserNotificationsProps> = observer(() => {
  const store = useStores()
  const { getNotifications, notifications, isLoading, showDialog, clearNotifications, markNotificationRead, totalRecords } = store.UserNotificationsStore
  const [isMarked, setIsMarked] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [initialLoader, setInitialLoader] = useState(true)
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const ref = useRef({ offset: 0 }).current

  const fetchNotifications = async (ScreenID, offset = 0, limit = 10) => {
    await getNotifications(ScreenID, offset, limit)
  }

  useEffect(() => {
    (async () => {
      setInitialLoader(true)
      setIsMarked(false)
      await fetchNotifications(ScreenID)
      setInitialLoader(false)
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

  const renderItem = useCallback(({ item }) => {
    const timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(item.date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))
    const [remainsDays, remainsHours, remainsMinutes] = getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    const finalDate =
      remainsDays > 0
        ? (`${remainsDays} days ago`)
        : (remainsHours > 0
          ? (`${remainsHours} hours ago`)
          : (`${remainsMinutes} mins ago`)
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
        DIALOG_STATE.REQUESTED,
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
        DIALOG_STATE.FAILURE,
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
    if (isRefreshing || isScrollLoading || initialLoader) return
    setIsRefreshing(true)
    setIsMarked(false)
    ref.offset = 0
    await fetchNotifications(ScreenID, ref.offset)
    setIsRefreshing(false)
  }

  const renderFooterListComponent = () => {
    return (
      isScrollLoading
        ? <View style={styles.FooterLoader}>
          <ActivityIndicator size="large" color={colors.palette.blue04} />
        </View> : null
    )
  }

  const onEndReached = async () => {
    if (isRefreshing || isScrollLoading || initialLoader) return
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
      {initialLoader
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
