import React, { useEffect, forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, Image, InteractionManager, Text, TextInput, TouchableOpacity } from 'react-native'
import { convertNumberToCommasKLC, Device, isNumber } from '@utils'

import { styles } from './block-player-badge.styles'
import { AnimatedPlayerBadgeRef, AnimationPlayerBadgeProps } from './block-player-badge.props'

const divider = require('./assets/divider.png')

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getBadgeStyle = (turn) => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const getBalance = (stake, useBigBlindFormat, bigBlind) => {
  if (stake) {
    if (useBigBlindFormat) {
      return convertNumberToCommasKLC(Math.round(stake / bigBlind)) + 'BB'
    } else {
      return convertNumberToCommasKLC(stake)
    }
  } else {
    return '0'
  }
}

const useRequestAnimationFrames = () => {
  const requests = useRef({}).current

  useEffect(() => {
    return () => {
      const arrRequests = Object.keys(requests)

      if (arrRequests.length) {
        arrRequests.forEach(key => {
          cancelAnimationFrame(requests[key])
        })
      }
    }
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
  }, [])

  return {
    clear,
    create,
  }
}

const labels = [{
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
  title: 'Straddle',
  value: 'straddle',
}, {
  title: 'Waiting for Blinds',
  value: 'waitingForBlinds',
  black: true
}, {
  title: 'Extra Timer',
  value: 'extraTime',
  black: true
}, {
  title: 'Disconnect Time',
  value: 'disconnectedTime',
  black: true
}, {
  title: 'Waiting For Rebuy',
  value: 'waitingForRebuy',
  black: true
}, {
  title: 'Muck',
  value: 'muck',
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
const invert = animatedValue =>
  animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

const PlayerBadge: React.FunctionComponent<any> = memo(props => {
  const {
    status,
    onPress,
    point,
    seatId,
    visible,
    visibleAll,
    visibleAction,
    nameRef,
    balanceRef
  } = props

  const anim = useMemo(() => {
    const isVisible = and(visibleAll, visible, invert(status.reserved))
    const isVisibleAction = and(isVisible, visibleAction)

    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale: isVisible }])
    }
    const touchable = {
      opacity: isVisible,
      transform
    }
    return {
      isVisible,
      isVisibleAction,
      touchable,
      transform,
      container,
      badge: {
        opacity: and(isVisible, or(status.sitOut, status.waitingForBlinds, status.fold)).interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.5],
          extrapolate: 'clamp',
        })
      },
    }
  }, [point.x, point.y, visibleAll, visible])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])
  const labelsComponents = useMemo(() => labels.map(({ title, value, black }) => {
    const animatedValue = and(black ? anim.isVisible : anim.isVisibleAction, status[value])
      .interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
      })
    return (
      <Animated.View
        key={value}
        style={[
          black ? styles.BadgeBlack : styles.LastTurnBadge,
          !black && getBadgeStyle(value),
          {
            opacity: animatedValue,
            transform: anim.transform.concat([{ scale: animatedValue }])
          }
        ]}
      >
        <Text style={black ? styles.BadgeBlackText : styles.LastTurnBadgeText}>{title}</Text>
      </Animated.View>
    )

  }), [anim.transform, status])

  return (
    <>
      <Animated.View style={[styles.Container, anim.container]}/>
      <Animated.View style={[
        styles.Container,
        anim.container,
        styles.BadgeContainer,
        anim.badge
      ]}>
        <TextInput ref={nameRef} numberOfLines={1} style={styles.BadgeTitle} editable={false} underlineColorAndroid={null}/>
        <Image
          source={divider}
          defaultSource={Device.isIOS ? divider : null}
          style={styles.Divider}
        />
        <TextInput ref={balanceRef} style={styles.BadgeMoney} editable={false} underlineColorAndroid={null}/>
      </Animated.View>
      { labelsComponents }
      <AnimatedTouchableOpacity
        activeOpacity={1}
        onPress={onPressHandler}
        style={[styles.Touchable, anim.touchable]}
      />
    </>
  )
})

const useAfterInteractions = () => {
  const tasks = useRef([]).current
  useEffect(() => () => tasks.forEach(task => task.cancel()), [])
  return useCallback(cb => tasks.push(InteractionManager.runAfterInteractions(cb)), [])
}

export const BlockPlayerBadge: React.FunctionComponent<AnimationPlayerBadgeProps> = memo(forwardRef((props: AnimationPlayerBadgeProps, ref: Ref<AnimatedPlayerBadgeRef>) => {
  const {
    points,
    onPress,
    duration,
    onInitAnimationStart,
    onInitAnimationEnd,
    onStatusAnimationStart,
    onStatusAnimationEnd,
    onHideAnimationStart,
    onHideAnimationEnd,
    onShowAnimationStart,
    onShowAnimationEnd,
  } = props
  const [users, setUsers] = useState([])
  const animationRequests = useRequestAnimationFrames()
  const visibleAll = useRef(new Animated.Value(0)).current
  const visibleAction = useRef(new Animated.Value(0)).current
  const cleanAnimated = useRef(null)
  const createAfterInteractions = useAfterInteractions()
  const metadata = useMemo(() => points.playerBadges.map(point => {
    const visible = new Animated.Value(0)
    const statusAnimated = null
    const status = {
      sitOut: new Animated.Value(0),
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
      extraTime: new Animated.Value(0),
      disconnectedTime: new Animated.Value(0),
      waitingForBlinds: new Animated.Value(0),
      reserved: new Animated.Value(0),
      waitingForRebuy: new Animated.Value(0),
      muck: new Animated.Value(0),
      straddle: new Animated.Value(0),
    }
    const nameRef = { current: null }
    const balanceRef = { current: null }

    const setName = (name?: string) => {
      nameRef.current && nameRef.current.setNativeProps({ text: `${name || ''}` })
    }
    const setBalance = (balance?: string) => {
      balanceRef.current && balanceRef.current.setNativeProps({ text: `${balance || '0'}` })
    }

    return { statusAnimated, point, visible, statusName: 'none', status, nameRef, balanceRef, setName, setBalance }
  }), [points])

  const turns = ['call', 'fold', 'raise', 'allin', 'check', 'straddle']
  const status = (time = 0, seatId, statusName, previous = true) => {
    visibleAction.setValue(1)

    previous && turns.includes(statusName) && metadata.forEach((meta, id) => {
      if (['call', 'raise', 'check', 'straddle'].includes(meta.statusName)) {
        status(time, id, 'none', false)
      }
    })

    const meta = metadata[seatId]
    if (!meta || meta.statusName === statusName) {
      return
    }

    const current = meta.status[statusName]
    const prev = meta.status[meta.statusName]

    if (isNumber(time) && time < duration.PLAYER_BADGE_HIDE) {
      onStatusAnimationStart && onStatusAnimationStart()
      animationRequests.create('status', () => {
        if (meta.statusAnimated) {
          meta.statusAnimated.stop()
        }
        if (cleanAnimated.current) {
          cleanAnimated.current.stop()
        }
        meta.statusName = statusName
        if (time > 0) {
          current && current.setValue(time / duration.PLAYER_BADGE_HIDE)
          prev && prev.setValue(1 - (time / duration.PLAYER_BADGE_SHOW))
        }

        const toggle = [
          current && Animated.timing(current, {
            toValue: 1,
            duration: duration.PLAYER_BADGE_HIDE - time,
            easing: Easing.linear,
            useNativeDriver: true
          }),
          prev && Animated.timing(prev, {
            toValue: 0,
            duration: duration.PLAYER_BADGE_SHOW - time,
            useNativeDriver: true,
            easing: Easing.linear
          }),
        ]

        meta.statusAnimated = Animated.parallel(toggle)
        meta.statusAnimated.start(() => {
          meta.statusAnimated = null
          animationRequests.clear('status')
          onStatusAnimationEnd && onStatusAnimationEnd()
        })
      })
    } else {
      current && current.setValue(1)
      prev && prev.setValue(0)
      meta.statusName = statusName
    }
  }

  const cleanStatus = () => {
    metadata.forEach((meta) => {
      turns.forEach(value => {
        const status = meta.status[value]
        status && status.setValue(0)
      })

      if (turns.includes(meta.statusName)) {
        meta.statusName = 'none'
      }

    })
  }

  const clean = (time = 0) => {

    if (isNumber(time) && time < duration.PLAYER_BADGE_CLEAN) {
      animationRequests.create('hide', () => {
        const start = 1 - (time / duration.PLAYER_BADGE_CLEAN)
        time > 0 && visibleAction.setValue(start)
        cleanAnimated.current = Animated.timing(visibleAction, {
          toValue: 0,
          duration: duration.PLAYER_BADGE_CLEAN - time,
          useNativeDriver: true,
          easing: Easing.linear,
        })
        cleanAnimated.current.start(() => {
          cleanStatus()
          cleanAnimated.current = null
          animationRequests.clear('clean')
          onHideAnimationEnd && onHideAnimationEnd()
        })
      })
    } else {
      cleanStatus()
    }
  }

  const hide = (time = 0, seatId) => {
    const meta = metadata[seatId]
    if (meta) {
      const update = () => {
        meta.nameRef.current && meta.nameRef.current.setNativeProps('')
        meta.balanceRef.current && meta.balanceRef.current.setNativeProps('0')
      }
      if (isNumber(time) && time < duration.PLAYER_BADGE_HIDE) {
        onHideAnimationStart && onHideAnimationStart()
        animationRequests.create('hide', () => {
          const start = 1 - (time / duration.PLAYER_BADGE_HIDE)
          time > 0 && meta.visible.setValue(start)
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: duration.PLAYER_BADGE_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            update()
            animationRequests.clear('hide')
            onHideAnimationEnd && onHideAnimationEnd()
          })
        })
      } else {
        meta.visible.setValue(0)
        update()
      }

    }
  }

  const show = (time = 0, user, useBigBlindFormat, bigBlind) => {
    const meta = metadata[user.seatId]
    if (meta) {
      status(time, user.seatId, user.state)
      meta.setName(user.username)
      meta.setBalance(getBalance(user.stake, useBigBlindFormat, bigBlind))

      if (isNumber(time) && time < duration.PLAYER_BADGE_SHOW) {
        onShowAnimationStart && onShowAnimationStart()
        animationRequests.create('show', () => {
          time > 0 && meta.visible.setValue(time / duration.PLAYER_BADGE_SHOW)
          Animated.timing(meta.visible, {
            toValue: 1,
            duration: duration.PLAYER_BADGE_SHOW - time,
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

  const init = (time = 0, userList = [], useBigBlindFormat, bigBlind) => {
    userList.forEach(user => {
      const meta = metadata[user.seatId]
      if (meta) {
        meta.setName(user.username)
        meta.setBalance(getBalance(user.stake, useBigBlindFormat, bigBlind))
        status(null, user.seatId, user.state)
        meta.visible.setValue(1)
      }
    })

    if (isNumber(time) && time < duration.PLAYER_BADGE_INIT) {
      onInitAnimationStart && onInitAnimationStart()
      time > 0 && visibleAll.setValue(time / duration.PLAYER_BADGE_INIT)
      animationRequests.create('init', () => {
        Animated.timing(visibleAll, {
          toValue: 1,
          duration: duration.PLAYER_BADGE_INIT - time,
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

  const balance = (amounts = [], useBigBlindFormat, bigBlind) => {
    amounts.forEach(({ seatId, balance }) => {
      const meta = metadata[seatId]
      meta && meta.setBalance(getBalance(balance, useBigBlindFormat, bigBlind))
    })
  }

  const formatBalance = (useBigBlindFormat, bigBlind) => {
    const newUser = [...users]
    users.forEach(({ seatId, balance }) => {
      if (seatId && newUser[seatId]) {
        newUser[seatId] = Object.assign({}, newUser[seatId], { balance, useBigBlindFormat, bigBlind })
      }
    })
    createAfterInteractions(() => {
      setUsers(newUser)
    })
  }

  useImperativeHandle(ref, () => ({ hide, init, show, status, balance, clean, formatBalance }))

  return (
    <>
      {metadata.map((meta, key) => {

        return (
          <PlayerBadge
            key={key}
            seatId={key}
            status={meta.status}
            visible={meta.visible}
            visibleAll={visibleAll}
            visibleAction={visibleAction}
            nameRef={meta.nameRef}
            balanceRef={meta.balanceRef}
            point={meta.point}
            onPress={onPress}
          />
        )
      })}
    </>
  )

}), () => true)
