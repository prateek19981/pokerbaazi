import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { DATE_FORMAT, getDateDiffInMilliseconds, getMillis, getSplitDateTime, images } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import ClearNotificationIcon from './assets/clear-notification-icon.svg'
import NotificationIcon from './assets/notification-icon.svg'

import { makeStyles } from './home-notifications.styles'

export interface UserNotificationsProps { }

const ITEM_HEIGHT = 113

const screenId = 'UserNotifications'
export const HomeNotifications: React.FunctionComponent<UserNotificationsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { getNotifications, notifications, isLoading, clearNotifications, markNotificationRead, totalNotifications } = store.UserNotificationsStore
  const { showDialog } = store.ToasterStore
  const [isMarked, setIsMarked] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [initialLoader, setInitialLoader] = useState(true)
  const [isScrollLoading, setIsScrollLoading] = useState(false)
  const ref = useRef({ offset: 0 }).current

  const fetchNotifications = async (screenId, offset = 0, limit = 10) => {
    await getNotifications(screenId, offset, limit)
  }

  useEffect(() => {
    (async () => {
      setInitialLoader(true)
      setIsMarked(false)
      await fetchNotifications(screenId)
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
      markNotificationRead(screenId, dataList)
    }
  }, [isLoading])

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

  const clearAllNotifications = () => {
    if (notifications.length > 0) {
      showDialog({
        id: screenId,
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.clearNotificationHeader',
        message: 'accountApi.clearNotificationConfirmationMessage',
        note: 'accountApi.clearNotificationDisclaimer',
        buttons: [{
          actionText: 'YES',
          action: () => {
            clearNotifications('')
          },
        }]
      })
    } else {
      showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.clearNotificationHeader',
        message: 'accountApi.clearNotificationNoNotification',
      })
    }
  }
  const getRightComponent = () => (
    <>
      <CustomTouchableOpacity style={styles.Header} onPress={clearAllNotifications}>
        <ClearNotificationIcon />
      </CustomTouchableOpacity>
    </>
  )

  const onRefresh = async () => {
    if (isRefreshing || isScrollLoading || initialLoader) return
    setIsRefreshing(true)
    setIsMarked(false)
    ref.offset = 0
    await fetchNotifications(screenId, ref.offset)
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
    if (totalNotifications > notifications.length) {
      ref.offset = ref.offset + 1
      setIsScrollLoading(true)
      await fetchNotifications(screenId, ref.offset)
      setIsScrollLoading(false)
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const renderEmptyListComponent = () => {
    return (
      <View style={styles.NoNotificationContainer}>
        <GenericErrorLottie
          title="No notifications available"
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      </View>
    )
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
              contentContainerStyle={styles.ListContainer}
              ListEmptyComponent={renderEmptyListComponent}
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
