import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomFlashList, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { DATE_FORMAT, getDateDiffInMilliseconds, getMillis, getSplitDateTime, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import ClearNotificationIcon from './assets/clear-notification-icon.svg'
import NotificationIcon from './assets/notification-icon.svg'

import { makeStyles } from './home-notifications.styles'

export const HomeNotifications = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { notifications } = store.UserNotificationsStore

  const [isLoading, setLoading] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoadingMore, setLoadingMore] = useState(false)

  const fetchNotifications = async (refreshing = false, increaseOffset = false) => {
    const setLoader = refreshing ? setRefreshing : increaseOffset ? setLoadingMore : setLoading
    setLoader(true)
    await store.UserNotificationsStore.getNotifications(increaseOffset)
    setLoader(false)
  }

  useEffect(() => {
    store.UserNotificationsStore.markNotificationRead()
  }, [notifications])

  const clearAllNotifications = () => {
    if (notifications.length) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.clearNotificationHeader',
        message: 'accountApi.clearNotificationConfirmationMessage',
        note: 'accountApi.clearNotificationDisclaimer',
        buttons: [{
          actionText: 'YES',
          action: store.UserNotificationsStore.clearNotifications
        }]
      })
    } else {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.clearNotificationHeader',
        message: 'accountApi.clearNotificationNoNotification',
      })
    }
  }

  const onRefresh = useRef(() => {
    fetchNotifications(true, false)
  }).current

  const onEndReached = useRef(() => {
    fetchNotifications(false, true)
  }).current

  useEffect(() => {
    fetchNotifications()
  }, [])

  const ListEmptyComponent = () => (
    <GenericErrorLottie
      title="No notifications available"
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  const RightComponent = () => (
    <CustomTouchableOpacity style={styles.Header} onPress={clearAllNotifications}>
      <ClearNotificationIcon />
    </CustomTouchableOpacity>
  )
  const ListFooterComponent = () => (
    <View style={styles.FooterLoader}>
      <ActivityIndicator size="large" color={colors.palette.blue04} />
    </View>
  )

  const renderItem = useCallback(({ item }) => {
    const timeDifference = getDateDiffInMilliseconds(Date.now(), getMillis(item.date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))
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
              <CustomText style={styles.NotificationHeaderText} ellipsizeMode={'tail'} numberOfLines={1}>{item.title}</CustomText>
            </View>
            <View style={styles.NotificationHeaderRight}>
              <CustomText style={styles.DateText}>{finalDate}</CustomText>
            </View>
          </View>
        </View>
        <View style={styles.NotificationBody}>
          <CustomText style={styles.NotificationDetailText}>{item.description}</CustomText>
        </View>
      </CardView>
    )
  }, [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Notifications'} rightComponent={<RightComponent/>} />
      {
        notifications?.length ? (
          <CustomFlashList
            keyExtractor={(item, index) => (String(item.notificationUserId) + index)}
            data={notifications}
            renderItem={renderItem}
            onRefresh={onRefresh}
            contentContainerStyle={styles.ListContainer}
            isRefreshing={isRefreshing}
            ListEmptyComponent={ListEmptyComponent}
            ListFooterComponent={isLoadingMore ? ListFooterComponent : null}
            onEndReached={notifications.length ? onEndReached : null}
          />
        )
          : !isLoading ? (<ListEmptyComponent/>) : null
      }
      {isLoading ? (<LoadProgress visible={true} absoluteCenter={true}/>) : null}
    </View>
  )
})
