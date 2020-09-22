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
import { Animated, Image, Text, Easing, TouchableOpacity } from 'react-native'
import {
  convertNumberToCommasKLC,
  timingAnimation,
  useAnimatedValue,
  useRequestAnimationFrames,
  Device,
  AudioPlayer,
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
  const metadate = useMemo(() => points.playerBadges.map(point => {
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
    const meta = metadate[seatId]
    if (meta) {
      if (meta.turn === turn) {
        return
      }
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
      onTurnAnimationStart && onTurnAnimationStart()
      const current = meta.turns[turn]
      const prev = meta.turns[meta.turn]
      meta.turn = turn
      const animations = [
        current !== undefined && timingAnimation(current, {
          time,
          toValue,
          duration: 3000,
          easing: Easing.linear,
        }),
        prev !== undefined && timingAnimation(prev, {
          time,
          duration: 200,
          easing: Easing.linear,
        })
      ]
      animationRequests.create('turn', () => {
        Animated.parallel(animations).start(() => {
          prev !== undefined && prev.setValue(0)
          animationRequests.clear('turn')
          onTurnAnimationEnd && onTurnAnimationEnd()
        })
      })
    }
  }

  const status = (time, seatId, status) => {
    const meta = metadate[seatId]
    if (meta) {
      if (status === 'sitOut' || meta.status === 'sitOut') {
        onStatusAnimationStart && onStatusAnimationStart()
        const toValue = (status === 'sitOut' && 1) || (meta.status === 'sitOut' && 0)
        meta.status = status
        animationRequests.create('status', () => {
          timingAnimation(meta.sitOut, {
            time,
            toValue,
            duration: 200,
          }).start(() => {
            animationRequests.clear('status')
            onStatusAnimationEnd && onStatusAnimationEnd()
          })
        })
      }
    }
  }

  const hide = (time, seatId) => {
    const newUsers = [...users]
    const meta = metadate[seatId]
    if (meta) {
      turn(time, seatId, 'none')
      status(time, seatId, 'none')
      onHideAnimationStart && onHideAnimationStart()
      animationRequests.create('hide', () => {
        timingAnimation(meta.visible, {
          time,
          toValue: 0,
          duration: 200,
        }).start(() => {
          newUsers[seatId] = undefined
          setUsers(newUsers)
          animationRequests.clear('hide')
          onHideAnimationEnd && onHideAnimationEnd()
        })
      })
    }
  }

  const show = (time, user) => {
    const newUsers = [...users]
    const meta = metadate[user.seatId]
    if (meta) {
      turn(time, user.seatId, user.caption)
      status(time, user.seatId, user.caption)
      onShowAnimationStart && onShowAnimationStart()
      newUsers[user.seatId] = user
      setUsers(newUsers)
      animationRequests.create('show', () => {
        timingAnimation(meta.visible, {
          time,
          toValue: 1,
          duration: 200,
        }).start(() => {
          animationRequests.clear('show')
          onShowAnimationEnd && onShowAnimationEnd()
        })
      })
    }
  }

  const init = (time, userList = []) => {
    const newUsers = [...users]
    onInitAnimationStart && onInitAnimationStart()
    userList.forEach(user => {
      const meta = metadate[user.seatId]
      if (meta) {
        newUsers[user.seatId] = user
        turn(time, user.seatId, user.caption)
        status(time, user.seatId, user.caption)
        meta.visible.setValue(1)
      }
    })
    setUsers(newUsers)
    animationRequests.create('init', () => {
      timingAnimation(visibleAll, {
        time,
        toValue: 1,
        duration: 200
      }).start(() => {
        animationRequests.clear('init')
        onInitAnimationEnd && onInitAnimationEnd()
      })
    })
  }

  const balance = (amounts = []) => {
    const newUser = [...users]
    amounts.forEach(({ seatId, balance }) => {
      if (newUser[seatId]) {
        newUser[seatId] = Object.assign({}, newUser[seatId], { balance })
      }
    })
    setUsers(newUser)
  }

  useImperativeHandle(ref, () => ({ hide, init, show, turn, status, balance }))

  return (
    <>
      {metadate.map((meta, key) => {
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
