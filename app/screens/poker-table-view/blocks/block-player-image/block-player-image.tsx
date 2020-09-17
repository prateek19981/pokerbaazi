import React, {
  forwardRef,
  memo,
  Ref,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react'
import { Animated, ImageStyle, Easing, Text, TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'
import { Device, useRequestAnimationFrames, timing } from '@utils'
import { IconAvatar } from '@components'
import { scaleAvatar, styles } from './block-player-image.styles'
import { BlockPlayerImageProps, BlockPlayerImageRef } from './block-player-image.props'

const sunFlare = require('./assets/sun-flare.png')
const seat = require('./assets/seat.png')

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
    onPress,
    value,
    point,
    status
  } = props
  const anim = useMemo(() => {
    const visible = value.interpolate({
      inputRange: [0, 0.01, 1],
      outputRange: [0, 0.05, 1],
    })
    const transform = [{ translateX: point.x }, { translateY: point.y }]

    return {
      visible,
      transform: {
        transform,
      },
      avatar: ({
        transform,
        opacity: Animated.multiply(
          visible,
          status.sitOut.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0.5],
            extrapolate: 'clamp',
          }),
        ),
      } as unknown) as ImageStyle,
      background: {
        opacity: value.interpolate({
          inputRange: [0, 0.01, 1],
          outputRange: [0, 0.05, 1],
        }),
        transform: [
          ...transform,
          {
            scale: value.interpolate({
              inputRange: [0, 1],
              outputRange: [scaleAvatar, 1],
            }),
          },
        ],
      },
      cross: {
        opacity: invert(value),
        transform,
      },
      blackout: {
        transform,
        opacity: Animated.multiply(
          visible,
          Object.values(status)
            .reduce((prev, c) => (prev ? Animated.add(prev, c) : c), null)
            .interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
              extrapolate: 'clamp',
            }),
        ),
      },
    }
  }, [point.x, point.y, status, value])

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
            { opacity: Animated.multiply(anim.visible, status.sitOut) },
          ]}
        >
          <Icon name={'table-sit-out-state'} size={22} color={colors.palette.white} style={styles.UserSitOut} />
          <Text style={styles.Caption}>Sitting Out</Text>
        </Animated.View>
        <Animated.View
          style={[
            styles.Container,
            styles.StatusContainer,
            anim.transform,
            { opacity: Animated.multiply(anim.visible, status.disconnected) },
          ]}
        >
          <Icon name={'table-disconnected-state'} size={22} color={colors.palette.white} style={styles.UserSitOut} />
          <Text style={styles.Caption}>Disconnect</Text>
        </Animated.View>
        <Animated.Text
          style={[
            styles.Caption,
            styles.StatusWaitForBB,
            anim.transform,
            { opacity: Animated.multiply(anim.visible, status.WaitForBB) },
          ]}
        >
          Wait For BB
        </Animated.Text>
      </>
    ),
    [anim.transform, anim.visible, status.WaitForBB, status.disconnected, status.sitOut],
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
        onPress={onPress}
      />
    </>
  )
})

export const BlockPlayerImage: React.FunctionComponent<BlockPlayerImageProps> = memo(
  forwardRef((props: BlockPlayerImageProps, ref: Ref<BlockPlayerImageRef>) => {
    const {
      points,
      onPress,
      onStatusAnimationStart,
      onStatusAnimationEnd,
      onHideAnimationStart,
      onHideAnimationEnd,
      onShowAnimationStart,
      onShowAnimationEnd,
    } = props
    const [users, setUsers] = useState([])
    const animationRequests = useRequestAnimationFrames()

    const metadate = useMemo(() => points.playerImages.map(point => {
      const value = new Animated.Value(0)
      const status = {
        sitOut: new Animated.Value(0),
        disconnected: new Animated.Value(0),
        WaitForBB: new Animated.Value(0),
        fold: new Animated.Value(0),
        Reserved: new Animated.Value(0),
      }
      return { point, value, status, statusName: 'none' }
    }), [points])

    const status = (time, seatId, statusName) => {
      const meta = metadate[seatId]
      if (meta) {
        if (meta.statusName === statusName) {
          return
        }
        onStatusAnimationStart && onStatusAnimationStart()
        const current = meta.status[statusName]
        const prev = meta.status[meta.statusName]
        meta.statusName = statusName
        const animations = [
          current !== undefined && timing(current, {
            time,
            toValue: 1,
            duration: 200,
            easing: Easing.linear,
          }),
          prev !== undefined && timing(prev, {
            time,
            toValue: 0,
            duration: 200,
            easing: Easing.linear,
          })
        ]
        animationRequests.create('status', () => {
          Animated.parallel(animations).start(() => {
            animationRequests.clear('status')
            onStatusAnimationEnd && onStatusAnimationEnd()
          })
        })
      }
    }

    const show = (time, userList = []) => {
      const newUsers = [...users]
      const anims = []
      onShowAnimationStart && onShowAnimationStart()
      userList.forEach(user => {
        const meta = metadate[user.seatId]
        if (meta) {
          newUsers[user.seatId] = user
          const _time = users[user.seatId] ? 0 : time
          status(_time, user.seatId, user.caption)
          anims.push(
            timing(meta.value, {
              time: _time,
              toValue: 1,
              duration: 100,
            })
          )
        }
      })
      setUsers(newUsers)
      animationRequests.create('show', () => {
        Animated.parallel(anims).start(() => {
          animationRequests.clear('show')
          onShowAnimationEnd && onShowAnimationEnd()
        })
      })
    }

    const hide = (time, seatId) => {
      const newUsers = [...users]
      const meta = metadate[seatId]
      if (meta) {
        onHideAnimationStart && onHideAnimationStart()
        animationRequests.create('hide', () => {
          timing(meta.value, {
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

    useImperativeHandle(ref, () => ({ show, hide, status }))

    return (
      <>
        {metadate.map((meta, key) => (
          <PlayerImage
            value={meta.value}
            key={`player-image-${key}`}
            point={meta.point}
            user={users[key]}
            status={meta.status}
            onPress={onPress}
          />
        ))}
      </>
    )
  }),
  () => true,
)
