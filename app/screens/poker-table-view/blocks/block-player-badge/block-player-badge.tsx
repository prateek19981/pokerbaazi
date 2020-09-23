import React, {
  Ref,
  forwardRef,
  memo,
  useImperativeHandle,
  useMemo,
  useState,
  useCallback,
  useRef,
} from 'react'
import { Animated, Image, InteractionManager, Text, Easing, TouchableOpacity } from 'react-native'
import {
  convertNumberToCommasKLC,
  useAnimatedValue,
  useRequestAnimationFrames,
  Device,
  AudioPlayer,
  isNumber,
} from '@utils'
import { styles } from './block-player-badge.styles'
import { AnimationPlayerBadgeProps, AnimatedPlayerBadgeRef } from './block-player-badge.props'

const divider = require('./assets/divider.png')

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getBudgeStyle = turn => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const DURATION_STATUS = 200
const DURATION_SHOW = 200
const DURATION_HIDE = 200
const DURATION_TURN_SHOW = 3000
const DURATION_TURN_HIDE = 200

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
}, {
  title: 'Extra Timer',
  value: 'extraTimer',
  black: true
}, {
  title: 'Disconnect Time',
  value: 'disconnectTime',
  black: true
}, {
  title: 'Waiting for Blind',
  value: 'waitingForBlind',
  black: true
}]

const PlayerBadge: React.FunctionComponent<any> = memo(props => {
  const {
    user,
    turns,
    onPress,
    visible,
    point,
    sitOut,
    visibleAll,
    seatId,
  } = props
  const userName = (user && user.userName) || ''
  const balance = (user && user.balance) || 0

  const anim = useMemo(() => {
    const isVisible = Animated.multiply(visibleAll, visible)

    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale: isVisible }])
    }
    const status = {
      opacity: sitOut.interpolate({
        inputRange: [0, 1],
        outputRange: [0.85, 0.5],
        extrapolate: 'clamp',
      })
    }
    const touchable = {
      opacity: isVisible,
      transform
    }
    return {
      touchable,
      transform,
      container,
      status,
    }
  }, [point.x, point.y, sitOut, visibleAll, visible])

  const badges = useMemo(() => turnsData.map(({ title, value, black }) => {
    const animatedValue = turns[value].interpolate({
      inputRange: [0, 0.1, 0.9, 1],
      outputRange: [0, 1, 1, 0],
    })
    return (
      <Animated.View
        key={value}
        style={[
          black ? styles.BudgeBlack : styles.LastTurnBudge,
          !black && getBudgeStyle(value),
          {
            opacity: animatedValue,
            transform: anim.transform.concat([{ scale: animatedValue }])
          }
        ]}
      >
        <Text style={black ? styles.BudgeBlackText : styles.LastTurnBadgeText}>{title}</Text>
      </Animated.View>
    )

  }), [anim.transform, turns])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])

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
          {convertNumberToCommasKLC(balance)}
        </Text>
      </Animated.View>
      { badges }
      <AnimatedTouchableOpacity
        activeOpacity={1}
        onPress={onPressHandler}
        style={[styles.Touchable, anim.touchable]}
      />
    </>
  )
})

export const BlockPlayerBadge: React.FunctionComponent<AnimationPlayerBadgeProps> = memo(forwardRef((props: AnimationPlayerBadgeProps, ref: Ref<AnimatedPlayerBadgeRef>) => {
  const {
    points,
    onPress,
    onInitAnimationStart,
    onInitAnimationEnd,
    onTurnAnimationStart,
    onTurnAnimationEnd,
    onStatusAnimationStart,
    onStatusAnimationEnd,
    onHideAnimationStart,
    onHideAnimationEnd,
    onShowAnimationStart,
    onShowAnimationEnd,
  } = props
  const [users, setUsers] = useState([])
  const animationRequests = useRequestAnimationFrames()
  const visibleAll = useAnimatedValue(0)
  const metadata = useMemo(() => points.playerBadges.map(point => {
    const visible = new Animated.Value(0)
    const sitOut = new Animated.Value(0)
    const turns = {
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
      extraTimer: new Animated.Value(0),
      disconnectTime: new Animated.Value(0),
      waitingForBlind: new Animated.Value(0),
    }
    return { point, visible, sitOut, turns, turn: 'none', status: 'none' }
  }), [points])

  const turn = (time, seatId, turn) => {
    const toValue = turn === 'fold' ? 0.8 : 1
    const meta = metadata[seatId]
    if (meta) {
      if (meta.turn === turn) {
        return
      }
      const current = meta.turns[turn]
      const prev = meta.turns[meta.turn]
      meta.turn = turn

      if (isNumber(time) && time < DURATION_TURN_SHOW) {
        onTurnAnimationStart && onTurnAnimationStart()
        if (time === 0) {
          switch (turn) {
            case 'call': { break }
            case 'fold': {
              AudioPlayer.playSound('fold').catch()
              break
            }
            case 'raise': { break }
            case 'check': {
              AudioPlayer.playSound('check').catch()
              break
            }
            case 'allin': { break }
          }
        }
        if (time > 0) {
          current && current.setValue(time / DURATION_TURN_SHOW)
          prev && prev.setValue(time / DURATION_TURN_HIDE)
        }
        const toggle = [
          current && Animated.timing(current, {
            toValue,
            duration: DURATION_TURN_SHOW - time,
            easing: Easing.linear,
            useNativeDriver: true
          }),
          prev && Animated.timing(prev, {
            toValue: 1,
            duration: DURATION_TURN_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear
          }),
        ]
        animationRequests.create('turn', () => {
          Animated.parallel(toggle).start(() => {
            prev !== undefined && prev.setValue(0)
            animationRequests.clear('turn')
            onTurnAnimationEnd && onTurnAnimationEnd()
          })
        })
      } else {
        current && current.setValue(1)
        prev && prev.setValue(0)
      }
    }
  }

  const status = (time, seatId, status) => {
    const meta = metadata[seatId]
    if (meta) {
      if (status === 'sitOut' || meta.status === 'sitOut') {
        onStatusAnimationStart && onStatusAnimationStart()
        const toValue = (status === 'sitOut' && 1) || (meta.status === 'sitOut' && 0)
        meta.status = status
        if (isNumber(time) && time < DURATION_STATUS) {
          animationRequests.create('status', () => {
            if (time > 0) {
              const passed = (time / DURATION_STATUS)
              const start = toValue > 0 ? passed : (1 - passed)
              meta.sitOut.setValue(start)
            }
            Animated.timing(meta.sitOut, {
              toValue,
              duration: DURATION_STATUS - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(() => {
              animationRequests.clear('status')
              onStatusAnimationEnd && onStatusAnimationEnd()
            })
          })
        } else {
          meta.sitOut.setValue(toValue)
        }
      }
    }
  }

  const hide = (time, seatId) => {
    const newUsers = [...users]
    const meta = metadata[seatId]
    if (meta) {
      turn(time, seatId, 'none')
      status(time, seatId, 'none')
      if (isNumber(time) && time < DURATION_HIDE) {
        onHideAnimationStart && onHideAnimationStart()
        animationRequests.create('hide', () => {
          const start = 1 - (time / DURATION_HIDE)
          time > 0 && meta.visible.setValue(start)
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: DURATION_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            newUsers[seatId] = undefined
            InteractionManager.runAfterInteractions(() => {
              setUsers(newUsers)
            })
            animationRequests.clear('hide')
            onHideAnimationEnd && onHideAnimationEnd()
          })
        })
      } else {
        meta.visible.setValue(0)
      }

    }
  }

  const show = (time, user) => {
    const newUsers = [...users]
    const meta = metadata[user.seatId]
    if (meta) {
      turn(time, user.seatId, user.caption)
      status(time, user.seatId, user.caption)
      newUsers[user.seatId] = user
      InteractionManager.runAfterInteractions(() => {
        setUsers(newUsers)
      })
      if (isNumber(time) && time < DURATION_SHOW) {
        animationRequests.create('show', () => {
          time > 0 && meta.visible.setValue(time / DURATION_SHOW)
          Animated.timing(meta.visible, {
            toValue: 1,
            duration: DURATION_SHOW - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            animationRequests.clear('show')
            onShowAnimationEnd && onShowAnimationEnd()
          })
        })
      } else {
        meta.visible.setValue(1)
      }
    }
  }

  const init = (time, userList = []) => {
    const newUsers = [...users]
    onInitAnimationStart && onInitAnimationStart()
    userList.forEach(user => {
      const meta = metadata[user.seatId]
      if (meta) {
        newUsers[user.seatId] = user
        turn(time, user.seatId, user.caption)
        status(time, user.seatId, user.caption)
        meta.visible.setValue(1)
      }
    })
    InteractionManager.runAfterInteractions(() => {
      setUsers(newUsers)
    })
    if (isNumber(time) && time < DURATION_SHOW) {
      onInitAnimationStart && onInitAnimationStart()
      time > 0 && visibleAll.setValue(time / DURATION_SHOW)
      animationRequests.create('init', () => {
        Animated.timing(visibleAll, {
          toValue: 1,
          duration: DURATION_SHOW - time,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => {
          animationRequests.clear('init')
          onInitAnimationEnd && onInitAnimationEnd()
        })
      })
    } else {
      visibleAll.setValue(1)
    }
  }

  const balance = (amounts = []) => {
    const newUser = [...users]
    amounts.forEach(({ seatId, balance }) => {
      if (newUser[seatId]) {
        newUser[seatId] = Object.assign({}, newUser[seatId], { balance })
      }
    })
    InteractionManager.runAfterInteractions(() => {
      setUsers(newUser)
    })
  }

  useImperativeHandle(ref, () => ({ hide, init, show, turn, status, balance }))

  return (
    <>
      {metadata.map((meta, key) => {
        const user = users[key]
        return (
          <PlayerBadge
            key={key}
            user={user}
            seatId={key}
            sitOut={meta.sitOut}
            turns={meta.turns}
            visible={meta.visible}
            visibleAll={visibleAll}
            point={meta.point}
            onPress={onPress}
          />
        )
      })}
    </>
  )

}), () => true)
