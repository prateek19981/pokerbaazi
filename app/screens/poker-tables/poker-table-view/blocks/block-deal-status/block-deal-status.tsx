import { getImage } from '@assets'
import { CustomImageBackground, CustomReanimatedFastText } from '@components'
import { Device } from '@utils'
import React, { FC, ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { EntryAnimationsValues, LayoutAnimation, useAnimatedStyle, withSpring } from 'react-native-reanimated'
import { StyleProps as ReanimatedStyleProps } from 'react-native-reanimated/lib/typescript/reanimated2/commonTypes'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { styles } from './block-deal-status.styles'

export interface BlockDealStatusRef {
  setDealStatus: (isDealActivated: boolean) => void
}

interface BlockDealStatusProps {
  point: AnimatedPoint
}

const DEAL_TEXT = 'D'
const OFFSET_Y = 30 * Device.tableScale
const OFFSET_X = 26 * Device.tableScale

const customEntering = (targetValues: EntryAnimationsValues): LayoutAnimation => {
  'worklet'
  return {
    initialValues: {
      originY: targetValues.targetOriginY + OFFSET_Y
    } as ReanimatedStyleProps,
    animations: {
      originY: withSpring(targetValues.targetOriginY)
    } as ReanimatedStyleProps
  }
}

const DealImageComponent: FC<BlockDealStatusProps> = (props) => {
  const { point } = props

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const offsetX = (coords.translateX <= 0 ? 1 : -1) * OFFSET_X
    const translateX = coords.translateX + offsetX
    const translateY = coords.translateY - OFFSET_Y
    const rotateY = `${coords.translateX <= 0 ? 0 : 180}deg`
    return {
      transform: [{ translateX }, { translateY }, { rotateY }]
    }
  })

  const messageStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    return {
      transform: [{ rotateY: `${coords.translateX <= 0 ? 0 : 180}deg` }]
    }
  })

  return (
    <Reanimated.View style={[styles.DealContainer, containerStyle]} entering={customEntering}>
      <CustomImageBackground source={getImage('deal_flag')} style={styles.DealFlagImage}>
        <CustomReanimatedFastText style={[styles.Message, messageStyle]}>{DEAL_TEXT}</CustomReanimatedFastText>
      </CustomImageBackground>
    </Reanimated.View>
  )
}

const BlockDealStatus = forwardRef((props: BlockDealStatusProps, ref: ForwardedRef<BlockDealStatusRef>) => {
  const { point } = props

  const [dealStatus, setDealStatus] = useState<boolean>(false)

  useImperativeHandle(ref, () => ({ setDealStatus }))

  if (!dealStatus) {
    return null
  }

  return (
    <DealImageComponent point={point} />
  )
})

export interface BlockDealsStatusRef {
  getByIndex: (index: number) => BlockDealStatusRef | null
}

interface BlockDealsStatusProps {
  points: PlayerPoints
}

export const BlockDealsStatus = forwardRef((props: BlockDealsStatusProps, ref: Ref<BlockDealsStatusRef>) => {
  const { points } = props

  const dealsStatusRefs = useRef<Array<BlockDealStatusRef | null>>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index: number): BlockDealStatusRef | null => dealsStatusRefs.current[index],
    getAll: (): Array<BlockDealStatusRef | null> => dealsStatusRefs.current
  }))

  return (
    <>
      {points.seats?.map((point, seatIndex) => (
        <BlockDealStatus
          key={seatIndex}
          point={point}
          ref={(dealStatusRef: BlockDealStatusRef | null) => {
            dealsStatusRefs.current[seatIndex] = dealStatusRef
          }}
        />
      ))}
    </>
  )
})
