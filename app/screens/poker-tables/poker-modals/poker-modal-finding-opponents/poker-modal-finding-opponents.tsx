import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomLinearGradient, CustomText } from '@components'

import { PokerModalFindingOpponentsProps } from './poker-modal-finding-opponents.props'
import { ContainerColors, styles } from './poker-modal-finding-opponents.style'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '@utils'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'
import { colors } from '@theme'

export const PokerModalFindingOpponents: React.FunctionComponent<PokerModalFindingOpponentsProps> = memo(forwardRef((props, ref) => {

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const modalVisibility = useSharedValue(0, true)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: modalVisibility.value
    }
  }, [isVisible])

  const show = useRef(async () => {
    setIsVisible(true)
    await animateTiming(modalVisibility, 1, { duration: DURATION_BLOCKS.FINDING_OPPONENTS_SHOW })
  }).current

  const hide = useRef(async () => {
    await animateTiming(modalVisibility, 0, { duration: DURATION_BLOCKS.FINDING_OPPONENTS_HIDE })
    setIsVisible(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, containerStyle]}>
      <CustomLinearGradient style={styles.Container} colors={ContainerColors} useAngle={true} angle={90}>
        <CustomText style={styles.FindingText}>Finding New Players</CustomText>
        <ActivityIndicator color={colors.palette.blueBED} size={'small'} />
      </CustomLinearGradient>
    </Animated.View>
  )
}))
