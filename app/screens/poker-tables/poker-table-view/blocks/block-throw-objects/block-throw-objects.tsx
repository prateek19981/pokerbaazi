import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'

import { CustomTouchableOpacity, LottieView } from '@components'

import Preset from '../../../poker-modals/poker-modal-player-details/poker-modal-player-details.presets'
import { DURATION_BLOCKS, Z_INDEX_BLOCKS } from '../../poker-table-view.config'

import { BlockThrowObjectsProps, BlockThrowObjectsRef, ThrowObjectProps } from './block-throw-objects.props'
import { styles } from './block-throw-objects.styles'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(CustomTouchableOpacity)

const ThrowObject = memo(
  forwardRef((props: ThrowObjectProps, ref: any) => {
    const { seatId, points, onThrowObjectPress } = props

    const point = points.throwObjects[seatId]

    const [throwObjectSource, setThrowObjectSource] = useState({
      lottieSource: Preset.throwingObjects[0].source,
      stubImage: Preset.throwingObjects[0].image,
      selfObject: false,
    })

    const lottieRef = useRef([]).current
    const opacity = useRef(new Animated.Value(0)).current
    const scale = useRef(new Animated.Value(0)).current
    const throwObjectAnimatedContainerRef = useRef<Array<any>>([]).current
    const activeSeatId = useRef(seatId)

    const translateX = point.x
    const translateY = point.y

    const anim = useMemo(() => {
      const transform = [
        { translateX },
        { translateY },
        { scale }
      ]
      return {
        transform,
      }
    }, [point])

    const setObjectId = useCallback((id:number, selfObject:boolean) => {

      const throwingObject = Preset.throwingObjects.find(throwingObject => throwingObject.id === id)

      setThrowObjectSource({
        lottieSource: throwingObject?.source || Preset.throwingObjects[0].source,
        stubImage: throwingObject?.image || Preset.throwingObjects[0].image,
        selfObject,
      })
    }, [throwObjectSource])

    const hideThrowingObject = useRef(() => {

      lottieRef[seatId] && lottieRef[seatId].pause()
      lottieRef[seatId] && lottieRef[seatId].reset()
      // Changing zIndex to move behind user avatar
      // https://github.com/airbnb/lottie-android/issues/1387
      // https://sentry.io/organizations/pokerbaazi/issues/2377499676/?project=5711406&query=is%3Aunresolved+user.username%3ADreamabd17&statsPeriod=14d
      scale.setValue(0)
      throwObjectAnimatedContainerRef[seatId] && throwObjectAnimatedContainerRef[seatId].setNativeProps({ style: { zIndex: 0 } })

      activeSeatId.current = seatId
      points.resetThrowingObject(seatId)

    }).current

    const fadeOutThrowingObject = () => {

      lottieRef[seatId] && lottieRef[seatId].play()
      Animated.timing(opacity, {
        toValue: 1,
        duration: DURATION_BLOCKS.THROW_OBJECT_HIDE,
        delay: DURATION_BLOCKS.THROW_OBJECT_ANIMATION,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(hideThrowingObject)
    }

    const moveThrowingObject = (toSeatId) => {
      activeSeatId.current = toSeatId
      points.moveThrowingObject({
        fromSeatIndex: seatId,
        toSeatIndex: toSeatId,
        duration: DURATION_BLOCKS.THROW_OBJECT_TRAVEL
      }, fadeOutThrowingObject)
    }

    const throwObject = useRef((toSeatId: number) => {
      opacity.stopAnimation()
      scale.setValue(1)
      // Changing zIndex to move in front of user avatar
      throwObjectAnimatedContainerRef[seatId] &&
      throwObjectAnimatedContainerRef[seatId].setNativeProps({ style: { zIndex: Z_INDEX_BLOCKS.THROW_OBJECT } })

      Animated.timing(opacity, {
        toValue: 1,
        duration: DURATION_BLOCKS.THROW_OBJECT_SHOW,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => moveThrowingObject(toSeatId))

    }).current

    const onPress = useRef(() => {
      onThrowObjectPress(activeSeatId.current)
    }).current

    useImperativeHandle(ref, () => ({ setObjectId, hideThrowingObject, throwObject }))

    return (
      <AnimatedTouchableOpacity
        ref={(ref) => { throwObjectAnimatedContainerRef[seatId] = ref }}
        onPress={onPress}
        style={[
          styles.AnimatedContainer,
          throwObjectSource.selfObject && styles.AnimatedSelfContainer,
          { transform: anim.transform, opacity },
        ]}
        activeOpacity={1}
      >
        <LottieView
          loop={false}
          ref={(ref) => { lottieRef[seatId] = ref }}
          source={throwObjectSource.lottieSource}
          stubImage={throwObjectSource.stubImage}
          style={[styles.LottieView, throwObjectSource.selfObject && styles.LottieSelfView]}
        />
      </AnimatedTouchableOpacity>
    )
  }),
)

export const BlockThrowObjects: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockThrowObjectsProps, ref: Ref<BlockThrowObjectsRef>) => {
    const { points, onPress } = props

    const throwObjectComponentRef = useRef<any>([]).current

    const hide = useRef((seatId) => {
      throwObjectComponentRef[seatId] && throwObjectComponentRef[seatId].hideThrowingObject()
    }).current

    const show = useRef((fromSeatId: number, toSeatId: number, objectId: number, selfObject = false) => {
      throwObjectComponentRef[fromSeatId] && throwObjectComponentRef[fromSeatId].setObjectId(objectId, selfObject)
      throwObjectComponentRef[fromSeatId] && throwObjectComponentRef[fromSeatId].throwObject(toSeatId)
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {points.playerImages.map((point, key) => (
          <ThrowObject
            ref={(ref) => { throwObjectComponentRef[key] = ref }}
            key={`throw-object-${key}`}
            seatId={key}
            points={points}
            onThrowObjectPress={onPress}
          />
        ))}
      </>
    )
  }),
)
