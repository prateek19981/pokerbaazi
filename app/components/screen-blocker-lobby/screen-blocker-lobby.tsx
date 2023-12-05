import React, { forwardRef, Ref, useEffect, useImperativeHandle, useMemo, useState } from 'react'

import { ScreenBlockerLobbyProps, ScreenBlockerLobbyRef } from './screen-blocker-lobby.props'
import { INSET_BOTTOM, FOOTER_HEIGHT, styles } from './screen-blocker-lobby.styles'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming, images } from '@utils'
import { CustomImage, CustomText } from '../custom-native-components'
import { ActivityIndicator, View } from 'react-native'
import { BottomTabScreens } from '../active-table-badge'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

const defaultBlockerMessage = 'Unstable network. Trying to reconnect...'

const BlockerComponent = () => {
  return (
    <View style={styles.InnerContainer}>
      <View style={styles.LottieTextContainer}>
        <CustomImage source={images.image_no_internet_icon} style={styles.NoConnectionImage} />
        <CustomText style={styles.BlockerMessage}>{defaultBlockerMessage}</CustomText>
      </View>
      <ActivityIndicator color={colors.palette.white} style={styles.ActivityIndicator} size={'small'} />
    </View>
  )
}

export const ScreenBlockerLobby = observer(forwardRef((props: ScreenBlockerLobbyProps, ref:Ref<ScreenBlockerLobbyRef>) => {

  const store = useStores()

  const currentRouteName = store.NavigationState.currentRouteName
  const isBottomTab = BottomTabScreens.includes(currentRouteName)

  const [isBlockerVisible, setIsBlockerVisible] = useState<boolean>(false)
  const isBottomTabValue = useSharedValue(1, true)

  const containerStyle = useAnimatedStyle(() => {
    const paddingBottom = interpolate(isBottomTabValue.value, [0, 1], [INSET_BOTTOM, 0])
    const bottom = interpolate(isBottomTabValue.value, [0, 1], [0, FOOTER_HEIGHT + INSET_BOTTOM])
    return { paddingBottom, bottom }
  })

  useImperativeHandle(ref, () => ({ setIsBlockerVisible }))

  useEffect(() => {
    if (isBlockerVisible) {
      animateTiming(isBottomTabValue, isBottomTab ? 1 : 0, { duration: 250 })
    }
  }, [isBottomTab, isBlockerVisible])

  return useMemo(() => {
    return isBlockerVisible ? (
      <Animated.View style={[styles.Container, containerStyle]}>
        <BlockerComponent />
      </Animated.View>
    ) : null
  }, [isBlockerVisible])

}))
