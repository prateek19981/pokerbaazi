import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, Image, InteractionManager, Text, TouchableOpacity } from 'react-native'
import { convertNumberToCommasKLC, Device, isNumber, useAnimatedValue, useRequestAnimationFrames } from '@utils'

import { styles } from './block-player-badge.styles'
import { AnimatedPlayerBadgeRef, AnimationPlayerBadgeProps } from './block-player-badge.props'

const divider = require('./assets/divider.png')

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getBudgeStyle = turn => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const getBalance = user => {
  if (user && user.balance) {
    if (user.isSelectedBB) {
      return convertNumberToCommasKLC(Math.round(user.balance / user.bigBlind)) + 'BB'
    } else {
      return convertNumberToCommasKLC(user.balance)
    }
  } else {
    return 0
  }
}

const DURATION_STATUS = 150
const DURATION_SHOW = 150
const DURATION_HIDE = 150
const DURATION_TURN_SHOW = 200
const DURATION_TURN_HIDE = 200
const DURATION_CLEAN = 150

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
  value: 'extraTime',
  black: true
}, {
  title: 'Disconnect Time',
  value: 'disconnected',
  black: true
}, {
  title: 'Waiting for Blind',
  value: 'WaitForBB',
  black: true
}]

const or = (...args) => args.reduce((prev, c) => (prev ? Animated.add(prev, c) : c), null).interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
})
const and = (...args) => args.reduce((prev, c) => (prev ? Animated.multiply(prev, c) : c), null).interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
})

const compliant = (a, b) => Animated.subtract(a, b).interpolate({
  inputRange: [-1, 0, 1],
  outputRange: [0, 1, 0],
  extrapolate: 'clamp',
})

const PlayerBadge: React.FunctionComponent<any> = memo(props => {
  const {
    user,
    turns,
    onPress,
    point,
    sitOut,
    seatId,
    visible,
    visibleAll,
    visibleAction,
  } = props
  const userName = (user && user.userName) || ''
  // const balance = (user && user.balance) || 0

  // console.log(userName)

  const anim = useMemo(() => {
    const isVisible = Animated.multiply(visibleAll, visible)
    const isVisibleAction = Animated.multiply(isVisible, visibleAction)

    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale: isVisible }])
    }

    const status = {
      opacity: and(isVisibleAction, or(sitOut, turns.fold)).interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.5],
        extrapolate: 'clamp',
      })
    }
    const touchable = {
      opacity: isVisible,
      transform
    }
    return {
      isVisibleAction,
      touchable,
      transform,
      container,
      status,
    }
  }, [point.x, point.y, sitOut, visibleAll, visible])

  const badges = useMemo(() => turnsData.map(({ title, value, black }) => {

    const animatedValue = Animated.multiply(anim.isVisibleAction, turns[value]).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    })
    return (
      <Animated.View
        key={value}
        style={[
          black ? styles.BadgeBlack : styles.LastTurnBadge,
          !black && getBudgeStyle(value),
          {
            opacity: animatedValue,
            transform: anim.transform.concat([{ scale: animatedValue }])
          }
        ]}
      >
        <Text style={black ? styles.BadgeBlackText : styles.LastTurnBadgeText}>{title}</Text>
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
          {getBalance(user)}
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
const uniq = (a, key) => {
  const seen = {}
  return a.filter(function(item) {
    const target = item[key]
    return Object.prototype.hasOwnProperty.call(seen, target) ? false : (seen[target] = true)
  })
}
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
  const visibleAction = useAnimatedValue(0)
  const prevSeatId = useRef(null)

  const metadata = useMemo(() => points.playerBadges.map(point => {
    const visible = new Animated.Value(0)
    const sitOut = new Animated.Value(0)

    const turns = {
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
      extraTime: new Animated.Value(0),
      disconnected: new Animated.Value(0),
      WaitForBB: new Animated.Value(0),
    }
    return { point, visible, sitOut, turns, turn: 'none', status: 'none' }
  }), [points])

  const status = (time, seatId, status) => {
    const meta = metadata[seatId]
    if (meta) {
      if (status === 'Reserved' || meta.status === 'Reserved') {
        const toValue = (status === 'Reserved' && 0) || (meta.status === 'Reserved' && 1)
        meta.status = status
        if (time < DURATION_SHOW) {
          onShowAnimationStart && onShowAnimationStart()
          animationRequests.create('status', () => {
            time > 0 && meta.visible.setValue(time / DURATION_SHOW)
            Animated.timing(meta.visible, {
              toValue,
              duration: DURATION_SHOW - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(() => {
              animationRequests.clear('status')
              onShowAnimationEnd && onShowAnimationEnd()
            })
          })
        } else {
          meta.visible.setValue(1)
        }
      }
      if (status === 'sitOut' || meta.status === 'sitOut') {
        onStatusAnimationStart && onStatusAnimationStart()
        const toValue = (status === 'sitOut' && 1) || (meta.status === 'sitOut' && 0)
        meta.status = status
        if (time < DURATION_STATUS) {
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

  const turn = (time, seatId, turn, previous = true) => {
    const meta = metadata[seatId]
    console.log(seatId)
    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    previous && turnHide(time, seatId)

    if (meta) {
      if (meta.turn === turn) {
        return
      }
      const current = meta.turns[turn]
      const prev = meta.turns[meta.turn]
      meta.turn = turn

      if (time < DURATION_TURN_SHOW) {
        onTurnAnimationStart && onTurnAnimationStart()
        if (time > 0) {
          current && current.setValue(time / DURATION_TURN_SHOW)
          prev && prev.setValue(time / DURATION_TURN_HIDE)
        }
        const toggle = [
          current && Animated.timing(current, {
            toValue: 1,
            duration: DURATION_TURN_SHOW - time,
            easing: Easing.linear,
            useNativeDriver: true
          }),
          prev && Animated.timing(prev, {
            toValue: 0,
            duration: DURATION_TURN_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear
          }),
        ]
        animationRequests.create('turn', () => {
          Animated.parallel(toggle).start(() => {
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
  const turnHide = (time, seatId) => {
    const prevSeat = metadata[prevSeatId.current]
    if (prevSeat &&
      seatId !== prevSeatId.current &&
      prevSeat.turn !== 'allin' &&
      prevSeat.turn !== 'fold') {
      turn(time, prevSeatId.current, 'none', false)
    }
    prevSeatId.current = seatId
  }
  const resetAction = () => {
    metadata.forEach((_, seatId) => {
      turn(null, seatId, 'none')
      status(null, seatId, 'none')
    })
  }

  const clean = (time) => {
    if (time < DURATION_CLEAN) {
      animationRequests.create('hide', () => {
        const start = 1 - (time / DURATION_CLEAN)
        time > 0 && visibleAction.setValue(start)
        Animated.timing(visibleAction, {
          toValue: 0,
          duration: DURATION_CLEAN - time,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => {
          resetAction()
          animationRequests.clear('clean')
          onHideAnimationEnd && onHideAnimationEnd()
        })
      })
    } else {
      resetAction()
    }
  }

  const hide = (time, seatId) => {
    const newUsers = [...users]
    const meta = metadata[seatId]
    if (meta) {
      if (time < DURATION_HIDE) {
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
      if (time < DURATION_SHOW) {
        onShowAnimationStart && onShowAnimationStart()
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

  const init = (time, userList = [], isSelectedBB, bigBlind) => {
    const newUsers = [...users]
    visibleAction.setValue(1)
    userList.forEach(user => {
      const meta = metadata[user.seatId]
      if (meta) {
        newUsers[user.seatId] = { ...user, isSelectedBB, bigBlind }
        turn(null, user.seatId, user.caption)
        status(null, user.seatId, user.caption)
        meta.visible.setValue(1)
      }
    })
    InteractionManager.runAfterInteractions(() => {
      setUsers(newUsers)
    })
    if (time < DURATION_SHOW) {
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

  const balance = (amounts = [], isSelectedBB, bigBlind) => {
    const newUser = [...users]
    amounts.forEach(({ seatId, balance }) => {
      if (newUser[seatId]) {
        newUser[seatId] = Object.assign({}, newUser[seatId], { balance, isSelectedBB, bigBlind })
      }
    })
    InteractionManager.runAfterInteractions(() => {
      setUsers(newUser)
    })
  }

  const formatBalance = (isSelectedBB, bigBlind) => {
    const newUser = [...users]
    users.forEach(({ seatId, balance }) => {
      if (seatId && newUser[seatId]) {
        newUser[seatId] = Object.assign({}, newUser[seatId], { balance, isSelectedBB, bigBlind })
      }
    })
    InteractionManager.runAfterInteractions(() => {
      setUsers(newUser)
    })
  }

  useImperativeHandle(ref, () => ({ hide, init, show, turn, status, balance, clean, formatBalance }))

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
            visibleAction={visibleAction}
            point={meta.point}
            onPress={onPress}
          />
        )
      })}
    </>
  )

}), () => true)
