import React, { useEffect, useState } from 'react'
import { LayoutChangeEvent, View } from 'react-native'
import { CustomLottieView, CustomText, CustomTouchableOpacity, ModalAnimation, SwipeModal } from '@components'
import { makeStyles } from './enable-notification.styles'
import { useTheme } from '@theme'
import BellNotification from './assets/bell-notification.json'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, checkNotificationPermission, Device, trackEventCleverTapWithJustExtraParams, } from '@utils'
import { openSettings } from 'react-native-permissions'
import { translate } from '@translate'

export const EnableNotification = observer(() => {

  const [checkedPermission, setCheckedPermission] = useState(false)
  const [notifPermissionGiven, setNotifPermissionGiven] = useState(true)

  const store = useStores()

  const currentRouteName = store.NavigationState.currentRouteName
  const { notificationShow, maxNotificationShowAttempts } = store.AppStaticConfigStore
  const { showDailyTaskModal } = store.MissionsStore
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}
  const { isModalDataLoading = true, isPersonalisedTargetModalSeen = true } = store.UserStore
  const { isLastNotificationShownToday, notificationShowAttempts, isUserEligibleForMissions, isGameAuthNetworkError } = store.AppStateStore

  const isNotificationShowAttemptsLessThanMax = notificationShowAttempts < maxNotificationShowAttempts
  const isOtherPopupsOnHomeVisible = store.UserStore.leaderboardWinningsModals.length > 0 || (isUserEligibleForMissions && missionsEnabled && showDailyTaskModal) || (!isModalDataLoading && !isPersonalisedTargetModalSeen)
  const notificationModalVisible = !isGameAuthNetworkError && (notificationShow && isNotificationShowAttemptsLessThanMax) && (!isLastNotificationShownToday && !notifPermissionGiven)

  const checkedForPermission = async () => {

    const onGranted = () => {
      setNotifPermissionGiven(true)
    }

    const onBlocked = () => {
      setNotifPermissionGiven(false)
    }

    await checkNotificationPermission(onGranted, onBlocked)
    setCheckedPermission(true)
  }
  useEffect(() => {
    checkedForPermission()
  }, [store.isAppMinimized])

  if (!checkedPermission || currentRouteName !== 'Home' || !notificationModalVisible || isOtherPopupsOnHomeVisible) {
    return <></>
  }

  return <SwipeModal
            isVisible={true}
            inOutAnimation={ModalAnimation.SLIDE}
            enableSwipe={false}
            showHeader={false}
            tag={'EnableNotification'}
            animationOffset={-350}
        >
  <NotificationPopup/>
</SwipeModal>

})

const NotificationPopup = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { setLastNotificationShownTimestamp, incrementNotificationShow } = store.AppStateStore

  const getOS = (): string => {
    try {
      return Device.systemName + ' ' + Device.systemVersion
    } catch (e) {
      return 'NOT_FOUND'
    }
  }

  const getDeviceModel = (): string => {
    try {
      return Device.model
    } catch (e) {
      return 'NOT_FOUND'
    }
  }

  const commonEventData = {
    userId: store.AuthStore.userId,
    device: getDeviceModel(),
    osVersion: getOS()
  }

  const onLayout = (e: LayoutChangeEvent) => {
    if (e.nativeEvent.layout.height > 0) {
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.HOME_NOTIFICATION_POPUP, store.AuthStore, {
        ...commonEventData,
        viewed: true,
      })
      incrementNotificationShow()
    }
  }
  const onCancelPress = () => {
    setLastNotificationShownTimestamp()
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.HOME_NOTIFICATION_POPUP, store.AuthStore, {
      ...commonEventData,
      clicked: false,
    })
  }

  const onProceedPress = () => {
    setLastNotificationShownTimestamp()
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.HOME_NOTIFICATION_POPUP, store.AuthStore, {
      ...commonEventData,
      clicked: true,
    })
    openSettings()
  }

  return (
    <View style={styles.LayoutContainer} onLayout={onLayout}>
      <View style={styles.Container}>{/* gradient for dark theme needed */}
        <View style={styles.LottieContainer}>
          <CustomLottieView source={BellNotification} style={styles.LottieStyle} loop={true} autoPlay={true} />
        </View>
        <View style={styles.TitleContainer}>{/* title */}
          <CustomText style={styles.TitleTextStyle}>{translate(`notifSubscription.enableNotif`)}</CustomText>
        </View>
        <View style={styles.SubTitleContainer}>{/* subtitle */}
          <CustomText style={styles.SubTitleTextStyle}>{translate(`notifSubscription.notifSubtitle`)}</CustomText>
        </View>
        <View style={styles.ButtonContainer}>{/* button container */}
          <CustomTouchableOpacity style={styles.CancelContainer} onPress={onCancelPress}>
            <CustomText style={styles.CancelTextStyle}>{'Cancel'}</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ProceedContainer} onPress={onProceedPress}>
            <CustomText style={styles.ProceedTextStyle}>{'Proceed'}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )
}
