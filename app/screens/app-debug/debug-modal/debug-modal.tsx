import React, { useEffect, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomImage, CustomTouchable } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './debug-modal.styles'
import { AppDebug } from '../app-debug'
import { BlurView } from '@react-native-community/blur'
import { images } from '@utils'
import { config as apiConfig } from '@services'
import { Environment } from '../../../models/environment'

const BUTTON_SIZE = 50
const MIN_TRANSLATE_X = 0
const MIN_TRANSLATE_Y = 100
const MAX_TRANSLATE_X = Device.screenWidth - BUTTON_SIZE
const MAX_TRANSLATE_Y = Device.screenHeight - BUTTON_SIZE

const BackgroundView = Device.isIOS ? BlurView : View

const DebugButton = React.memo(() => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const translateX = useSharedValue(MAX_TRANSLATE_X, true)
  const translateY = useSharedValue((Device.screenHeight - BUTTON_SIZE) / 2, true)
  const scale = useSharedValue(1, true)

  const offset = useSharedValue({ x: 0, y: 0 }, true)

  const panGesture = useMemo(() => Gesture.Pan()
    .onStart(() => {
      offset.value = { x: translateX.value, y: translateY.value }
      scale.value = withSpring(0.5)
    })
    .onChange(({ translationX, translationY }) => {
      scale.value = withSpring(2)
      translateX.value = Math.min(Math.max(offset.value.x + translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
      translateY.value = Math.min(Math.max(offset.value.y + translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
    })
    .onFinalize(({ velocityX }) => {
      if (Math.abs(translateX.value - MIN_TRANSLATE_X) > Math.abs(MAX_TRANSLATE_X - translateX.value)) {
        translateX.value = withSpring(MAX_TRANSLATE_X, { velocity: velocityX })
      } else {
        translateX.value = withSpring(MIN_TRANSLATE_X, { velocity: velocityX })
      }
      scale.value = withSpring(1)
    })
  , [])

  const animatedStyle = useAnimatedStyle(() => ({
    height: BUTTON_SIZE,
    width: BUTTON_SIZE,
    position: 'absolute',
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value }
    ]
  }))

  const onOpenOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(true)
  }).current

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animatedStyle}>
        <CustomTouchable useRn={false} onPress={onOpenOptions}>
          <CustomImage style={styles.AppVersionLogo} source={images.image_bug} />
        </CustomTouchable>
      </Animated.View>
    </GestureDetector>
  )
}, () => true)

export const DebugModal = observer(() => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const  previousTourneyEnvServerUrls = useRef<string[]>([])

  const { showDebugModal, showDebugButton } = store.DebuggerStore
  const { ngeEnvironmentCash, ngeEnvironmentTourney } = store.AppStateStore

  const onCloseOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  useEffect(() => {
    if (ngeEnvironmentCash && !Device.isProd) {
      apiConfig.POKER_NEW_GAME_BASE_URL = ngeEnvironmentCash.apiUrl
      apiConfig.PRIVATE_TABLE_API = ngeEnvironmentCash.privateTableApiUrl
    }
  }, [ngeEnvironmentCash])

  useEffect(() => {
    // Disconnect with the current tourney servers and make fresh connection with new server
    // Done to ensure on changing QA envs autoJoin table can be triggered
    if (ngeEnvironmentTourney && !Device.isProd) {
      const serverUrls: string[] = ngeEnvironmentTourney.serverUrls as string[] || []
      const sfsConnectorKeys = Object.keys(Environment.sfsConnectors)
      previousTourneyEnvServerUrls.current?.forEach((serverUrl: string) => {
        sfsConnectorKeys.find((address: string) => {
          if (address === serverUrl) {
            if (store.ngeTourCommLobbyConnectors[address]) delete store.ngeTourCommLobbyConnectors[address]
            Environment.sfsConnectors[address]?.disconnect()
          }
        })
      })
      previousTourneyEnvServerUrls.current = serverUrls
      store.AuthStore.joinAllTourneyCommunicationServers()
    }
  }, [ngeEnvironmentTourney])

  if (showDebugModal) {
    return (
      <BackgroundView style={Device.isIOS ? styles.ContainerIOS : styles.Container}>
        <AppDebug />
        <CustomTouchable useRn={true} style={styles.CloseButton} onPress={onCloseOptions}>
          <CustomFastText style={styles.CloseButtonText}>X</CustomFastText>
        </CustomTouchable>
      </BackgroundView>
    )
  } else if (showDebugButton) {
    return <DebugButton/>
  }
  return null
})
