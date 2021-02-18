import React, { useEffect, forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Device, isNumber, images } from '@utils'

import { styles } from './block-player-badge.styles'
import { AnimatedPlayerBadgeRef, AnimationPlayerBadgeProps } from './block-player-badge.props'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { colors } from '@theme'

const divider = images['image_divider']

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getBadgeStyle = (turn) => {
  if (turn) {
    return styles[upperFirst(turn)]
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
}, {
  title: 'SB',
  value: 'SB',
}, {
  title: 'BB',
  value: 'BB',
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
    blockOpacity,
    nameRef,
    balanceRef,
    containerRef,
    noteIndicatorRef
  } = props

  const anim = useMemo(() => {
    const isVisible = and(visibleAll, visible, invert(status.reserved))
    const isVisibleAction = and(isVisible, visibleAction)

    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale: isVisible }]),
      opacity: blockOpacity
    }
    const touchable = {
      opacity: Animated.multiply(blockOpacity, isVisible),
      transform
    }
    return {
      isVisible,
      isVisibleAction,
      touchable,
      transform,
      container,
      badge: {
        opacity: Animated.multiply(blockOpacity, and(isVisible, or(status.sitOut, status.waitingForBlinds, status.fold)).interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.5],
          extrapolate: 'clamp',
        }))
      },
    }
  }, [point.x, point.y, visibleAll, visible])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])
  const labelsComponents = useMemo(() => labels.map(({ title, value, black }) => {
    const animatedValue = and(black ? anim.isVisible : anim.isVisibleAction, status[value])
    return (
      <Animated.View
        key={value}
        style={[
          black ? styles.BadgeBlack : styles.LastTurnBadge,
          !black && getBadgeStyle(value),
          {
            opacity: Animated.multiply(blockOpacity, animatedValue),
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
      <Animated.View
        ref={containerRef}
        style={[
          styles.Container,
          anim.container,
          styles.BadgeContainer,
          anim.badge,
        ]}>
        <View ref={noteIndicatorRef} style={styles.noteIndicatorBlock}>
          <Text style={styles.noteIndicatorText}>N</Text>
        </View>
        <TextInput ref={nameRef} numberOfLines={1} style={styles.BadgeTitle} editable={false} underlineColorAndroid={null}/>
        <CustomImage
          // Following leads to a crash on iOS - commenting out!
          // defaultSource={Device.isIOS ? divider : null}
          source={divider}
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
  const animationRequests = useRequestAnimationFrames()
  const visibleAll = useRef(new Animated.Value(0)).current
  const visibleAction = useRef(new Animated.Value(0)).current
  const cleanAnimated = useRef(null)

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
      SB: new Animated.Value(0),
      BB: new Animated.Value(0),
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
    const containerRef = { current: null }
    const noteIndicatorRef = { current: null }
    const setBorderColor = (name?: string, userNotes = []) => {
      const colorRegex = /^#([0-9A-F]{3}){1,2}$/i
      const userNote = userNotes.find(user => user.username === name)
      if (userNote) {
        if (userNote.color && colorRegex.test(userNote.color)) {
          containerRef.current && containerRef.current.setNativeProps({ borderColor: userNote.color, borderWidth: 1.5 })
        } else if (userNote?.color === "0") {
          containerRef.current && containerRef.current.setNativeProps({
            borderColor: colors.palette.grey70,
            borderWidth: 0.5 * Device.tableScale
          })
        }

        if (userNote.message) {
          noteIndicatorRef.current && noteIndicatorRef.current.setNativeProps({ display: 'flex', opacity: 1 })
        } else {
          noteIndicatorRef.current && noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })
        }
      } else {
        // Clearing out left-over border due to disconnection
        containerRef.current && containerRef.current.setNativeProps({
          borderColor: colors.palette.grey70,
          borderWidth: 0.5 * Device.tableScale
        })
        noteIndicatorRef.current && noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })

      }
    }

    const setName = (name?: string) => {
      name = (name && name.length > 11) ? `${name.split('').splice(0, 8).join('')}...` : name
      nameRef.current && nameRef.current.setNativeProps({ text: `${name || ''}` })
    }

    const setBalance = (balance?: string) => {
      balanceRef.current && balanceRef.current.setNativeProps({ text: `${balance || '0'}` })
    }

    return { statusAnimated, point, visible, statusName: 'none', status, nameRef, balanceRef, containerRef, setName, setBalance, setBorderColor, noteIndicatorRef }
  }), [points])

  const turns = ['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'SB', 'BB']
  const status = (time = 0, seatId, statusName, previous = true) => {
    visibleAction.setValue(1)

    // previous && turns.includes(statusName) && metadata.forEach((meta, id) => {
    //   if (['call', 'raise', 'check', 'straddle'].includes(meta.statusName)) {
    //     status(time, id, 'none', false)
    //   }
    // })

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

  const cleanStatus = (roundResp) => {
    for (let i = 0; i < metadata.length; i++) {
      if (roundResp && (metadata[i].statusName === 'fold' || metadata[i].statusName === 'allin')) {
        continue
      }
      turns.forEach(value => {
        const status = metadata[i].status[value]
        status && status.setValue(0)
      })

      if (turns.includes(metadata[i].statusName)) {
        metadata[i].statusName = 'none'
      }

    }
  }

  const clean = (time = 0, roundResp = false) => {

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
          cleanStatus(roundResp)
          cleanAnimated.current = null
          animationRequests.clear('clean')
          onHideAnimationEnd && onHideAnimationEnd()
        })
      })
    } else {
      cleanStatus(roundResp)
    }
  }

  const hide = (time = 0, seatId) => {
    const meta = metadata[seatId]
    if (meta) {
      const update = () => {
        meta.nameRef.current && meta.nameRef.current.setNativeProps('')
        meta.balanceRef.current && meta.balanceRef.current.setNativeProps('0')
        meta.containerRef.current && meta.containerRef.current.setNativeProps({
          borderColor: colors.palette.grey70,
          borderWidth: 0.5 * Device.tableScale
        })
        meta.noteIndicatorRef.current && meta.noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })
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

  const show = (time = 0, user, userNotes) => {
    const meta = metadata[user.seatId]
    if (meta) {
      status(time, user.seatId, user.state)
      meta.setName(user.username)
      meta.setBalance(user.stake)
      meta.setBorderColor(user.username, userNotes)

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

  const init = (time = 0, userList = [], userNotes = [], clear = false) => {
    if (clear) {
      const prevSeatArr = metadata.map((m, i) => ({
        visible: Number.parseFloat(JSON.stringify(m.visible)),
        seatId: i,
      })).filter(m => m.visible !== 0)
      const currentSeatArr = userList.map(user => user.seatId)
      const difference = prevSeatArr.filter(x => !currentSeatArr.includes(x.seatId))
      difference.forEach(user => {
        hide(time, user.seatId)
      })
    }

    userList.forEach(user => {
      const meta = metadata[user.seatId]
      if (meta) {
        meta.setName(user.username)
        meta.setBalance(user.stake)
        meta.setBorderColor(user.username, userNotes)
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

  const balance = (amounts = []) => {
    amounts.forEach(({ seatId, balance }) => {
      const meta = metadata[seatId]
      meta && meta.setBalance(balance)
    })
  }

  const updateBorder = ({ userNotes, userName, seatId }) => {
    const meta = metadata[seatId]
    meta && meta.setBorderColor(userName, userNotes)
  }

  useImperativeHandle(ref, () => ({ hide, init, show, status, balance, clean, updateBorder }))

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
            containerRef={meta.containerRef}
            noteIndicatorRef={meta.noteIndicatorRef}
            blockOpacity={points.seatOpacity}
          />
        )
      })}
    </>
  )

}), () => true)
