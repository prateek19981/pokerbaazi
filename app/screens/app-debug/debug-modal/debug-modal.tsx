import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomImage, CustomPressable, CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './debug-modal.styles'
import { AppDebug } from '../app-debug'
import { BlurView } from '@react-native-community/blur'
import { images } from '@utils'
import { config as apiConfig } from '@services'
import { config } from '@config'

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

  const translateX = useSharedValue(MAX_TRANSLATE_X)
  const translateY = useSharedValue((Device.screenHeight - BUTTON_SIZE) / 2)

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx:any) => {
      ctx.startX = translateX.value
      ctx.startY = translateY.value
    },

    onActive: (event, ctx) => {
      translateX.value = Math.min(Math.max(ctx.startX + event.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
      translateY.value = Math.min(Math.max(ctx.startY + event.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
    },

    onEnd: () => {
      if (Math.abs(translateX.value - MIN_TRANSLATE_X) > Math.abs(MAX_TRANSLATE_X - translateX.value)) {
        translateX.value = withSpring(MAX_TRANSLATE_X)
      } else {
        translateX.value = withSpring(MIN_TRANSLATE_X)
      }
    }

  })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: BUTTON_SIZE,
      width: BUTTON_SIZE,
      position: 'absolute',
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    }
  })

  const onOpenOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(true)
  }).current

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent}>
      <Animated.View style={animatedStyle}>
        <CustomPressable useRn={true} style={styles.Button} onPress={onOpenOptions}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
        </CustomPressable>
      </Animated.View>
    </PanGestureHandler>
  )
}, () => true)

const ngeEnvItems = [
  {
    key: 'qa',
    title: 'QA',
    subTitle: '3.6.194.29:8080',
    address: '3.6.194.29:8080',
    apiUrl: 'https://nxtgenapiqa.alphabetabox.com/ngv3',
    useSSL: false
  },
  {
    key: 'uat',
    title: 'UAT',
    subTitle: 'pokermainlobby.alphabetabox.com:443',
    address: 'pokermainlobby.alphabetabox.com:443',
    apiUrl: 'https://nxtgenapiqa.alphabetabox.com/ngv3-uat',
    useSSL: true
  },
  {
    key: 'eks-1',
    title: 'EKS-1',
    subTitle: 'pokermainlobby-v2.alphabetabox.com:443',
    address: 'pokermainlobby-v2.alphabetabox.com:443',
    apiUrl: 'https://poker-api-v2.alphabetabox.com/v3',
    useSSL: true
  },
  {
    key: 'eks-2',
    title: 'EKS-2',
    subTitle: 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
    address: 'pokerbaazi-mainlobby-0.alphabetabox.com:443',
    apiUrl: 'https://pokerbaazi-listing.alphabetabox.com/',
    useSSL: true
  },
]

export const DebugModal = observer(() => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showDebugModal, showDebugButton } = store.DebuggerStore
  const { ngeConfig } = store.AppStaticConfigStore

  const onCloseOptions = useRef(() => {
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  useEffect(() => {
    if (ngeConfig.env) {
      const envItem = ngeEnvItems.find(item => item.key === ngeConfig.env)
      if (envItem) {
        config.SFS_SERVER.address = envItem.address
        apiConfig.POKER_NEW_GAME_BASE_URL = envItem.apiUrl
        config.SFS_SERVER.useSSL = envItem.useSSL
      }
    }

  }, [])

  if (showDebugModal) {
    return (
      <BackgroundView style={Device.isIOS ? styles.ContainerIOS : styles.Container}>
        <AppDebug />
        <CustomPressable useRn={true} style={styles.CloseButton} onPress={onCloseOptions}>
          <CustomText style={styles.CloseButtonText}>X</CustomText>
        </CustomPressable>
      </BackgroundView>
    )
  } else if (showDebugButton) {
    return <DebugButton/>
  }
  return null
})
