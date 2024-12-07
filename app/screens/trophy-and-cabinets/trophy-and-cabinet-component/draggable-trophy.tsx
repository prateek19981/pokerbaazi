import { CustomTouchableOpacity } from '@components'
import { Portal } from '@gorhom/portal'
import { StoreRef } from '@models'
import { AppHaptics, AudioPlayer, Logger, SoundType } from '@utils'
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated'
import { styles } from '../trophy-and-cabinet.styles'

interface DraggableTrophyProps {
  id?: number
  imageStyle?: object
  nameStyle?: object
  dropZoneRefs: React.MutableRefObject<{ x: number; y: number; width: number; height: number; trophy: null }[]>
  nameOpacityRef: React.MutableRefObject<SharedValue<number>[]>
  name?: string
  trophiesRef: React.MutableRefObject<any[]>
  activeDropZones: React.MutableRefObject<boolean[]>
  imageName: string | { uri: string }
  onDragEnd: (index: number | string, id: number, imageName: string | { uri: string }, name: string) => void
  dropRef?: React.MutableRefObject<any[]>
  isShaking: boolean
  scaleFactor?: number
  carouselLayout: { x: number; y: number; height: number; width: number }
  index: number
  filledImageOpacitiesRef: React.MutableRefObject<SharedValue<number>[]>
  type: string
  isDraggable?: boolean
  onTrophyPress?: (id: number) => void
  setShakeId: any
}

export const DraggableTrophy = forwardRef(
  (
    {
      id,
      imageStyle,
      dropZoneRefs,
      nameOpacityRef,
      name,
      imageName,
      onDragEnd,
      carouselLayout,
      index,
      filledImageOpacitiesRef,
      type,
      isDraggable = true,
      onTrophyPress,
      setShakeId
    }: DraggableTrophyProps,
    selfRef
  ) => {
    const translateX = useSharedValue(0)
    const translateY = useSharedValue(0)
    const rotateZ = useSharedValue(0)
    const scale = useSharedValue(1)
    const isDragging = useSharedValue(false)
    const shakeAnimation = useSharedValue(0) // For shaking animation
    const [isDraggingState, setIsDraggingState] = useState(false)

    const trophyRef = useRef<Animated.View>(null)
    const trophyCoordinate = useRef({ x: 0, y: 0, height: 0, width: 0 })
    const selfZoneIndex = useRef(-1)

    const shake = (): void => {
      shakeAnimation.value = withSpring(20)
    }

    const resetShake = (): void => {
      shakeAnimation.value = withSpring(0)
    }

    const shakeStyle = useAnimatedStyle(() => ({
      transform: [{ rotateZ: `${shakeAnimation.value}deg` }]
    }))

    const resetTrophyPosition = (): void => {
      translateX.value = 0
      translateY.value = 0
      selfZoneIndex.current = -1
    }

    const moveCurrentTrophyToIndex = (): void => {
      const zone = dropZoneRefs.current[index]
      if (!zone) {
        resetTrophyPosition()
        return
      }

      const snappedX = zone.x + zone.width / 2 - trophyCoordinate.current.width / 2
      const snappedY = zone.y + (zone.height + 14) / 2 - trophyCoordinate.current.height / 2

      const diffX = snappedX - trophyCoordinate.current.x
      const diffY = snappedY - trophyCoordinate.current.y

      translateX.value = withSpring(diffX)
      translateY.value = withSpring(diffY)
      selfZoneIndex.current = index
      if (nameOpacityRef.current[index].value) {
        nameOpacityRef.current[index].value = withTiming(1, { duration: 500 })
      }
    }

    useImperativeHandle(selfRef, () => ({
      moveCurrentTrophyToIndex,
      shake,
      resetShake
    }))

    const play = useCallback(async (sound: SoundType, force = false) => {
      try {
        await AudioPlayer.playSound(sound, force)
      } catch (err) {
        Logger.error(`Cannot play sound: ${err}`, err)
      }
    }, [])

    const handleDrop = (event: { absoluteX: number; absoluteY: number }, id: number | string, imageName: string | { uri: string }, name: string) => {
      const { absoluteX, absoluteY } = event
      let closestZoneIndex: number | string | null = null
      let minDistance = Infinity
      setIsDraggingState(false)
      dropZoneRefs.current.forEach((zone, index) => {
        if (zone.x > 0 && zone.y > 0) {
          const zoneCenterX = zone.x + zone.width / 2
          const zoneCenterY = zone.y + zone.height / 2
          const distance = Math.sqrt((zoneCenterX - absoluteX) ** 2 + (zoneCenterY - absoluteY) ** 2)

          if (distance < minDistance) {
            closestZoneIndex = index
            minDistance = distance
          }
        }
        if (nameOpacityRef.current[index]) {
          nameOpacityRef.current[index].value = withTiming(1, { duration: 1000 })
        }
      })
      const { x: carouselX, y: carouselY, height: carouselHeight, width: carouselWidth } = carouselLayout
      const carouselCenterX = carouselX + carouselWidth / 2
      const carouselCenterY = carouselY + carouselHeight / 2
      const distanceFromCarousel = Math.sqrt((carouselCenterX - absoluteX) ** 2 + (carouselCenterY - absoluteY) ** 2)
      if (distanceFromCarousel < minDistance) {
        closestZoneIndex = 'CAROUSEL'
        minDistance = distanceFromCarousel
      }
      if (closestZoneIndex === 'CAROUSEL') {
        play('dropOnMetal')
      }
      else {
        play('dropOnWood')
      }

      if (closestZoneIndex !== null) {
        moveCurrentTrophyToIndex()
        onDragEnd(closestZoneIndex, id, imageName, name)
      } else {
        resetTrophyPosition()
      }
    }

    const highlightClosestBox = (event: {absoluteX: number; absoluteY: number}): void => {
      const { absoluteX, absoluteY } = event
      let closestZoneIndex: number | null = null
      let minDistance = Infinity

      dropZoneRefs.current.forEach((zone, zoneIndex: number) => {
        if (zone.x > 0 && zone.y > 0) {
          const zoneCenterX = zone.x + zone.width / 2
          const zoneCenterY = zone.y + zone.height / 2
          const distance = Math.sqrt((zoneCenterX - absoluteX) ** 2 + (zoneCenterY - absoluteY) ** 2)
          if (distance < minDistance) {
            closestZoneIndex = zoneIndex
            minDistance = distance
          }
        }
      })

      const { x: carouselX, y: carouselY, height: carouselHeight, width: carouselWidth } = carouselLayout
      const carouselCenterX = carouselX + carouselWidth / 2
      const carouselCenterY = carouselY + carouselHeight / 2
      const distanceFromCarousel = Math.sqrt((carouselCenterX - absoluteX) ** 2 + (carouselCenterY - absoluteY) ** 2)
      if (distanceFromCarousel < minDistance) {
        closestZoneIndex = null
      }
      if (closestZoneIndex == index){
        setShakeId(-1)
      }
      else {
        setShakeId(closestZoneIndex)
      }
    }

    const panGesture = Gesture.Pan()
      .activateAfterLongPress(200)
      .onStart((event) => {
        if (!isDraggable) return
        if (filledImageOpacitiesRef.current && filledImageOpacitiesRef.current[index]) {
          filledImageOpacitiesRef.current[index].value = withTiming(0, { duration: 500 })
        }
        isDragging.value = true
        runOnJS(AppHaptics.impactAsync)(AppHaptics.ImpactFeedbackStyle.Heavy)
        runOnJS(play)('trophyPick')
        translateX.value = event.absoluteX
        translateY.value = event.absoluteY
        rotateZ.value = withSpring(-20)
        if (nameOpacityRef.current[index]) {
          nameOpacityRef.current[index].value = withTiming(0, { duration: 500 })
        }
        runOnJS(setIsDraggingState)(true)
      })
      .onUpdate((event) => {
        'worklet'
        if (!isDraggable || !isDragging.value) return
        translateX.value = event.absoluteX
        translateY.value = event.absoluteY
        if (carouselLayout) {
          const dragDistance = Math.abs(event.translationY / 2)
          const dragScale = 100 - Math.min(dragDistance, 100)
          scale.value = interpolate(dragScale, [0, 100], [0.8, 1], Extrapolation.EXTEND)
        }
        runOnJS(highlightClosestBox)(event)
      })
      .onEnd((event) => {
        if (!isDraggable || !isDragging.value) return
        isDragging.value = false
        rotateZ.value = withSpring(0)
        runOnJS(handleDrop)(event, id, imageName, name)
      })

    useEffect(() => {
      setTimeout(() => {
        trophyRef.current?.measure((x, y, width, height, pageX, pageY) => {
          trophyCoordinate.current = { x: pageX, y: pageY, width, height }
        })
      }, 100)
      return (): void => {}
    }, [])

    const handlePress = (): void => {
      StoreRef.store?.TrophyCabinetStore.setShouldShowShareModal(true)
      if (onTrophyPress) {
        onTrophyPress(Number(id))
      }
    }

    const imagStyle = useAnimatedStyle(() => ({
      transform: [{ rotateZ: `${rotateZ.value}deg` }, { scale: scale.value }],
      position: 'absolute',
      top: translateY.value - 60,
      left: translateX.value - 60,
      height: type === 'Carousel' ? 120 : 96,
      width: type === 'Carousel' ? 120 : 96
    }))

    const renderImage = useMemo(() => (
      <Animated.Image
        source={typeof imageName === 'string' ? { uri: imageName } : imageName}
        style={[
          styles.DraggableImage,
          isDraggingState ? imagStyle : null,
          shakeStyle
        ]}
        resizeMode="contain"
      />
    ), [ imageName, isDraggingState ])

    const renderImageComp = useMemo(() => (isDraggingState ? <Portal name="trophy-cabinet">{renderImage}</Portal> : renderImage), [isDraggingState])

    if (!imageName) {
      return null
    }
    return (
      <GestureDetector gesture={panGesture}>
        <Animated.View ref={trophyRef}>
          <CustomTouchableOpacity onPress={handlePress} style={[styles.Image, imageStyle]} activeOpacity={1}>
            {renderImageComp}
          </CustomTouchableOpacity>
        </Animated.View>
      </GestureDetector>
    )
  }
)
