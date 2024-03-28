import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useState } from 'react'

import { ScreenBlockerLobbyProps, ScreenBlockerLobbyRef } from './screen-blocker-lobby.props'
import { BAR_HEIGHT, FOOTER_HEIGHT, INSET_BOTTOM, styles } from './screen-blocker-lobby.styles'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { images } from '@utils'
import { CustomFastText, CustomImage } from '../custom-native-components'
import { ActivityIndicator, View } from 'react-native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { BottomTabScreens } from '@constants'

const defaultBlockerMessage = 'Unstable network. Trying to reconnect...'

const BlockerComponent = memo(() => {
  return (
    <View style={styles.InnerContainer}>
      <View style={styles.LottieTextContainer}>
        <CustomImage source={images.image_no_internet_icon} style={styles.NoConnectionImage} />
        <CustomFastText style={styles.BlockerMessage}>{defaultBlockerMessage}</CustomFastText>
      </View>
      <ActivityIndicator color={colors.palette.white} style={styles.ActivityIndicator} size={'small'} />
    </View>
  )
})

const ScreenBlockerLobbyComponent = observer(forwardRef((props: ScreenBlockerLobbyProps, ref:Ref<ScreenBlockerLobbyRef>) => {

  const store = useStores()

  const [isBlockerVisible, setIsBlockerVisible] = useState<boolean>(false)
  const isBottomTabValue = useSharedValue(1, true)

  const containerStyle = useAnimatedStyle(() => {
    const height = interpolate(isBottomTabValue.value, [0, 1], [BAR_HEIGHT + INSET_BOTTOM, BAR_HEIGHT])
    const translateY = interpolate(isBottomTabValue.value, [0, 1], [-0, -(FOOTER_HEIGHT + INSET_BOTTOM)])
    return {
      height,
      transform: [{ translateY }]
    }
  })

  useImperativeHandle(ref, () => ({ setIsBlockerVisible }))

  useEffect(() => {
    if (isBlockerVisible) {
      const isBottomTab = BottomTabScreens.includes(store.NavigationState.currentRouteName)
      isBottomTabValue.value = withTiming(isBottomTab ? 1 : 0, { duration: 250 })
    }
  }, [store.NavigationState.currentRouteName, isBlockerVisible, store.isAppMinimized])

  return useMemo(() => {
    return isBlockerVisible && !store.UserStore.isHyperKycFlowVisible ? (
      <Animated.View style={[styles.Container, containerStyle]}>
        <BlockerComponent />
      </Animated.View>
    ) : null
  }, [isBlockerVisible, store.UserStore.isHyperKycFlowVisible])

}))

export const ScreenBlockerLobby = memo(ScreenBlockerLobbyComponent)
