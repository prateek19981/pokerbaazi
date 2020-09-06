import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo } from 'react'
import { Animated, GestureResponderEvent, Image, Text, TouchableOpacity, View } from 'react-native'

import { convertNumberToCommasKLC, Device } from '@utils'

import { styles } from './animation-player-badge.styles'
import { useUser } from './use-user'
import { useTurns } from './use-turns'
import { useStatus } from './use-status'
import { PlayerPoints } from '../../import/get-player-points'
const divider = require('./assets/divider.png')

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

interface UserInfo{
  userName: string
  betAmount: number
}

interface PlayerBadgeRef{
  setUser: (time: number, userInfo: UserInfo) => void
  setStatus: (time: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
  setTurn: (time: number, turn: 'call' | 'fold' | 'raise' | 'allin') => void
}

interface Props {
  ref: Ref<PlayerBadgeRef>
  seatId: number,
  points: PlayerPoints,
  onPress?: (event: GestureResponderEvent) => void
}

const getBudgeStyle = (turn) => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const turnsData = [{
  title: 'Call',
  value: 'call',
}, {
  title: 'Fold',
  value: 'fold',
}, {
  title: 'Raise',
  value: 'raise',
}, {
  title: 'All in',
  value: 'allin',
}]

export const AnimatedPlayerBadge: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref: Ref<PlayerBadgeRef>) => {
  const {
    points,
    seatId,
    onPress,
  } = props

  const { x, y } = points.playerBadges[seatId]

  const { user, setUser, animatedMount } = useUser()
  const { turns, setTurn } = useTurns()
  const { statuses, setStatus } = useStatus()

  useImperativeHandle(ref, () => ({
    setUser,
    setTurn,
    setStatus
  }))

  const userName = (user && user.userName) || undefined
  const betAmount = (user && user.betAmount) || undefined

  const transform = useMemo(() => ({
    transform: [{ translateX: x }, { translateY: y }, { scale: animatedMount }]
  }), [animatedMount, x, y])

  const badges = useMemo(() => (
    <View style={styles.BadgeWrapper}>
      {turnsData.map(({ title, value }) => {
        const animatedValue = turns[value]

        return (
          <Animated.View
            key={value}
            style={[
              styles.LastTurnBudge,
              getBudgeStyle(value),
              { opacity: animatedValue, transform: [{ scale: animatedValue }] }
            ]}
          >
            <Text style={styles.LastTurnBadgeText}>{title}</Text>
          </Animated.View>
        )
      })}
    </View>
  ), [turns])

  const sitOutOpacity = {
    opacity: statuses.sitOut.interpolate({
      inputRange: [0, 1],
      outputRange: [0.85, 0.5],
      extrapolate: 'clamp',
    })
  }

  return (
    <AnimatedTouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      style={[
        styles.Container,
        transform,
        { opacity: animatedMount }
      ]}
    >
      <Animated.View style={[styles.BadgeContainer, sitOutOpacity]}>
        <Text
          ellipsizeMode={'tail'}
          numberOfLines={1}
          style={styles.BadgeTitle}
        >
          {userName}
        </Text>
        <Image
          source={divider}
          defaultSource={Device.isIOS ? divider : null}
          style={styles.Divider}
        />
        <Text style={styles.BadgeMoney}>
          {convertNumberToCommasKLC(betAmount)}
        </Text>
      </Animated.View>
      {badges}
    </AnimatedTouchableOpacity>
  )
}), () => true)
