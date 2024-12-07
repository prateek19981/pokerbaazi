import { CustomView } from '@components'
import { styles } from '@screens'
import React from 'react'
import Animated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { DraggableTrophy } from './draggable-trophy.tsx'
import { getImage } from '@assets'

interface DropzoneProps {
  item: {
    x?: number
    y?: number
    width?: number
    height?: number
    trophy?: null
    trophyId?: number
    trophyImage?: string
    trophyName?: string
  }
  index: number
  isDisabled: boolean
  filledImageOpacitiesRef: React.MutableRefObject<SharedValue<number>[]>
  dropRefs: React.MutableRefObject<any[]>
  nameOpacityRef: React.MutableRefObject<SharedValue<number>[]>
  dropZoneRefs: React.MutableRefObject<{ x: number; y: number; width: number; height: number; trophy: null }[]>
  onDragEndToDropZone: (index: number | string, id: number, imageName: string | { uri: string }, name: string) => void
  activeDropZones: React.MutableRefObject<boolean[]>
  trophiesRef: React.MutableRefObject<any[]>
  isShaking?: boolean
  carouselLayout: { x: number; y: number; width: number; height: number }
  isDraggable?: boolean
  onTrophyPress?: (trophyId: number) => void
}

export const DropZone: React.FC<DropzoneProps> = React.memo(
  ({
    item,
    index,
    isDisabled,
    filledImageOpacitiesRef,
    dropRefs,
    nameOpacityRef,
    dropZoneRefs,
    onDragEndToDropZone,
    activeDropZones,
    trophiesRef,
    isShaking = false,
    carouselLayout,
    isDraggable = false,
    onTrophyPress
  }) => {
    if (isDisabled) {
      return <CustomView style={styles.DropZone} />
    }

    const nameOpacityStyle = useAnimatedStyle(() => ({
      opacity: nameOpacityRef.current[index]?.value
    }))

    const setShakeId = (index: number) => {
      trophiesRef.current[index]?.shake()
      trophiesRef.current.map((trophiesItem, currentIndex) => {
        if (index !== currentIndex){
          trophiesItem?.resetShake()
        }
      })
    }

    return (
      <Animated.View ref={(r) => {dropRefs.current[index] = r}} style={styles.DropZone}>
        {!!item.trophyImage && (
          <>
            <Animated.Image
              source={getImage('trophy_cabinet_light')}
              style={[styles.LightImage, nameOpacityStyle]}
            />
            <Animated.Text style={[styles.CabinetTrophyName, nameOpacityStyle]} numberOfLines={1}>
              {item.trophyName}
            </Animated.Text>
            <DraggableTrophy
              ref={ref => trophiesRef.current[index] = ref}
              key={item?.trophyId}
              id={item?.trophyId}
              dropZoneRefs={dropZoneRefs}
              nameOpacityRef={nameOpacityRef}
              trophiesRef={trophiesRef}
              imageName={item.trophyImage}
              dropRef={dropRefs.current}
              onDragEnd={onDragEndToDropZone}
              activeDropZones={activeDropZones}
              carouselLayout={carouselLayout}
              isShaking={isShaking}
              name={item.trophyName}
              index={index}
              filledImageOpacitiesRef={filledImageOpacitiesRef}
              type={'Cabinet'}
              imageStyle={styles.DropZoneImage}
              isDraggable={isDraggable}
              onTrophyPress={onTrophyPress}
              setShakeId={setShakeId}
            />
          </>
        )}
      </Animated.View>
    )
  }
)
