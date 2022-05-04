import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { styles } from './poker-modal-finding-opponents.style'
import { LottieView } from '@components'
import findingOpponents from './assets/finding-opponent-lottie.json'
import { PokerModalFindingOpponentsProps } from './poker-modal-finding-opponents.props'

export const PokerModalFindingOpponents: React.FunctionComponent<PokerModalFindingOpponentsProps> = memo(
  forwardRef((props, ref) => {
    const containerRef = useRef<View>(null)
    const isVisible = useRef(false)

    const show = useRef(() => {
      if (!isVisible.current) {
        isVisible.current = true
        containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      }
    }).current

    const hide = useRef(() => {
      if (isVisible.current) {
        isVisible.current = false
        containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      }
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
      <View ref={containerRef} style={styles.Container}>
        <LottieView
          autoPlay={true}
          loop={true}
          source={findingOpponents}
          style={styles.FindingLottie}
        />
      </View>
      </>
    )
  }),
  () => true,
)
