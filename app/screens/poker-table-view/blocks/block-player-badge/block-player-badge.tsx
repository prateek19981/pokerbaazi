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
      delete requests[name]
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

const actions = [
  { value: 'call', title: 'Call', black: false },
  // { value: 'none', title: '', black: false },
  { value: 'fold', title: 'Fold', black: false },
  { value: 'raise', title: 'Raise', black: false },
  { value: 'check', title: 'Check', black: false },
  { value: 'allin', title: 'All in', black: false },
  { value: 'straddle', title: 'Straddle', black: false },
  { value: 'muck', title: 'Muck', black: true },
  { value: 'sb', title: 'SB', black: false },
  { value: 'bb', title: 'BB', black: false },
  { value: 'waitingForBlinds', title: 'Waiting for Blinds', black: true },
  { value: 'waitingForRebuy', title: 'Waiting For Rebuy', black: true }
]

const otherActions = [
  { value: 'extraTime', title: 'Extra Time', black: true },
  { value: 'disconnectedTime', title: 'Disconnect Time', black: true }
]

const labels = [
  { value: 'action', }, { value: 'otherAction' }
]

const fadedActions = ['sitOut', 'waitingForBlinds', 'fold']

const and = (...args) => args.reduce((prev, c) => (prev ? Animated.multiply(prev, c) : c), null).interpolate({
  inputRange: [0, 1],
  outputRange: [0, 1],
  extrapolate: 'clamp',
}) // FIXME: Do we need these interpolation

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
    statusName,
    nameRef,
    balanceRef,
    actionRef,
    otherActionRef,
    containerRef,
    noteIndicatorRef
  } = props

  const anim = useMemo(() => {
    const isVisible = and(visibleAll, visible)
    // const isVisibleAction = and(isVisible, visibleAction)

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
      // isVisibleAction,
      touchable,
      transform,
      container,
      badge: {
        opacity:
        Animated.multiply(blockOpacity, and(isVisible, statusName.value).interpolate({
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

  const labelsComponents = useMemo(() => labels.map(({ value }) => {
    const userStatus = status[value]
    // const animatedValue = and(black ? anim.isVisible : anim.isVisibleAction, userStatus.value)
    const animatedValue = and(anim.isVisible, userStatus.value)
    return (
      <Animated.View
        key={value}
        ref={userStatus.viewRef}
        style={{
          opacity: Animated.multiply(blockOpacity, animatedValue),
          transform: anim.transform.concat([{ scale: animatedValue }]),
        }}
      >
        <TextInput
          ref={userStatus.inputRef}
          style={styles.BadgeBlackText}
          underlineColorAndroid={null}
          textAlignVertical={'center'}
          editable={false}
        />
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
  const visibleAll = useRef(new Animated.Value(0)).current // Responsible for hiding the whole badge (including username/balance/notes/action)
  const visibleAction = useRef(new Animated.Value(0)).current
  const cleanAnimated = useRef(null) // Keeps reference of the animation running to clean badge

  const metadata = useMemo(() => points.playerBadges.map(point => {
    const visible = new Animated.Value(0) // Whether badge is visible or not
    const statusAnimated = null // Keeps reference of the animation running to show or hide badge

    const status = {
      action: { value: new Animated.Value(0), viewRef: { current: null }, inputRef: { current: null } },
      otherAction: { value: new Animated.Value(0), viewRef: { current: null }, inputRef: { current: null } },
    }

    // This will track the current action/status of user, the value param here will decide whether the badge will fade or not
    const statusName = { label: 'none', type: 'action', value: new Animated.Value(0) }

    const nameRef = { current: null } // User name in badge
    const balanceRef = { current: null } // User's balance in badge
    const containerRef = { current: null } // Badge container
    const noteIndicatorRef = { current: null } // User badge notes indicator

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

    const setStatus = (userStatus: string, value: string) => {
      if (!status[userStatus]) return

      const isBlack = [...otherActions, ...actions].find(val => val.value === value)?.black // Finding badges with black background
      const viewStyle = isBlack ? styles.BadgeBlack : { ...styles.LastTurnBadge, ...getBadgeStyle(value) }
      const inputStyle = isBlack ? styles.BadgeBlackText : styles.LastTurnBadgeText
      const statusValue = [...otherActions, ...actions].find(val => val.value === value)?.title || ''

      if (status[userStatus] && statusValue) {
        status[userStatus].viewRef.current && status[userStatus].viewRef.current.setNativeProps({ style: viewStyle })
        status[userStatus].inputRef.current && status[userStatus].inputRef.current.setNativeProps({ style: inputStyle })
        status[userStatus].inputRef.current && status[userStatus].inputRef.current.setNativeProps({ text: `${statusValue}` })
      }

    }

    return { statusAnimated, point, visible, statusName, status, nameRef, balanceRef, containerRef, setStatus, setName, setBalance, setBorderColor, noteIndicatorRef }
  }), [points])

  const turns = ['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForRebuy']
  const status = (time = 0, seatId: number, statusName: string, previous = true) => {
    visibleAction.setValue(1)

    const meta = metadata[seatId]
    if (previous && (!meta || meta.statusName.label === statusName)) {
      return
    }

    if (turns.includes(statusName)) {
      meta.status['otherAction'].value.setValue(0) // Removing extra time and disconnected badge when we recieve any turn badge
    }

    let userStatus = null

    if (actions.find(val => val.value === statusName)) {
      userStatus = 'action'
    } else if (otherActions.find(val => val.value === statusName)) {
      userStatus = 'otherAction'
    }

    // If user gets status of none i.e. active in the game and user was previously in waitingForBlinds then hide waitingForBlinds badge
    // Maybe manage this exception in more better way
    if (statusName === 'none' && meta.statusName.label === 'waitingForBlinds') {
      meta.status['action'].value.setValue(0)
    }

    // Below is to store the current status/action of the user and also condition to whether fade the badge or not
    if (statusName !== 'none') { // If status is not none then only set badge
      meta.statusName.label = statusName
      meta.statusName.type = userStatus
    }
    meta.statusName.value.setValue(fadedActions.includes(statusName) ? 1 : 0)

    // Below block is just for animation and setting the status/badge
    if (userStatus) {
      const current = meta.status[userStatus].value
      // const prev = meta.status[meta.statusName.type].value

      if (isNumber(time) && time < duration.PLAYER_BADGE_HIDE) {
        onStatusAnimationStart && onStatusAnimationStart()
        animationRequests.create(`status-${seatId}`, () => {
          if (meta.statusAnimated) {
            meta.statusAnimated.stop()
          }
          if (cleanAnimated.current) {
            cleanAnimated.current.stop()
          }

          if (time > 0) {
            current && current.setValue(time / duration.PLAYER_BADGE_HIDE)
            // prev && prev.setValue(1 - (time / duration.PLAYER_BADGE_SHOW))
          }

          meta.statusAnimated = Animated.timing(current, { // This animation have an another animation in its callback, to attain badge opacity from 1 to 0 then from 0 to 1
            toValue: 0,
            duration: (duration.PLAYER_BADGE_HIDE - time) / 2,
            easing: Easing.linear,
            useNativeDriver: true
          }).start(({ finished }) => {
            if (finished) {
              meta.setStatus(userStatus, statusName)
            }
            meta.statusAnimated = null
            animationRequests.clear(`status-${seatId}`)
            onStatusAnimationEnd && onStatusAnimationEnd()

            Animated.timing(current, {
              toValue: 1,
              duration: (duration.PLAYER_BADGE_SHOW - time) / 2,
              easing: Easing.linear,
              useNativeDriver: true
            }).start()
          })

        })
      } else {
        meta.setStatus(userStatus, statusName)
        current && current.setValue(1)
        // prev && prev.setValue(0)
      }
    } else {
      // Uncommnet this to debug, if some status is missing
      // console.warn('User status not found', statusName)
    }
  }

  const cleanStatus = (roundResp, flipResp) => {
    for (let i = 0; i < metadata.length; i++) {
      if (flipResp && metadata[i].statusName.label === 'fold') {
        continue
      }
      if (roundResp && (metadata[i].statusName.label === 'fold' || metadata[i].statusName.label === 'allin')) {
        continue
      }

      const otherstatus = metadata[i].status['otherAction']
      otherstatus && otherstatus.value.setValue(0)

      if (turns.includes(metadata[i].statusName.label)) {
        const status = metadata[i].status['action']
        status && status.value.setValue(0)
        if (metadata[i].statusName.label !== 'fold') {
          metadata[i].statusName.value.setValue(0)
        }
        metadata[i].statusName.label = 'none'
        metadata[i].statusName.type = 'action'
      }
    }
  }

  const clean = (time = 0, roundResp = false, flipResp = false) => {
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
          cleanStatus(roundResp, flipResp)
          cleanAnimated.current = null
          animationRequests.clear('hide')
          onHideAnimationEnd && onHideAnimationEnd()
        })
      })
    } else {
      cleanStatus(roundResp, flipResp)
    }
  }

  const hide = (time = 0, seatId: number) => {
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
        animationRequests.create(`hide-${seatId}`, () => {
          const start = 1 - (time / duration.PLAYER_BADGE_HIDE)
          time > 0 && meta.visible.setValue(start)
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: duration.PLAYER_BADGE_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            update()
            animationRequests.clear(`hide-${seatId}`)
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
        status(null, user.seatId, user.state, false)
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
            statusName={meta.statusName}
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

}), () => true
)
