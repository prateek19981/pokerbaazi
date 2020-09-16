import React, {
  forwardRef,
  memo,
  useImperativeHandle,
  useMemo,
  useState,
  useCallback
} from 'react'
import { Animated, Image, Text, TouchableOpacity } from 'react-native'
import { convertNumberToCommasKLC, timing, Device } from '@utils'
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
}]

const PlayerBadge: React.FunctionComponent<any> = memo(props => {
  const {
    user,
    turns,
    onPress,
    value,
    point,
    sitOut,
  } = props
  const userName = (user && user.userName) || ''
  const balance = (user && user.balance) || 0

  const anim = useMemo(() => {
    const scale = value
    const transform: any = [
      { translateX: point.x },
      { translateY: point.y },
    ]
    const container = {
      transform: transform.concat([{ scale }])
    }
    const status = {
      opacity: sitOut.interpolate({
        inputRange: [0, 1],
        outputRange: [0.85, 0.5],
        extrapolate: 'clamp',
      })
    }
    const touchable = {
      opacity: value,
      transform
    }
    return {
      touchable,
      transform,
      container,
      status,
    }
  }, [point.x, point.y, sitOut, value])

  const badges = useMemo(() => turnsData.map(({ title, value }) => {
    const animatedValue = turns[value]
    return (
      <Animated.View
        key={value}
        style={[
          styles.LastTurnBudge,
          getBudgeStyle(value),
          {
            opacity: animatedValue,
            transform: anim.transform.concat([{ scale: animatedValue }])
          }
        ]}
      >
        <Text style={styles.LastTurnBadgeText}>{title}</Text>
      </Animated.View>
    )

  }), [anim.transform, turns])

  const onPressHandler = useCallback(() => {
    onPress && onPress(user)
  }, [onPress, user])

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
  } = props
  const [users, setUsers] = useState([])

  const metadate = useMemo(() => points.playerBadges.map(point => {
    const value = new Animated.Value(0)
    const sitOut = new Animated.Value(0)
    const turns = {
      call: new Animated.Value(0),
      fold: new Animated.Value(0),
      raise: new Animated.Value(0),
      allin: new Animated.Value(0),
      check: new Animated.Value(0),
    }
    return { point, value, sitOut, turns, turn: 'none', status: 'none' }
  }), [points.playerBadges])

  const show = (time, userList = []) => {
    const duration = 100
    const newUsers = [...users]
    const anims = []
    userList.forEach(user => {
      const meta = metadate[user.seatId]
      if (meta) {
        newUsers[user.seatId] = user
        const turn = meta.turns[user.caption]
        const prev = meta.turns[meta.turn]

        if (user.caption === 'sitOut') {
          meta.sitOut.setValue(1)
          meta.status = user.caption
        } else {
          meta.sitOut.setValue(0)
          meta.status = 'none'
        }
        meta.turn = turn || 'none'
        turn && turn.setValue(1)
        prev && prev.setValue(0)

        anims.push(
          timing(meta.value, {
            time,
            toValue: 1,
            duration,
          })
        )
      }
    })
    setUsers(newUsers)
    requestAnimationFrame(() => {
      Animated.parallel(anims).start()
    })
  }

  const turn = (time, seatId, turn) => {
    const duration = 200
    const meta = metadate[seatId]
    if (meta) {
      if (meta.turn === turn) {
        return
      }
      const current = meta.turns[turn]
      const prev = meta.turns[meta.turn]
      meta.turn = turn
      const animations = [
        current !== undefined && timing(current, {
          time,
          toValue: 1,
          duration,
        }),
        prev !== undefined && timing(prev, {
          time,
          toValue: 0,
          duration,
        })
      ]
      requestAnimationFrame(() => {
        Animated.parallel(animations).start()
      })

    }
  }

  const status = (time, seatId, status) => {
    const meta = metadate[seatId]
    if (meta) {
      if (status === 'sitOut' || meta.status === 'sitOut') {
        const toValue = (status === 'sitOut' && 1) || (meta.status === 'sitOut' && 0)
        meta.status = status
        requestAnimationFrame(() => {
          timing(meta.sitOut, {
            time,
            toValue,
            duration: 200,
          }).start()
        })
      }
    }
  }

  const hide = (time, seatId) => {
    const meta = metadate[seatId]
    if (meta) {
      requestAnimationFrame(() => {
        timing(meta.value, {
          time,
          toValue: 0,
          duration: 200,
        }).start()
      })
    }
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

  useImperativeHandle(ref, () => ({ hide, show, turn, status, balance }))

  return (
    <>
      {metadate.map((meta, key) => {
        const user = users[key]
        return (
          <PlayerBadge
            key={key}
            user={user}
            sitOut={meta.sitOut}
            turns={meta.turns}
            value={meta.value}
            point={meta.point}
            onPress={onPress}
          />
        )
      })}
    </>
  )

}), () => true)
