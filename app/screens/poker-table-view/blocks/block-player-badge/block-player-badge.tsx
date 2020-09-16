import React, {
  forwardRef,
  memo,
  Ref,
  Fragment,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Animated, GestureResponderEvent, Image, Text, TouchableOpacity } from 'react-native'
import { convertNumberToCommasKLC, Device } from '@utils'
import { timing } from './timing'
import { styles } from './block-player-badge.styles'

import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'

const divider = require('./assets/divider.png')

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
const isNumber = num => typeof num === 'number'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

interface UserInfo {
  userName: string
  betAmount: number
}

interface AnimatedPlayerBadgeRef {
  setUser: (time: number, seatId: number, userInfo: UserInfo) => void
  setStatus: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
  setTurn: (time: number, seatId: number, turn: 'call' | 'fold' | 'raise' | 'allin') => void
}
interface PlayerBadgeRef {
  setUser: (time: number, userInfo: UserInfo) => void
  setStatus: (time: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
  setTurn: (time: number, turn: 'call' | 'fold' | 'raise' | 'allin') => void
}

interface AnimationPlayerBadgeProps {
  ref: Ref<AnimatedPlayerBadgeRef>
  points: PlayerPoints,
  onPress?: (seatId: number) => void
}

interface PlayerBadgeProps {
  ref: Ref<PlayerBadgeRef>
  point: AnimatedPoint,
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
  title: 'Check',
  value: 'check',
}, {
  title: 'All in',
  value: 'allin',
}]

const PlayerBadge: React.FunctionComponent<any> = memo(props => {
  const {
    user,
    turns,
    onPress,
    value,
    point,
    sitOut,
  } = props
  const userName = (user && user.userName) || ''
  const betAmount = (user && user.betAmount) || 0

  const anim = useMemo(() => {
    const scale = value
    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale }])
    }
    const status = {
      opacity: sitOut.interpolate({
        inputRange: [0, 1],
        outputRange: [0.85, 0.5],
        extrapolate: 'clamp',
      })
    }
    const touchable = {
      opacity: value,
      transform
    }
    return {
      touchable,
      transform,
      container,
      status,
    }
  }, [point.x, point.y, sitOut, value])

  const badges = useMemo(() => turnsData.map(({ title, value }) => {
    const animatedValue = turns[value]
    return (
      <Animated.View
        key={value}
        style={[
          styles.LastTurnBudge,
          getBudgeStyle(value),
          {
            opacity: animatedValue,
            transform: anim.transform.concat([{ scale: animatedValue }])
          }
        ]}
      >
        <Text style={styles.LastTurnBadgeText}>{title}</Text>
      </Animated.View>
    )

  }), [])
  return (
    <>
      <Animated.View style={[styles.Container, anim.container]}/>
      <Animated.View style={[
        styles.Container,
        anim.container,
        styles.BadgeContainer,
        anim.status
      ]}>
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
      { badges }
      <AnimatedTouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        style={[styles.Touchable, anim.touchable]}
      />
    </>
  )
})

export const BlockPlayerBadge: React.FunctionComponent<AnimationPlayerBadgeProps> = memo(forwardRef((props: AnimationPlayerBadgeProps, ref: Ref<AnimatedPlayerBadgeRef>) => {
  const {
    points,
    onPress,
  } = props
  const [users, setUsers] = useState([])

  const metadate = useMemo(() => points.playerBadges.map(point => {
    const value = new Animated.Value(0)
    const sitOut = new Animated.Value(0)
    // Упростить !
    const turns = {
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
    }
    return { point, value, sitOut, turns, turn: 'none', status: 'none' }
  }), [points.playerBadges])

  // rename setUser -> show
  const setUser = (time, userList = []) => {
    const newUsers = [...users]
    const anims = []
    userList.forEach(user => {
      const meta = metadate[user.seatId]
      if (meta) {
        newUsers[user.seatId] = user
        const duration = 100
        anims.push(
          timing(meta.value, {
            time,
            toValue: 1,
            duration,
          })
        )
      }
    })
    setUsers(newUsers)
    requestAnimationFrame(() => {
      Animated.parallel(anims).start()
    })
  }

  // rename setTurn -> turn
  const setTurn = (time, seatId, turn) => {
    const duration = 200
    const meta = metadate[seatId]
    if (meta) {
      if (meta.turn === turn) {
        return
      }
      const current = meta.turns[turn]
      const prev = meta.turns[meta.turn]
      meta.turn = turn

      const animations = [
        current && timing(current, {
          time,
          toValue: 1,
          duration,
        }),
        prev && timing(prev, {
          time,
          toValue: 0,
          duration,
        })
      ]
      requestAnimationFrame(() => {
        Animated.parallel(animations).start()
      })

    }
  }

  const setStatus = (time, seatId, status) => {
    const duration = 200
    const meta = metadate[seatId]
    if (meta) {
      if (status === 'sitOut' || meta.status === 'sitOut') {
        const toValue = (status === 'sitOut' && 1) || (meta.status === 'sitOut' && 0)
        meta.status = status
        requestAnimationFrame(() => {
          timing(meta.sitOut, {
            time,
            toValue,
            duration,
          }).start()
        })
      }
    }
  }

  useImperativeHandle(ref, () => ({
    setUser,
    setTurn,
    setStatus,
  }))

  return (
    <>
      {metadate.map((meta, key) => {
        return (
          <PlayerBadge
            key={key}
            user={users[key]}
            sitOut={meta.sitOut}
            turns={meta.turns}
            value={meta.value}
            point={meta.point}
          />
        )
      })}
    </>
  )

}), () => true)
