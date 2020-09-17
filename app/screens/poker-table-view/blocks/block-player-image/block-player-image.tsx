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
import { Animated, GestureResponderEvent, ImageStyle, Text, TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'
import { Device } from '@utils'
import { IconAvatar } from '@components'

import { scaleAvatar, styles } from './block-player-image.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'

const sunFlare = require('./assets/sun-flare.png')
const seat = require('./assets/seat.png')

const isNumber = num => typeof num === 'number'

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

const { divide, add } = Animated
interface UserInfo {
  avatarId: number
  avatarImage: string
}

interface PlayerBadgeRef {
  setUser: (time: number, userInfo: UserInfo) => void
  setStatus: (time: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
}

interface BlockPlayerImageRef {
  setUser: (time: number, seatId: number, userInfo: UserInfo) => void
  setStatus: (time: number, seatId: number, status: 'sitOut' | 'disconnected' | 'fold' | 'WaitForBB') => void
}

interface BlockPlayerImageProps {
  ref: Ref<BlockPlayerImageRef>
  points: PlayerPoints
  onPress?: (seatId: number) => void
}

const invert = animatedValue =>
  animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  })

export const PlayerImage: React.FunctionComponent<{
  ref: Ref<PlayerBadgeRef>
  point: AnimatedPoint
  onPress?: (event: GestureResponderEvent) => void
}> = memo(
  forwardRef((props, ref) => {
    const { point, onPress } = props
    const { x, y } = point
    const [user, setUser] = useState(null)

    const self = useRef({
      prevStatus: 'none',
    }).current

    const animated = useRef({
      value: new Animated.Value(0),
      time: 0,
    }).current

    const statuses = useRef({
      sitOut: new Animated.Value(0),
      disconnected: new Animated.Value(0),
      WaitForBB: new Animated.Value(0),
      fold: new Animated.Value(0),
      Reserved: new Animated.Value(0),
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

    const toggleUser = useCallback(
      newUser => {
        const toValue = newUser ? 1 : 0

        const removeUser = () => {
          if (!newUser) {
            setUser(newUser)
          }
        }

        if (isNumber(animated.time)) {
          const duration = animated.time < 100 ? 100 - animated.time : 0

          Animated.timing(animated.value, {
            toValue,
            duration,
            useNativeDriver: true,
          }).start(removeUser)
        } else {
          animated.value.setValue(toValue)
          removeUser()
        }
        animated.time = 0
      },
      [animated],
    )

    const onChangeUser = useCallback(
      (time, newUser) => {
        animated.time = time

        if (!newUser) {
          toggleUser(newUser)
        } else {
          setUser(newUser)
        }
      },
      [animated, toggleUser],
    )

    useEffect(() => {
      if (user) {
        toggleUser(user)
      }
    }, [toggleUser, user])

    useImperativeHandle(ref, () => ({
      setUser: onChangeUser,
      setStatus,
    }))

    const anim = useMemo(() => {
      const visible = animated.value.interpolate({
        inputRange: [0, 0.01, 1],
        outputRange: [0, 0.05, 1],
      })
      const transform = [{ translateX: x }, { translateY: y }]

      return {
        visible,
        transform: {
          transform,
        },
        avatar: ({
          transform,
          opacity: Animated.multiply(
            visible,
            statuses.sitOut.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0.5],
              extrapolate: 'clamp',
            }),
          ),
        } as unknown) as ImageStyle,
        background: {
          opacity: animated.value.interpolate({
            inputRange: [0, 0.01, 1],
            outputRange: [0, 0.05, 1],
          }),
          transform: [
            ...transform,
            {
              scale: animated.value.interpolate({
                inputRange: [0, 1],
                outputRange: [scaleAvatar, 1],
              }),
            },
          ],
        },
        cross: {
          opacity: invert(animated.value),
          transform,
        },
        blackout: {
          transform,
          opacity: Animated.multiply(
            visible,
            Object.values(statuses)
              .reduce((prev, c) => (prev ? add(prev, c) : c), null)
              .interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.5],
                extrapolate: 'clamp',
              }),
          ),
        },
      }
    }, [animated.value, statuses, x, y])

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

    const restStatuses = useMemo(
      () => (
        <>
          <Animated.View
            style={[
              styles.Container,
              styles.StatusContainer,
              anim.transform,
              { opacity: Animated.multiply(anim.visible, statuses.sitOut) },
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
              { opacity: Animated.multiply(anim.visible, statuses.disconnected) },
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
              { opacity: Animated.multiply(anim.visible, statuses.WaitForBB) },
            ]}
          >
            Wait For BB
          </Animated.Text>
        </>
      ),
      [anim.transform, anim.visible, statuses.WaitForBB, statuses.disconnected, statuses.sitOut],
    )

    return (
      <>
        {crossImage}
        {backgroundImage}
        <IconAvatar animated={true} icon={getAvatarIcon(user)} style={[styles.AvatarInner, anim.avatar]} />
        {blackout}
        {restStatuses}
        <AnimatedTouchableOpacity
          activeOpacity={1}
          style={[styles.Container, styles.Touchable, anim.transform]}
          onPress={onPress}
        />
      </>
    )
  }),
  () => true,
)

export const BlockPlayerImage: React.FunctionComponent<BlockPlayerImageProps> = memo(
  forwardRef((props: BlockPlayerImageProps, ref: Ref<BlockPlayerImageRef>) => {
    const { points, onPress } = props

    const usersRef = useRef([])
    const setRef = (ref, key) => {
      usersRef.current[key] = ref
    }

    const setUser = (time, seatId, user) => {
      usersRef.current[seatId] && usersRef.current[seatId].setUser(time, user)
    }

    const setStatus = (time, seatId, status) => {
      usersRef.current[seatId] && usersRef.current[seatId].setStatus(time, status)
    }

    useImperativeHandle(ref, () => ({ setUser, setStatus }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <PlayerImage
            key={`player-image-${key}`}
            ref={ref => setRef(ref, key)}
            point={point}
            onPress={() => onPress && onPress(key)}
          />
        ))}
      </>
    )
  }),
  () => true,
)
