import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { Firestore } from '@services'
import { config } from '@config'
import { SVGS } from '@assets'

import { makeStyles, NUDGE_CONTAINER_HEIGHT } from './outage-nudge.style'

const ICON_MAPPING = {
  alert: <SVGS.AlertIcon height="50" width="50" />,
  warning: <SVGS.WarningIcon height="50" width="50" />,
}

type NudgeDataType = {
  icon: string
  title: string
  message: string
  isDismissable: boolean
}

export const OutageNudge = observer(() => {
  const store = useStores()

  const { currentRouteName } = store.NavigationState
  const { outageDismissedScreens } = store.AppStateStore

  const [outageMobileData, setOutageMobileData] = useState({})
  const translateY = useSharedValue(0, true)
  const [activeNudgeData, setActiveNudgeData] = useState<NudgeDataType | null>(null)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const nudgeStyles = {
    alert: styles.WarningStyle,
    warning: styles.ErrorStyle,
  }
  const activeNudgeStyle = nudgeStyles[activeNudgeData?.icon || ''] || {}

  const outageScreenData = outageMobileData[currentRouteName]

  const isVisible =
    outageScreenData && !outageDismissedScreens.includes(currentRouteName) && (activeNudgeData?.title || activeNudgeData?.message)

  const animatedParentStyles = useAnimatedStyle(
    () => ({
      transform: [{ translateY: translateY.value }],
    }),
    [isVisible],
  )
  const handleNudgeClick = async () => {
    trackEventCleverTap(TRACK_EVENTS.OUTAGE_NUDGE_CLICKED, store?.AuthStore, {})
    deeplinkNavigate({
      redirectionType: REDIRECTION_TYPE.WEBLINK,
      redirectionParams: {
        redirectionUrl: config.SYSTEM_STATUS_URL,
        browserRedirection: 'internal',
        browserHeaderName: 'System Status',
      },
    })
  }

  const handleDismiss = () => {
    trackEventCleverTap(TRACK_EVENTS.OUTAGE_NUDGE_CLOSED, store?.AuthStore, {})
    store.AppStateStore.setOutageDismissedScreens([...outageDismissedScreens, currentRouteName])
  }

  useEffect(() => {
    const subscriber = Firestore.getOutageData(setOutageMobileData)
    // Stop listening for updates when no longer required
    return () => subscriber?.()
  }, [])

  useEffect(() => {
    if (isVisible) {
      trackEventCleverTap(TRACK_EVENTS.OUTAGE_NUDGE_VIEWED, store?.AuthStore, {})
    }
    translateY.value = withSpring((isVisible ? 1 : 0) * NUDGE_CONTAINER_HEIGHT, { dampingRatio: 0.8, duration: 1400 })
  }, [isVisible])

  useEffect(() => {
    if (outageScreenData?.title || outageScreenData?.message) {
      setActiveNudgeData(outageScreenData)
    }
  }, [outageScreenData])

  return (
    <Animated.View style={[styles.MainContainer, animatedParentStyles]}>
      <CustomTouchableOpacity activeOpacity={1} style={[styles.Container, activeNudgeStyle]} onPress={handleNudgeClick}>
        {ICON_MAPPING[activeNudgeData?.icon || '']}
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.TitleStyle} numberOfLines={1}>
            {activeNudgeData?.title}
          </CustomText>
          <CustomText style={styles.SubTitleStyle} numberOfLines={3}>
            {activeNudgeData?.message}
          </CustomText>
        </CustomView>
        {activeNudgeData?.isDismissable && (
          <CustomTouchableOpacity style={styles.CancelStyle} onPress={handleDismiss} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <SVGS.Cancel />
          </CustomTouchableOpacity>
        )}
      </CustomTouchableOpacity>
    </Animated.View>
  )
})
