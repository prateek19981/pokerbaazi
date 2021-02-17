import React, { forwardRef, memo, useEffect, Ref, useRef, useCallback, useImperativeHandle, useMemo } from 'react'
import { Animated, Easing, ImageStyle, Text, TouchableOpacity, View } from 'react-native'

import { colors, Icon } from '@theme'
import { Device, images, isNumber } from '@utils'
import { CustomImage, IconAvatar } from '@components'
import { scaleAvatar, styles } from './block-player-image.styles'
import { BlockPlayerImageProps, BlockPlayerImageRef } from './block-player-image.props'

const sunFlare = images['image_sun_flare']
const sunFlareDefault = images['image_sun_flare_default']

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getAvatarIcon = (avatarId?: number) => {
  let name = 'avatar-1'
  if (avatarId && avatarId > 0 && avatarId <= 25) {
    name = 'avatar-' + avatarId
  }

  return name
}

const invert = animatedValue =>
  animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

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

export const PlayerImage: React.FunctionComponent<any> = memo(props => {
  const {
    avatarRef,
    seatId,
    onPress,
    point,
    seatPoint,
    status,
    visible,
    visibleAll,
    visibleAction,
  } = props

  const anim = useMemo(() => {

    const isVisible = Animated.multiply(visibleAll, visible)
    const opacity = isVisible.interpolate({
      inputRange: [0, 0.01, 1],
      outputRange: [0, 0.05, 1],
    })

    const isVisibleTurn = Animated.multiply(isVisible, visibleAction)

    const transparency = 0.75
    const transform = [{ translateX: point.x }, { translateY: point.y }]
    const seatTransform = [{ translateX: seatPoint.x }, { translateY: seatPoint.y }]
    return {
      visible: isVisible,
      isVisibleTurn,
      transform: {
        transform,
      },
      avatar: ({
        transform,
        opacity,
      } as unknown) as ImageStyle,
      background: {
        opacity: opacity.interpolate({
          inputRange: [0, 0.01, 1],
          outputRange: [0, transparency, 1],
        }),
        transform: [
          ...transform,
          {
            scale: opacity.interpolate({
              inputRange: [0, 1],
              outputRange: [scaleAvatar, 1],
            }),
          },
        ],
      },
      cross: {
        opacity: Animated.subtract(invert(opacity), Animated.add(status.reserved, status.empty)),
        transform: seatTransform,
      },
      empty: {
        opacity: Animated.subtract(status.empty, Animated.add(status.reserved, opacity)),
        transform: seatTransform,
      },
      reserved: {
        opacity: Animated.subtract(status.reserved, opacity),
        transform: seatTransform,
      },
      blackout: {
        transform,
        opacity: and(opacity, isVisible, or(status.sitOut, status.disconnected, status.waitingForBlinds, status.fold))
      },
    }
  }, [point, status, visible, visibleAll])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])

  const crossImage = useMemo(
    () => (
      <>
        <Animated.View style={[styles.Cross, anim.reserved]}>
          <Icon name={'hourglass'} size={18} color={colors.palette.whiteFF} />
        </Animated.View>
        <Animated.View style={[styles.Cross, anim.empty]}>
          <Text style={styles.EmptyText}>Empty</Text>
        </Animated.View>
        <AnimatedTouchableOpacity style={[styles.Cross, anim.cross]} activeOpacity={1} onPress={onPressHandler}>
          <Icon name={'addition'} size={18} color={colors.palette.whiteFF} />
        </AnimatedTouchableOpacity>
      </>
    ),
    [anim.cross],
  )

  const backgroundImage = useMemo(
    () => (
      <Animated.View style={[styles.Container, styles.BackgroundImageContainer, anim.background]}>
        <CustomImage
          source={sunFlare}
          style={styles.AvatarContainer}
        />
      </Animated.View>
    ),
    [anim.background],
  )

  const blackout = useMemo(() => <Animated.View style={[
    styles.AvatarInner,
    styles.Blackout, anim.blackout
  ]} />, [anim.blackout])

  const statuses = useMemo(
    () => (
      <>
        <Animated.View
          style={[
            styles.Container,
            styles.StatusContainer,
            anim.transform,
            { opacity: Animated.multiply(anim.visible, status.sitOut) },
          ]}
        >
          <Icon name={'table-sit-out-state'} size={22} color={colors.palette.white} style={styles.UserSitOut} />
          <Text style={styles.Caption}>Sitting Out</Text>
        </Animated.View>
        <Animated.View style={[
          styles.Container,
          styles.StatusContainer,
          anim.transform,
          { opacity: Animated.multiply(anim.visible, status.disconnected) }
        ]}>
          <Icon name={'table-disconnected-state'} size={22} color={colors.palette.white} style={styles.UserSitOut}/>
          <Text style={styles.Caption}>Disconnect</Text>
        </Animated.View>
      </>
    ),
    [anim, status],
  )
  return (
    <>
      {crossImage}
      {backgroundImage}

      <IconAvatar ref={avatarRef} animated={true} icon={getAvatarIcon()} style={[styles.AvatarInner, anim.avatar]} />
      {blackout}

      {statuses}
      <AnimatedTouchableOpacity
        activeOpacity={1}
        style={[styles.Container, styles.Touchable, anim.transform]}
        onPress={onPressHandler}
      />
    </>
  )
})

export const BlockPlayerImage: React.FunctionComponent<BlockPlayerImageProps> = memo(
  forwardRef((props: BlockPlayerImageProps, ref: Ref<BlockPlayerImageRef>) => {
    const {
      points,
      onPress,
      onInitAnimationStart,
      onInitAnimationEnd,
      onStatusAnimationStart,
      onStatusAnimationEnd,
      onHideAnimationStart,
      onHideAnimationEnd,
      onShowAnimationStart,
      onShowAnimationEnd,
      duration,
    } = props

    const animationRequests = useRequestAnimationFrames()
    const visibleAll = useRef(new Animated.Value(0)).current
    const visibleAction = useRef(new Animated.Value(0)).current

    const metadata = useMemo(() => points.playerImages.map((point, index) => {
      const avatarRef = { current: null }
      const setAvatar = (avatarId?: number) => avatarRef.current && avatarRef.current.setIcon(getAvatarIcon(avatarId))
      const visible = new Animated.Value(0)
      const status = {
        sitOut: new Animated.Value(0),
        fold: new Animated.Value(0),
        reserved: new Animated.Value(0),
        waitingForBlinds: new Animated.Value(0),
        disconnected: new Animated.Value(0),
        empty: new Animated.Value(0),
      }

      const seatPoint = points.playerSeats[index]

      return { avatarRef, setAvatar, point, seatPoint, visible, status, statusName: 'none' }
    }), [points])

    const status = (time, seatId, statusName) => {
      const meta = metadata[seatId]

      if (meta) {
        if (meta.statusName === statusName) {
          return
        }

        visibleAction.setValue(1)
        onStatusAnimationStart && onStatusAnimationStart()
        const current = meta.status[statusName]
        const prev = meta.status[meta.statusName]
        meta.statusName = statusName

        if (isNumber(time) && time < duration.PLAYER_IMAGE_STATUS) {
          if (time > 0) {
            current && current.setValue(time / duration.PLAYER_IMAGE_STATUS)
            prev && prev.setValue(1 - (time / duration.PLAYER_IMAGE_STATUS))
          }

          const toggle = [
            current && Animated.timing(current, {
              toValue: 1,
              duration: duration.PLAYER_IMAGE_STATUS - time,
              easing: Easing.linear,
              useNativeDriver: true
            }),

            prev && Animated.timing(prev, {
              toValue: 0,
              duration: duration.PLAYER_IMAGE_STATUS - time,
              useNativeDriver: true,
              easing: Easing.linear
            }),
          ]

          animationRequests.create('status', () => {
            Animated.parallel(toggle).start(() => {
              animationRequests.clear('status')
              onStatusAnimationEnd && onStatusAnimationEnd()
            })
          })
        } else {
          current && current.setValue(1)
          prev && prev.setValue(0)
        }
      }
    }

    const resetAction = () => {
      metadata.forEach((meta) => {
        meta.status['fold'].setValue(0)
        if (meta.statusName === 'fold') {
          meta.statusName = 'none'
        }
      })
    }

    const clean = (time) => {
      if (isNumber(time) && time < duration.PLAYER_IMAGE_CLEAN) {
        animationRequests.create('hide', () => {
          const start = 1 - (time / duration.PLAYER_IMAGE_CLEAN)
          time > 0 && visibleAction.setValue(start)
          Animated.timing(visibleAction, {
            toValue: 0,
            duration: duration.PLAYER_IMAGE_CLEAN - time,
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

    const show = (time, user) => {
      const meta = metadata[user.seatId]
      if (meta) {
        onShowAnimationStart && onShowAnimationStart()
        status(time, user.seatId, user.state)
        meta.setAvatar(user.avatarId)
        if (isNumber(time) && time < duration.PLAYER_IMAGE_SHOW) {
          animationRequests.create('show', () => {
            time > 0 && meta.visible.setValue(time / duration.PLAYER_IMAGE_SHOW)
            Animated.timing(meta.visible, {
              toValue: 1,
              duration: duration.PLAYER_IMAGE_SHOW - time,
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

    const hide = (time, seatId) => {

      const meta = metadata[seatId]
      if (meta) {
        if (isNumber(time) && time < duration.PLAYER_IMAGE_HIDE) {
          const start = 1 - (time / duration.PLAYER_IMAGE_HIDE)
          time > 0 && meta.visible.setValue(start)
          onHideAnimationStart && onHideAnimationStart()
          animationRequests.create('hide', () => {
            Animated.timing(meta.visible, {
              toValue: 0,
              duration: duration.PLAYER_IMAGE_HIDE - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(() => {
              meta.setAvatar()
              animationRequests.clear('hide')
              onHideAnimationEnd && onHideAnimationEnd()
            })
          })
        } else {
          meta.visible.setValue(0)
        }
      }
    }

    const init = (time, userList = [], clear = false) => {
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
        // Clearing out waitingForBlind if current status is none
        metadata.forEach((meta) => {
          const waitingForBlinds = meta.status['waitingForBlinds']
          meta.statusName === 'none' && waitingForBlinds && waitingForBlinds.setValue(0)
        })
      }

      userList.forEach(user => {
        const meta = metadata[user.seatId]
        if (meta) {
          status(time, user.seatId, user.state)
          meta.visible.setValue(1)
          meta.setAvatar(user.avatarId)
        }
      })

      if (isNumber(time) && time < duration.PLAYER_IMAGE_INIT) {
        onInitAnimationStart && onInitAnimationStart()
        time > 0 && visibleAll.setValue(time / duration.PLAYER_IMAGE_INIT)
        animationRequests.create('init', () => {
          Animated.timing(visibleAll, {
            toValue: 1,
            duration: duration.PLAYER_IMAGE_INIT - time,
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

    const updateAvatar = useRef((user) => {
      const meta = metadata[user.seatId]
      if (meta) {
        meta.setAvatar(user.avatarId)
      }
    }).current

    useImperativeHandle(ref, () => ({ init, show, hide, status, clean, updateAvatar }))

    return (
      <>
        {metadata.map((meta, key) => (
          <PlayerImage
            seatId={key}
            visibleAll={visibleAll}
            visibleAction={visibleAction}
            visible={meta.visible}
            key={`player-image-${key}`}
            point={meta.point}
            seatPoint={meta.seatPoint}
            avatarRef={meta.avatarRef}
            status={meta.status}
            onPress={onPress}
          />
        ))}
      </>
    )
  }),
  () => true,
)
