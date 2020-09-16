import React, {
  forwardRef,
  memo,
  Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Animated, GestureResponderEvent, Image, Text, TouchableOpacity } from 'react-native'
import { convertNumberToCommasKLC, Device } from '@utils'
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
  points: PlayerPoints
  onPress?: (seatId: number) => void
}

interface PlayerBadgeProps {
  ref: Ref<PlayerBadgeRef>
  point: AnimatedPoint
  onPress?: (event: GestureResponderEvent) => void
}

const getBudgeStyle = turn => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const turnsData = [
  {
    title: 'Call',
    value: 'call',
  },
  {
    title: 'Fold',
    value: 'fold',
  },
  {
    title: 'Raise',
    value: 'raise',
  },
  {
    title: 'Check',
    value: 'check',
  },
  {
    title: 'All in',
    value: 'allin',
  },
]

const PlayerBadge: React.FunctionComponent<PlayerBadgeProps> = memo(
  forwardRef((props: PlayerBadgeProps, ref: Ref<PlayerBadgeRef>) => {
    const { point, onPress } = props

    const { x, y } = point
    const [user, setUser] = useState(null)

    const self = useRef({
      value: new Animated.Value(0),
      time: 0,
      prevStatus: 'none',
      prevTurn: 'none',
    }).current

    const statuses = useRef({
      sitOut: new Animated.Value(0),
      disconnected: new Animated.Value(0),
      WaitForBB: new Animated.Value(0),
      fold: new Animated.Value(0),
    }).current

    const setStatus = useCallback(
      (time, newStatus) => {
        if (self.prevStatus === newStatus) {
          return
        }

        const statusValue = statuses[newStatus]
        const prevStatusValue = statuses[self.prevStatus]

        self.prevStatus = newStatus

        if (isNumber(time)) {
          const duration = time < 200 ? 200 - time : 0
          const animations = []

          if (statusValue) {
            animations.push(
              Animated.timing(statusValue, {
                toValue: 1,
                duration,
                useNativeDriver: true,
              }),
            )
          }

          if (prevStatusValue) {
            animations.push(
              Animated.timing(prevStatusValue, {
                toValue: 0,
                duration,
                useNativeDriver: true,
              }),
            )
          }

          Animated.parallel(animations).start()
        } else {
          statusValue.setValue(1)
          if (prevStatusValue) {
            prevStatusValue.setValue(0)
          }
        }
      },
      [self, statuses],
    )

    const turns = useRef({
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
    }).current

    const toggleUser = useCallback(
      newUser => {
        const toValue = newUser ? 1 : 0

        const removeUser = () => {
          if (!newUser) {
            setUser(newUser)
          }
        }

        if (isNumber(self.time)) {
          const duration = self.time < 100 ? 100 - self.time : 0

          Animated.timing(self.value, {
            toValue,
            duration,
            useNativeDriver: true,
          }).start(removeUser)
        } else {
          self.value.setValue(toValue)
          removeUser()
        }
        self.time = 0
      },
      [self],
    )

    const setTurn = useCallback(
      (time, newTurn) => {
        if (self.prevTurn === newTurn) {
          return
        }

        const turnValue = turns[newTurn]
        const prevTurnValue = turns[self.prevTurn]

        self.prevTurn = newTurn

        if (isNumber(time)) {
          const duration = time < 200 ? 200 - time : 0
          const animations = []

          if (turnValue) {
            animations.push(
              Animated.timing(turnValue, {
                toValue: 1,
                duration,
                useNativeDriver: true,
              }),
            )
          }

          if (prevTurnValue) {
            animations.push(
              Animated.timing(prevTurnValue, {
                toValue: 0,
                duration,
                useNativeDriver: true,
              }),
            )
          }

          Animated.parallel(animations).start()
        } else {
          turnValue.setValue(1)
          if (prevTurnValue) {
            prevTurnValue.setValue(0)
          }
        }
      },
      [self, turns],
    )

    const onChangeUser = useCallback(
      (time, newUser) => {
        self.time = time

        if (!newUser) {
          toggleUser(newUser)
        } else {
          setUser(newUser)
        }
      },
      [self, toggleUser],
    )

    useEffect(() => {
      if (user) {
        toggleUser(user)
      }
    }, [toggleUser, user])

    useImperativeHandle(ref, () => ({
      setUser: onChangeUser,
      setTurn,
      setStatus,
    }))

    const userName = (user && user.userName) || ''
    const balance = (user && user.balance) || 0

    const anim = useMemo(() => {
      const transform = [{ translateX: x }, { translateY: y }, { scale: self.value }]

      return {
        transform: { transform },
        sitOutOpacity: {
          opacity: statuses.sitOut.interpolate({
            inputRange: [0, 1],
            outputRange: [0.85, 0.5],
            extrapolate: 'clamp',
          }),
        },
      }
    }, [self.value, statuses.sitOut, x, y])

    const badges = useMemo(
      () =>
        turnsData.map(({ title, value }) => {
          const animatedValue = turns[value]

          return (
            <Animated.View
              key={value}
              style={[
                styles.LastTurnBudge,
                getBudgeStyle(value),
                { opacity: animatedValue, transform: [...anim.transform.transform, { scale: animatedValue }] },
              ]}
            >
              <Text style={styles.LastTurnBadgeText}>{title}</Text>
            </Animated.View>
          )
        }),
      [anim.transform.transform, turns],
    )

    return (
      <>
        <Animated.View style={[styles.Container, anim.transform]} />
        <Animated.View style={[styles.Container, anim.transform, styles.BadgeContainer, anim.sitOutOpacity]}>
          <Text ellipsizeMode={'tail'} numberOfLines={1} style={styles.BadgeTitle}>
            {userName}
          </Text>
          <Image source={divider} defaultSource={Device.isIOS ? divider : null} style={styles.Divider} />
          <Text style={styles.BadgeMoney}>{convertNumberToCommasKLC(balance)}</Text>
        </Animated.View>
        {badges}
        <AnimatedTouchableOpacity
          activeOpacity={1}
          onPress={onPress}
          style={[styles.Touchable, anim.transform, { opacity: self.value }]}
        />
      </>
    )
  }),
)

export const BlockPlayerBadge: React.FunctionComponent<AnimationPlayerBadgeProps> = memo(
  forwardRef((props: AnimationPlayerBadgeProps, ref: Ref<AnimatedPlayerBadgeRef>) => {
    const { points, onPress } = props
    const badgesRef = useRef([])
    const setRef = (ref, key) => {
      badgesRef.current[key] = ref
    }

    const setUser = (time, seatId, user) => {
      badgesRef.current[seatId] && badgesRef.current[seatId].setUser(time, user)
    }

    const setTurn = (time, seatId, turn) => {
      badgesRef.current[seatId] && badgesRef.current[seatId].setTurn(time, turn)
    }

    const setStatus = (time, seatId, status) => {
      badgesRef.current[seatId] && badgesRef.current[seatId].setStatus(time, status)
    }

    useImperativeHandle(ref, () => ({
      setUser,
      setTurn,
      setStatus,
    }))

    return (
      <>
        {points.playerBadges.map((point, key) => (
          <PlayerBadge key={key} ref={ref => setRef(ref, key)} point={point} onPress={() => onPress && onPress(key)} />
        ))}
      </>
    )
  }),
  () => true,
)
