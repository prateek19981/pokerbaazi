import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo } from 'react'
import { Animated, GestureResponderEvent, Image, Text, TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'
import { Device } from '@utils'
import { IconAvatar } from '@components'

import { scaleAvatar, styles } from './animation-player-image.styles'
import { useUser } from './use-user'
import { useStatus } from './use-status'

const sunFlare = require('./assets/sun-flare.png')
const seat = require('./assets/seat.png')

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getAvatarIcon = (themeEngineObject) => {
  let name = 'avatar-1'

  if (themeEngineObject) {
    const imageNumber = themeEngineObject.avatarImage || themeEngineObject.avatarId
    const indexAvatar = imageNumber % 9
    name = `avatar-${indexAvatar || 1}`
  }

  return name
}

const {
  divide,
  add
} = Animated
interface UserInfo{
  avatarId: number
  avatarImage: string
}

interface PlayerBadgeRef{
  setUser: (time: number, userInfo: UserInfo) => void
  setStatus: (time: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
}

interface Props {
  ref: Ref<PlayerBadgeRef>
  position: {
    x: number | Animated.Value | Animated.AnimatedInterpolation,
    y: number | Animated.Value | Animated.AnimatedInterpolation
  }
  onPress?: (event: GestureResponderEvent) => void
}

const invert = (animatedValue) => animatedValue.interpolate({
  inputRange: [0, 1],
  outputRange: [1, 0],
  extrapolate: 'clamp',
})

export const AnimatedPlayerImage: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref: Ref<PlayerBadgeRef>) => {
  const {
    position: { x = 0, y = 0, },
    onPress,
  } = props

  const { user, setUser, animatedMount } = useUser()
  const { statuses, setStatus } = useStatus()

  useImperativeHandle(ref, () => ({
    setUser,
    setStatus
  }))

  const transform = useMemo(() => ({
    transform: [{ translateX: x }, { translateY: y }]
  }), [x, y])

  const crossImage = useMemo(() => (
    <Animated.View style={[styles.CrossContainer, {
      opacity: invert(animatedMount),
    }]}>
      <Image
        style={styles.Cross}
        source={seat}
      />
    </Animated.View>
  ), [animatedMount])

  const backgroundImage = useMemo(() => (
    <Image
      defaultSource={Device.isIOS ? sunFlare : null}
      source={sunFlare}
      style={styles.SunFlare}
    />
  ), [])

  const blackout = useMemo(() => (
    <Animated.View
      style={[
        styles.AvatarInner,
        {
          backgroundColor: colors.palette.black,
          position: 'absolute',
          zIndex: 1,
          opacity: Object.values(statuses)
            .reduce((prev, c) => prev ? add(prev, c) : c, null)
            .interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
              extrapolate: 'clamp'
            })
          ,
        }]}
    />
  ), [statuses])

  const restStatuses = useMemo(() => (
    <>
      <Animated.View style={[
        styles.StatusContainer,
        { opacity: statuses.sitOut }
      ]}>
        <Icon name={'table-sit-out-state'} size={22} color={colors.palette.white} style={styles.UserSitOut}/>
        <Text style={styles.Caption}>Sitting Out</Text>
      </Animated.View>
      <Animated.View style={[
        styles.StatusContainer,
        { opacity: statuses.disconnected }
      ]}>
        <Icon name={'table-disconnected-state'} size={22} color={colors.palette.white} style={styles.UserSitOut}/>
        <Text style={styles.Caption}>Disconnect</Text>
      </Animated.View>
      <Animated.Text style={[
        styles.Caption,
        styles.StatusWaitForBB,
        { opacity: statuses.WaitForBB }
      ]} >
          Wait For BB
      </Animated.Text>
    </>
  ), [statuses.WaitForBB, statuses.disconnected, statuses.sitOut])

  return (
    <AnimatedTouchableOpacity
      activeOpacity={1}
      style={[styles.Container, transform]}
      onPress={onPress}
    >
      {crossImage}
      <Animated.View
        style={[
          styles.AvatarContainer,
          {
            opacity: animatedMount.interpolate({
              inputRange: [0, 0.01, 1],
              outputRange: [0, 0.05, 1]
            }),
            transform: [{
              scale: animatedMount.interpolate({
                inputRange: [0, 1],
                outputRange: [scaleAvatar, 1]
              })
            }]
          }
        ]}
      >
        {backgroundImage}
        {blackout}
        <Animated.View style={[styles.AvatarInner,
          {
            opacity: statuses.sitOut.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0.5],
              extrapolate: 'clamp',
            })
          }
        ]}>
          <IconAvatar
            icon={getAvatarIcon(user)}
            style={styles.AvatarImage}
          />
          {restStatuses}
        </Animated.View>
      </Animated.View>
    </AnimatedTouchableOpacity>
  )
}), () => true)
