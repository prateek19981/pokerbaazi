import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo } from 'react'
import { Animated, Easing, View, ViewStyle } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, CustomTextInput, CustomTouchableOpacity, IconAvatar } from '@components'
import { Device, getAvatarIcon, images, isNumber } from '@utils'
import { colors } from '@theme'

import { BlockPlayerProps, BlockPlayerRef, PlayerProps } from './block-player.props'
import { scaleAvatar, styles } from './block-player.styles'
import { useStores } from '@models'

const and = (...args) => args.reduce((prev, c) => (prev ? Animated.multiply(prev, c) : c), null)

const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)

const getBadgeStyle = (turn) => {
  if (turn) {
    return styles[upperFirst(turn)]
  }
}

const getBadgeTextStyle = (turn) => {
  if (turn) {
    return styles[upperFirst(turn) + "Text"]
  }
}

const imageAction = {
  seatStatusImage: {
    none: images['image_seat_plus'],
    empty: images['image_seat_empty'],
    reserved: images['image_seat_reserved']
  },
  userStatusImage: {
    sitOut: images['image_sitting_out'],
  }
}

const badgeActions = [
  { value: 'call', title: 'Call', black: false, big: false },
  { value: 'fold', title: 'Fold', black: false, big: false },
  { value: 'raise', title: 'Raise', black: false, big: false },
  { value: 'check', title: 'Check', black: false, big: false },
  { value: 'allin', title: 'All in', black: false, big: false },
  { value: 'straddle', title: 'Straddle', black: false, big: false },
  { value: 'muck', title: 'Muck', black: true, big: true },
  { value: 'sb', title: 'SB', black: false, big: false },
  { value: 'bb', title: 'BB', black: false, big: false },
  { value: 'waitingForBlinds', title: 'Waiting for Blinds', black: true, big: false },
  { value: 'waitingForRebuy', title: 'Waiting For Rebuy', black: true, big: false }
]

const otherBadgeActions = [
  { value: 'extraTime', title: 'Extra Time', black: true, big: false },
  { value: 'disconnectedTime', title: 'Disconnect Time', black: true, big: false }
]

const badgeLabelsType = [
  { value: 'action', }, { value: 'otherAction' }
]

export const Player: React.FunctionComponent<PlayerProps> = memo(props => {
  const { seatId, onPress, point, status, visible, blockOpacity, playerRef, isZoom, onLongPressHandler } = props

  const anim = useMemo(() => {
    const _scaleAvatar = isZoom ? 0 : scaleAvatar
    return {
      container: {
        opacity: Animated.multiply(blockOpacity, visible),
        transform: [
          { translateX: point.x },
          { translateY: point.y },
          { scale: Animated.add(_scaleAvatar, Animated.multiply(visible, 1 - _scaleAvatar)) },
        ]
      } as Animated.WithAnimatedObject<ViewStyle>,
      status: {
        transform: [
          { scale: status.userStatusImage },
        ]
      },
      cross: {
        opacity: Animated.multiply(blockOpacity, Animated.subtract(1, visible)),
        // TODO - Need to verify the translation formula.
        transform: [
          { translateY: point.y },
          { translateX: point.x },
          // { translateX: Animated.add(point.x, Animated.multiply(6 * Device.tableScale, Animated.diffClamp(point.x, -1, 1))) },
          // {
          //   translateY: Animated.add(point.y, Animated.multiply(45 * Device.tableScale,
          //     Animated.diffClamp(Animated.subtract(point.y, (Device.tableHeight - 150) / 2), 0, 1)
          //   ))
          // },
          { scale: status.seatStatusImage }
        ],
      },
      blackout: {
        opacity: and(visible, status.isFade)
      },
    }
  }, [point, status, visible])

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatId)
  }, [onPress, seatId])

  const seatStatus = useMemo(
    () => (
      <Animated.View style={[styles.SeatStatus, anim.container, anim.cross]}>
        <CustomImage ref={playerRef.seatStatusImageRef} source={images['image_seat_plus']} style={styles.SeatStatusIcon}/>
      </Animated.View>
    ),
    [anim]
  )

  const badgeLabelsComponent = useMemo(() => badgeLabelsType.map(({ value }) => {
    const userStatus = status[value]
    const animatedValue = and(visible, userStatus.value)
    return (
      <Animated.View
        key={value}
        ref={userStatus.viewRef}
        style={[
          styles.BadgeLabelContainer,
          { opacity: Animated.multiply(blockOpacity, animatedValue) }
        ]}
      >
        <CustomTextInput
          ref={userStatus.inputRef}
          style={styles.BadgeBlackText}
          underlineColorAndroid={null}
          textAlignVertical={'center'}
          editable={false}
        />
      </Animated.View>
    )

  }), [])

  return (
    <>
      {seatStatus}

      <Animated.View
        style={[
          styles.Container,
          styles.ImageContainer,
          anim.container
        ]}
      >
        <CustomImageBackground source={images['image_sun_flare']} style={styles.AvatarContainer}>
          <IconAvatar ref={playerRef.avatarRef} animated={true} icon={getAvatarIcon()} style={styles.AvatarInner} />

          <Animated.View style={[styles.AvatarInner, styles.Blackout, anim.blackout]} />

          {/*  User Status */}
          <Animated.View style={[styles.StatusContainer, anim.status]}>
            <CustomImage ref={playerRef.userStatusImageRef} source={images['sitting-out']} style={styles.UserStatusIcon}/>
          </Animated.View>

        </CustomImageBackground>
        <CustomImage ref={playerRef.fireRimRef} source={images['image_fire_rim']} style={styles.FireRimImage}/>
      </Animated.View>

      {/* ---------------------> Badge <---------------------- */}

      <Animated.View
        ref={playerRef.containerRef}
        style={[
          styles.Container,
          styles.BadgeContainer,
          anim.container,
        ]}
      >
        <Animated.View ref={playerRef.blackoutRef} style={[styles.BadgeContainer, styles.BadgeBlackOutContainer, styles.Blackout, anim.blackout]} />

        {badgeLabelsComponent}

        <View ref={playerRef.noteIndicatorRef} style={styles.NoteIndicatorBlock}>
          <CustomText style={styles.NoteIndicatorText}>N</CustomText>
        </View>
        <CustomTextInput ref={playerRef.nameRef} numberOfLines={1} style={styles.BadgeTitle} editable={false} underlineColorAndroid={null}/>
        <CustomImage
          source={images['image_divider']}
          style={styles.Divider}
        />
        <CustomTextInput ref={playerRef.balanceRef} style={styles.BadgeMoney} editable={false} underlineColorAndroid={null}/>
      </Animated.View>

      <CustomTouchableOpacity style={[styles.Container, styles.TouchableContainer, anim.container]} onPress={onPressHandler} onLongPress={onLongPressHandler} activeOpacity={1}/>
    </>
  )
})

export const BlockPlayer: React.FunctionComponent<BlockPlayerProps> = memo(
  forwardRef((props: BlockPlayerProps, ref: Ref<BlockPlayerRef>) => {
    const {
      points,
      onPress,
      onStatusAnimationStart,
      onStatusAnimationEnd,
      onHideAnimationStart,
      onHideAnimationEnd,
      onShowAnimationStart,
      onShowAnimationEnd,
      duration,
      blocksCommonValues,
      isZoom
    } = props
    const store = useStores()
    const table = store.PokerTables.activeTable

    const metadata = useMemo(() => points.playerImages.map((point, index) => {
      const statusAnimated = null // Keeps reference of the animation running to show or hide badge
      const playerSeated = false

      const playerRef = {
        avatarRef: { current: null },
        userStatusImageRef: { current: null }, // Status image on user avatar
        seatStatusImageRef: { current: null }, // Status image on empty seat
        nameRef: { current: null }, // Username in badge
        balanceRef: { current: null }, // User's balance in badge
        containerRef: { current: null }, // Badge container
        noteIndicatorRef: { current: null }, // User badge notes indicator
        blackoutRef: { current: null }, // Black overlay
        fireRimRef: { current: null } // Avatar background/rim
      }

      const visible = blocksCommonValues.animatedValues.seatsTaken[index] // Manage visibility of whole block

      const status = {
        isFade: new Animated.Value(0),
        seatStatusImage: new Animated.Value(1),
        userStatusImage: new Animated.Value(0),
        statusName: 'none',
        statusType: 'seatStatusImage',
        action: { value: new Animated.Value(0), viewRef: { current: null }, inputRef: { current: null } },
        otherAction: { value: new Animated.Value(0), viewRef: { current: null }, inputRef: { current: null } },
      }

      const setImageStatus = (statusName: string) => {
        if (statusName in imageAction.userStatusImage) { // Setting user image status
          playerRef.userStatusImageRef.current && playerRef.userStatusImageRef.current.setNativeProps({ source: imageAction.userStatusImage[statusName] })
        } else if (statusName in imageAction.seatStatusImage) { // Setting seat image status
          if ((blocksCommonValues.values.currentUserSeated && statusName === 'none') || blocksCommonValues.values.isTourney || blocksCommonValues.values.isZoomGame) {
            playerRef.seatStatusImageRef.current && playerRef.seatStatusImageRef.current.setNativeProps({ source: imageAction.seatStatusImage['empty'] })
          } else {
            playerRef.seatStatusImageRef.current && playerRef.seatStatusImageRef.current.setNativeProps({ source: imageAction.seatStatusImage[statusName] })
          }
        } else {
          // Uncomment this to debug missing/unhandled statuses
          // Logger.warn('Status not found', statusName)
        }
      }

      const setBorderColor = (userId?: number, userNotes = [], userName = '') => {
        const colorRegex = /^#([0-9A-F]{3}){1,2}$/i
        const userNote = table?.newGameEngine ? userNotes.find(user => user.userName === userName) : userNotes.find(user => user.userId === userId)
        if (userNote) {
          if (userNote.color && colorRegex.test(userNote.color)) {
            playerRef.containerRef.current && playerRef.containerRef.current.setNativeProps({ borderColor: userNote.color, borderWidth: 1.5 })
          } else if (userNote?.color === '') {
            playerRef.containerRef.current && playerRef.containerRef.current.setNativeProps({
              borderColor: colors.palette.grey70,
              borderWidth: 0.5 * Device.tableScale
            })
          }

          if (userNote.message) {
            playerRef.noteIndicatorRef.current && playerRef.noteIndicatorRef.current.setNativeProps({ display: 'flex', opacity: 1 })
          } else {
            playerRef.noteIndicatorRef.current && playerRef.noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })
          }
        } else {
          // Clearing out left-over border due to disconnection
          playerRef.containerRef.current && playerRef.containerRef.current.setNativeProps({
            borderColor: colors.palette.grey70,
            borderWidth: 0.5 * Device.tableScale
          })
          playerRef.noteIndicatorRef.current && playerRef.noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })
        }
      }

      // This will track the current action/status of user, the value param here will decide whether the badge will fade or not
      const statusName = { label: 'none', type: 'action', value: new Animated.Value(0) }

      const setName = (name?: string) => {
        name = (name && name.length > 10) ? `${name.split('').splice(0, 7).join('')}...` : name
        playerRef.nameRef.current && playerRef.nameRef.current.setNativeProps({ text: `${name || ''}` })
      }

      const setBalance = (balance?: string) => {
        playerRef.balanceRef.current && playerRef.balanceRef.current.setNativeProps({ text: `${balance || '0'}` })
      }

      const setBadgeStatus = (userStatus: string, value: string) => {
        if (!status[userStatus]) return

        if (value === 'waitingForBlinds') {
          status[userStatus].inputRef.current && status[userStatus].inputRef.current.setNativeProps({ text: '' })
          status[userStatus].viewRef.current && status[userStatus].viewRef.current.setNativeProps({ style: { backgroundColor: colors.transparent } })
        } else {
          const isBlack = [...otherBadgeActions, ...badgeActions].find(val => val.value === value)?.black // Finding badges with black background
          const isBig = [...otherBadgeActions, ...badgeActions].find(val => val.value === value)?.big // Finding badges with black background and increased height
          const viewStyle = isBlack ? styles.BadgeBlack : { ...styles.LastTurnBadge, ...getBadgeStyle(value) }
          const inputStyle = isBlack ? (isBig ? styles.BadgeBlackTextBig : styles.BadgeBlackText) : { ...styles.LastTurnBadgeText, ...getBadgeTextStyle(value) }
          const statusValue = [...otherBadgeActions, ...badgeActions].find(val => val.value === value)?.title || ''

          if (status[userStatus] && statusValue) {
            status[userStatus].viewRef.current && status[userStatus].viewRef.current.setNativeProps({ style: viewStyle })
            status[userStatus].inputRef.current && status[userStatus].inputRef.current.setNativeProps({ style: inputStyle })
            status[userStatus].inputRef.current && status[userStatus].inputRef.current.setNativeProps({ text: `${statusValue}` })
          }
        }
      }

      const setAvatar = (avatarId?: number) => { playerRef.avatarRef.current?.setIcon(getAvatarIcon(avatarId, store)) }

      const setUserOnFire = (onFire: boolean) => {
        playerRef.fireRimRef.current && playerRef.fireRimRef.current.setNativeProps({ opacity: onFire ? 1 : 0 })
      }

      return {
        playerRef,
        statusAnimated,
        playerSeated,
        setBadgeStatus,
        setAvatar,
        setImageStatus,
        point,
        visible,
        status,
        statusName,
        setName,
        setBalance,
        setBorderColor,
        setUserOnFire
      }
    }), [points])

    const turns = ['call', 'fold', 'raise', 'allin', 'check', 'straddle', 'sb', 'bb', 'muck', 'waitingForRebuy']

    const setEmpty = (showEmpty: boolean) => {
      metadata.forEach(meta => {
        meta.playerRef.seatStatusImageRef.current.setNativeProps({ source: imageAction.seatStatusImage[showEmpty ? 'empty' : 'none'] })
      })
    }

    const status = (time: number, seatId: number, statusName: string, isSitOut = false) => {
      const meta = metadata[seatId]
      if (meta) {
        // if (meta.statusName.label === 'fold' && !forceRemoveFold) return // Only resetting fold state when new game starts

        // This is for handling the use case when user rejoins in a Tournament
        // only for this case, we will get 'rejoin' status
        // Do nothing if user is folded and rejoins
        // Changing status to none so that user will be active when user is 'sit-out' and rejoins
        // Ignore in case of zoom if user is folded and statusName is inuse coming from seat-info
        if (meta.statusName.label === 'fold' && (statusName === 'rejoin' || statusName === "inuse")) return

        if ((meta.statusName.label === 'sitOut' || !isSitOut) && statusName === 'rejoin') {
          statusName = 'none'
        }

        // if(meta.sta)

        // Fade player image and badge
        if (['fold', 'waitingForBlinds', 'sitOut', 'disconnected'].includes(statusName) || isSitOut) {
          meta.status.isFade.setValue(1)
        } else {
          meta.status.isFade.setValue(0)
        }

        // Return if we receive same status name
        // Here none is made exception, because to remove reserve status from image in case of auto buyIn closes
        if (meta.status.statusName === statusName && meta.statusName.label === statusName && statusName !== 'none') return

        if (turns.includes(statusName)) {
          meta.status['otherAction'].value.setValue(0) // Removing extra timer and disconnected timer badge when we receive any turn badge
        }

        // Finding user status for badge
        let userBadgeStatus = null

        if (badgeActions.find(val => val.value === statusName)) {
          userBadgeStatus = 'action'
        } else if (otherBadgeActions.find(val => val.value === statusName)) {
          userBadgeStatus = 'otherAction'
        }

        // If user gets status of none i.e. active in the game and user was previously in waitingForBlinds then hide waitingForBlinds badge
        // Maybe manage this exception in better way
        if (statusName === 'none' && meta.statusName.label === 'waitingForBlinds') {
          meta.status['action'].value.setValue(0)
        }

        // Below is to store the current status/action of the user
        if (statusName !== 'none') { // If status is not none then only set badge
          meta.statusName.label = statusName
          meta.statusName.type = userBadgeStatus
        }

        // Below block is just for animation and setting the status/badge
        if (userBadgeStatus) {
          const current = meta.status[userBadgeStatus].value

          if (isNumber(time) && time < duration.PLAYER_BADGE_HIDE) {
            onStatusAnimationStart && onStatusAnimationStart()
            if (meta.statusAnimated) {
              meta.statusAnimated.stop()
            }

            if (time > 0) {
              current && current.setValue(time / duration.PLAYER_BADGE_HIDE)
            }

            Animated.timing(current, {
              // This animation has one another animation in its callback, to attain badge opacity from 1 to 0 then from 0 to 1
              toValue: 0,
              duration: (duration.PLAYER_BADGE_HIDE - time) / 2,
              easing: Easing.linear,
              useNativeDriver: true
            }).start(({ finished }) => {
              if (finished) {
                meta.setBadgeStatus(userBadgeStatus, statusName)
              }
              meta.statusAnimated = null
              onStatusAnimationEnd && onStatusAnimationEnd()

              Animated.timing(current, {
                toValue: 1,
                duration: (duration.PLAYER_BADGE_SHOW - time) / 2,
                easing: Easing.linear,
                useNativeDriver: true
              }).start()
            })

          } else {
            meta.setBadgeStatus(userBadgeStatus, statusName)
            current && current.setValue(1)
          }
        }

        // Finding user status for image
        let userImageStatus

        if ([...turns, 'none', 'waitingForBlinds'].includes(statusName)) {
          meta.status.userStatusImage.setValue(0)
        }
        if (['none', 'empty', 'reserved'].includes(statusName)) {
          userImageStatus = 'seatStatusImage'
        } else if (['sitOut'].includes(statusName) || isSitOut) {
          userImageStatus = 'userStatusImage'
        }

        if (userImageStatus) {

          const currentStatus = meta.status[userImageStatus]
          const prvStatus = meta.status[meta.status.statusType]

          meta.status.statusName = statusName
          meta.status.statusType = userImageStatus

          if (isNumber(time) && time < duration.PLAYER_IMAGE_STATUS) {

            if (meta.statusAnimated) {
              meta.statusAnimated.stop()
            }

            if (time > 0) {
              prvStatus && prvStatus.setValue(time / duration.PLAYER_IMAGE_STATUS)
            }

            meta.statusAnimated = prvStatus && Animated.timing(prvStatus, {
              // This animation has one another animation in its callback, to attain badge opacity from 1 to 0 then from 0 to 1
              toValue: 0,
              duration: (duration.PLAYER_IMAGE_STATUS - time) / 2,
              easing: Easing.linear,
              useNativeDriver: true,
            }).start(({ finished }) => {

              if (finished) {
              // Setting empty seat if user is seating or game is tourney
                meta.setImageStatus(isSitOut ? 'sitOut' : statusName)
              }
              meta.statusAnimated = null
              onStatusAnimationEnd && onStatusAnimationEnd()

              currentStatus && Animated.timing(currentStatus, {
                toValue: 1,
                duration: (duration.PLAYER_IMAGE_STATUS - time) / 2,
                easing: Easing.linear,
                useNativeDriver: true,
              }).start()
            })

          } else {
            meta.setImageStatus(isSitOut ? 'sitOut' : statusName)
            prvStatus && prvStatus.setValue(0) // Hide previous status
            currentStatus && currentStatus.setValue(1) // Show current status
          }
        }
      }
    }

    const clean = (roundResp = false, flipResp = false, resetResp = false) => {
      for (let i = 0; i < metadata.length; i++) {
        if (flipResp && (['fold', 'muck'].includes(metadata[i].statusName.label))) {
          continue
        }
        if (roundResp && (metadata[i].statusName.label === 'fold' || metadata[i].statusName.label === 'allin')) {
          continue
        }

        const otherStatus = metadata[i].status['otherAction']
        otherStatus && otherStatus.value.setValue(0)

        if (metadata[i].statusName.label !== 'waitingForBlinds') {
          const status = metadata[i].status['action']
          status.value && status.value.setValue(0)
          metadata[i].statusName.label = 'none'
          metadata[i].statusName.type = 'action'
        }
      }

      metadata.forEach((meta) => {
        if (!['waitingForBlinds', 'sitOut'].includes(meta.status.statusName)) {
          let statusType
          if (['none', 'empty', 'reserved'].includes(meta.status.statusType)) {
            statusType = 'seatStatusImage'
          } else if (['sitOut', 'waitingForBlinds', 'fold'].includes(meta.status.statusType)) {
            statusType = 'userStatusImage'
          }

          meta.status[statusType] && meta.status[statusType].setValue(0)
          resetResp && meta.status.isFade.setValue(0)
          meta.status.statusName = 'none'
          meta.status.statusType = 'seatStatusImage'
        } else {

        }
      })
    }

    const show = (time: number, user, userNotes) => {
      const meta = metadata[user.seatId]
      if (meta) {
        onShowAnimationStart && onShowAnimationStart()
        if (blocksCommonValues.values.currentUserSeated || blocksCommonValues.values.isTourney || blocksCommonValues.values.isZoomGame) {
          setEmpty(true)
        }
        status(time, user.seatId, user.state, user.isSitOut)
        meta.setName(user.username)
        meta.setBalance(user.stake)
        !blocksCommonValues.values.isAnonymousTable && meta.setBorderColor(user.userId, userNotes, user.username)
        meta.setAvatar(user.avatarId)
        meta.playerSeated = true

        if (isNumber(time) && time < duration.PLAYER_IMAGE_SHOW) {
          time > 0 && meta.visible.setValue(time / duration.PLAYER_IMAGE_SHOW)
          Animated.timing(meta.visible, {
            toValue: 1,
            duration: duration.PLAYER_IMAGE_SHOW - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            onShowAnimationEnd && onShowAnimationEnd()
          })
        } else {
          meta.visible.setValue(1)
        }
      }
    }

    const hide = (time: number, seatId: number) => {

      const meta = metadata[seatId]

      if (blocksCommonValues.values.currentUserSeated || blocksCommonValues.values.isTourney || blocksCommonValues.values.isZoomGame) {
        setEmpty(true)
      } else {
        setEmpty(false)
      }

      if (meta) {

        meta.status.statusName = null
        meta.status.statusType = 'seatStatusImage'
        meta.playerSeated = false

        const update = () => {
          meta.playerRef.nameRef.current && meta.playerRef.nameRef.current.setNativeProps('')
          meta.playerRef.balanceRef.current && meta.playerRef.balanceRef.current.setNativeProps('0')
          meta.playerRef.containerRef.current && meta.playerRef.containerRef.current.setNativeProps({
            borderColor: colors.palette.grey70,
            borderWidth: 0.5 * Device.tableScale
          })
          meta.playerRef.noteIndicatorRef.current && meta.playerRef.noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })
        }

        if (isNumber(time) && time < duration.PLAYER_IMAGE_HIDE) {
          const start = 1 - (time / duration.PLAYER_IMAGE_HIDE)
          time > 0 && meta.visible.setValue(start)
          onHideAnimationStart && onHideAnimationStart()
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: duration.PLAYER_IMAGE_HIDE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            update()
            meta.setAvatar()
            meta.status.seatStatusImage.setValue(1)
            onHideAnimationEnd && onHideAnimationEnd()
          })
        } else {
          meta.visible.setValue(0)
          update()
          meta.setAvatar()
          meta.status.seatStatusImage.setValue(1)
        }
      }
    }

    const showMultiple = (time, users, userNotes, isZoom) => {
      const animArray = []
      // For zoom always setEmpty
      if (isZoom) {
        setEmpty(true)
      }
      users.forEach(user => {
        const meta = metadata[user.seatId]
        if (meta) {
          onShowAnimationStart && onShowAnimationStart()

          meta.setBalance(user.stake)
          if (!meta.playerSeated) {
            status(time, user.seatId, user.state, user.isSitOut)
            meta.setName(user.username)
            !blocksCommonValues.values.isAnonymousTable && meta.setBorderColor(user.userId, userNotes, user.username)
            meta.setAvatar(user.avatarId)
            meta.playerSeated = true
            if (isNumber(time) && time < duration.PLAYER_IMAGE_SHOW_MULTIPLE) {
              time > 0 && meta.visible.setValue(time / duration.PLAYER_IMAGE_SHOW_MULTIPLE)
              animArray.push(Animated.timing(meta.visible, {
                toValue: 1,
                duration: duration.PLAYER_IMAGE_SHOW_MULTIPLE - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }))
            } else {
              meta.visible.setValue(1)
            }
          }
        }
      })
      Animated.parallel(animArray).start(() => {
        onShowAnimationEnd && onShowAnimationEnd()
      })
    }

    const hideMultiple = (time:number, seatIdArr:[]) => {
      const animArr = []
      if (blocksCommonValues.values.currentUserSeated || blocksCommonValues.values.isTourney || blocksCommonValues.values.isZoomGame) {
        setEmpty(true)
      } else {
        setEmpty(false)
      }
      seatIdArr.forEach(seatId => {
        const meta = metadata[seatId]
        if (meta) {

          meta.status.statusName = null
          meta.status.statusType = 'seatStatusImage'
          meta.playerSeated = false

          const update = () => {
            meta.playerRef.nameRef.current && meta.playerRef.nameRef.current.setNativeProps('')
            meta.playerRef.balanceRef.current && meta.playerRef.balanceRef.current.setNativeProps('0')
            meta.playerRef.containerRef.current && meta.playerRef.containerRef.current.setNativeProps({
              borderColor: colors.palette.grey70,
              borderWidth: 0.5 * Device.tableScale
            })
            meta.playerRef.noteIndicatorRef.current && meta.playerRef.noteIndicatorRef.current.setNativeProps({ display: 'none', opacity: 0 })

            meta.setAvatar()
            meta.status.seatStatusImage.setValue(1)
            onHideAnimationEnd && onHideAnimationEnd()
          }

          if (isNumber(time) && time < duration.PLAYER_IMAGE_HIDE_MULTIPLE) {
            const start = 1 - (time / duration.PLAYER_IMAGE_HIDE_MULTIPLE)
            time > 0 && meta.visible.setValue(start)
            onHideAnimationStart && onHideAnimationStart()
            animArr.push({
              anim: Animated.timing(meta.visible, {
                toValue: 0,
                duration: duration.PLAYER_IMAGE_HIDE_MULTIPLE - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
              fn: update
            })
          } else {
            meta.visible.setValue(0)
            update()
            meta.setAvatar()
            meta.status.seatStatusImage.setValue(1)
          }
        }
      })

      Animated.parallel(animArr.map(i => i.anim)).start(() => {
        animArr.forEach(({ fn }) => {
          fn()
        })
      })

    }

    const init = (time: number | null, userInfo = [], userNotes = [], clear = false) => {
      if (clear) { // Updating table seats on reconnection, when some user leaves on disconnection
        metadata.forEach((_, index) => {
          if (!userInfo.find(user => user.seatId === index)) {
            hide(null, index)
          }
        })
      }

      if (blocksCommonValues.values.currentUserSeated || blocksCommonValues.values.isTourney || blocksCommonValues.values.isZoomGame) {
        setEmpty(true)
      } else {
        setEmpty(false)
      }

      userInfo.forEach(user => {
        const meta = metadata[user.seatId]
        if (meta) {
          meta.setName(user.username)
          meta.setBalance(user.stake)
          !blocksCommonValues.values.isAnonymousTable && meta.setBorderColor(user.userId, userNotes, user.username)
          meta.setAvatar(user.avatarId)
          status(time, user.seatId, user.state, user.isSitOut)
          meta.visible.setValue(1)
          meta.setUserOnFire(user.isOnFire)
        }
      })
    }

    const update = (time, userInfo) => {
      userInfo.forEach(user => {
        const meta = metadata[user.seatId]
        if (meta) {
          meta.setBalance(user.stake)
          if (['muck', 'sitOut'].includes(user.state) || user.isSitOut) {
            status(time, user.seatId, user.state, user.isSitOut)
          }
        }
      })
    }

    const updateAvatar = (user) => {
      const meta = metadata[user.seatId]
      if (meta) {
        meta.setAvatar(user.avatarId)
      }
    }

    const balance = (amounts = []) => {
      amounts.forEach(({ seatId, balance }) => {
        const meta = metadata[seatId]
        meta && meta.setBalance(balance)
      })
    }

    const updateBorder = (seatId, params) => {
      const { userId, userName, userNotes } = params
      const meta = metadata[seatId]
      !blocksCommonValues.values.isAnonymousTable && meta && meta.setBorderColor(userId, userNotes, userName)
    }

    const setOnFire = (seatIds = []) => {
      metadata.forEach((meta, seatId) => meta.setUserOnFire(seatIds.includes(seatId)))
    }

    useImperativeHandle(ref, () => ({
      init,
      show,
      hide,
      showMultiple,
      hideMultiple,
      status,
      clean,
      updateAvatar,
      balance,
      updateBorder,
      setOnFire,
      update
    }))

    return (
      <>
        {metadata.map((meta, key) => (
          <Player
            key={`player-image-${key}`}
            seatId={key}
            blockOpacity={points.seatOpacity}
            visible={meta.visible}
            point={meta.point}
            status={meta.status}
            onPress={onPress}
            statusName={meta.statusName}
            playerRef={meta.playerRef}
            isZoom={isZoom}
            onLongPressHandler={store.PokerTables.formatBalance}
          />
        ))}
      </>
    )
  }),
  () => true
)
