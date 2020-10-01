import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useState } from 'react'
import { Animated, ImageStyle, InteractionManager, Easing, Text, TouchableOpacity, useRef } from 'react-native'

import { colors, Icon } from '@theme'
import { Device, useRequestAnimationFrames, useAnimatedValue, isNumber } from '@utils'
import { IconAvatar } from '@components'
import { scaleAvatar, styles } from './block-player-image.styles'
import { BlockPlayerImageProps, BlockPlayerImageRef } from './block-player-image.props'

const sunFlare = require('./assets/sun-flare.png')
const seat = require('./assets/seat.png')

const DURATION_STATUS = 150
const DURATION_SHOW = 150
const DURATION_HIDE = 150
const DURATION_CLEAN = 150

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const getAvatarIcon = themeEngineObject => {
  let name = 'avatar-1'

  if (themeEngineObject) {
    const imageNumber = themeEngineObject.avatarImage || themeEngineObject.avatarId
    const indexAvatar = imageNumber % 9
    name = `avatar-${indexAvatar || 1}`
  }

  return name
}

const invert = animatedValue =>
  animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

export const PlayerImage: React.FunctionComponent<any> = memo(props => {
  const {
    user,
    seatId,
    onPress,
    point,
    status,
    visible,
    visibleAll,
    visibleAction,
    bump
  } = props
  const anim = useMemo(() => {
    const isVisible = Animated.multiply(visibleAll, visible).interpolate({
      inputRange: [0, 0.01, 1],
      outputRange: [0, 0.05, 1],
    })

    const isAction = Animated.multiply(isVisible, visibleAction)
    const scale = bump.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 1.4, 1],
      extrapolate: 'clamp',
    })

    const transform = [{ translateX: point.x }, { translateY: point.y }, { scale }]
    return {
      visible: isVisible,
      isAction,
      transform: {
        transform,
      },
      avatar: ({
        transform,
        opacity: Animated.multiply(
          isVisible,
          Animated.multiply(isAction, status.sitOut).interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0.5],
            extrapolate: 'clamp',
          }),
        ),
      } as unknown) as ImageStyle,
      background: {
        opacity: isVisible.interpolate({
          inputRange: [0, 0.01, 1],
          outputRange: [0, 0.05, 1],
        }),
        transform: [
          ...transform,
          {
            scale: isVisible.interpolate({
              inputRange: [0, 1],
              outputRange: [scaleAvatar, 1],
            }),
          },
        ],
      },
      cross: {
        opacity: invert(isVisible),
        transform,
      },
      blackout: {
        transform,
        opacity: Animated.multiply(
          Animated.multiply(visibleAction, visible),
          Object.values(status)
            .reduce((prev, c) => (prev ? Animated.add(prev, c) : c), null)
            // @ts-ignore
            .interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
              extrapolate: 'clamp',
            }),
        ),
      },
    }
  }, [point, status, visible, visibleAll])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])

  /* Render
  ------------------------ */
  const crossImage = useMemo(
    () => (
      <Animated.View style={[styles.Cross, anim.cross]}>
        <Icon name={'addition'} size={18} color={colors.palette.whiteFF} />
      </Animated.View>
    ),
    [anim.cross],
  )

  const backgroundImage = useMemo(
    () => (
      <Animated.Image
        defaultSource={Device.isIOS ? sunFlare : null}
        source={sunFlare}
        style={[styles.Container, styles.AvatarContainer, anim.background]}
      />
    ),
    [anim.background],
  )
  const blackout = useMemo(() => <Animated.View style={[styles.AvatarInner, styles.Blackout, anim.blackout]} />, [
    anim.blackout,
  ])
  const statuses = useMemo(
    () => (
      <>
        <Animated.View
          style={[
            styles.Container,
            styles.StatusContainer,
            anim.transform,
            { opacity: Animated.multiply(anim.isAction, status.sitOut) },
          ]}
        >
          <Icon name={'table-sit-out-state'} size={22} color={colors.palette.white} style={styles.UserSitOut} />
          <Text style={styles.Caption}>Sitting Out</Text>
        </Animated.View>
        {/* <Animated.View
          style={[
            styles.Container,
            styles.StatusContainer,
            anim.transform,
            { opacity: Animated.multiply(anim.isAction, status.disconnected) },
          ]}
        >
          <Icon name={'table-disconnected-state'} size={22} color={colors.palette.white} style={styles.UserSitOut} />
          <Text style={styles.Caption}>Disconnect</Text>
        </Animated.View> */}
        {/* <Animated.Text
          style={[
            styles.Caption,
            styles.Status,
            anim.transform,
            { opacity: Animated.multiply(anim.isAction, status.WaitForBB) },
          ]}
        >
          Wait For BB
        </Animated.Text> */}
      </>
    ),
    [anim, status],
  )
  return (
    <>
      {crossImage}
      {backgroundImage}
      <IconAvatar animated={true} icon={getAvatarIcon(user)} style={[styles.AvatarInner, anim.avatar]} />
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
    } = props
    const [users, setUsers] = useState([])
    const animationRequests = useRequestAnimationFrames()
    const visibleAll = useAnimatedValue(0)
    const visibleAction = useAnimatedValue(0)

    const metadata = useMemo(() => points.playerImages.map(point => {
      const visible = new Animated.Value(0)
      const bump = new Animated.Value(0)
      const status = {
        sitOut: new Animated.Value(0),
        // disconnected: new Animated.Value(0),
        // WaitForBB: new Animated.Value(0),
        fold: new Animated.Value(0),
        // Reserved: new Animated.Value(0),
        // extraTime: new Animated.Value(0),
      }
      return { point, visible, status, bump, statusName: 'none' }
    }), [points])

    const status = (time, seatId, statusName) => {
      const meta = metadata[seatId]
      if (meta) {
        if (meta.statusName === statusName) {
          return
        }
        onStatusAnimationStart && onStatusAnimationStart()
        const current = meta.status[statusName]
        const prev = meta.status[meta.statusName]
        meta.statusName = statusName

        if (isNumber(time) && time < DURATION_STATUS) {
          if (time > 0) {
            current && current.setValue(time / DURATION_STATUS)
            prev && prev.setValue(time / DURATION_STATUS)
          }
          const toggle = [
            current && Animated.timing(current, {
              toValue: 1,
              duration: DURATION_STATUS - time,
              easing: Easing.linear,
              useNativeDriver: true
            }),
            prev && Animated.timing(prev, {
              toValue: 0,
              duration: DURATION_STATUS - time,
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
      metadata.forEach((_, seatId) => {
        status(null, seatId, 'none')
      })
    }

    const clean = (time) => {
      if (isNumber(time) && time < DURATION_CLEAN) {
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

    const init = (time, userList = []) => {
      const newUsers = [...users]
      visibleAction.setValue(1)
      userList.forEach(user => {
        const meta = metadata[user.seatId]
        if (meta) {
          newUsers[user.seatId] = user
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

    const show = (time, user) => {
      const newUsers = [...users]
      const meta = metadata[user.seatId]
      if (meta) {
        onShowAnimationStart && onShowAnimationStart()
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

    const hide = (time, seatId) => {
      const newUsers = [...users]
      const meta = metadata[seatId]
      if (meta) {
        if (isNumber(time) && time < DURATION_HIDE) {
          const start = 1 - (time / DURATION_HIDE)
          time > 0 && meta.visible.setValue(start)
          onHideAnimationStart && onHideAnimationStart()
          animationRequests.create('hide', () => {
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

    const turn = (time, seatId) => {
      const meta = metadata[seatId]
      const DURATION = 150
      if (meta && isNumber(time) && time < DURATION) {
        time > 0 && meta.bump.setValue(time / DURATION_SHOW)
        animationRequests.create('turn', () => {
          Animated.timing(meta.bump, {
            toValue: 1,
            duration: DURATION - time,
            easing: Easing.linear,
            useNativeDriver: true
          }).start(() => {
            animationRequests.clear('turn')
            meta.bump.setValue(0)
          })
        })

      }
    }

    useImperativeHandle(ref, () => ({ init, show, hide, status, turn, clean }))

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
            user={users[key]}
            status={meta.status}
            bump={meta.bump}
            onPress={onPress}
          />
        ))}
      </>
    )
  }),
  () => true,
)
