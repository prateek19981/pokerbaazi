import React, { forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { TextInput, View, Text } from 'react-native'
import { styles } from './poker-modal-finding-opponents.style'
import { LottieView } from '@components'
import findingOpponents from './finding-opponent-lottie.json'
import { PokerModalFindingOpponentsProps } from './poker-modal-finding-opponents.props'

export const PokerModalFindingOpponents: React.FunctionComponent<PokerModalFindingOpponentsProps> = memo(
  forwardRef((props, ref) => {
    const containerRef = useRef<View>(null)
    const waitingTextRef = useRef<TextInput>(null)
    const waitingTimer = useRef(null)

    const show = useRef(() => {
      containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      if (!waitingTimer.current) {
        waitingTimer.current = setTimeout(() => {
          waitingTextRef.current && waitingTextRef.current.setNativeProps({ opacity: 1 })
        }, 30000)
      }
    }).current

    const hide = useRef(() => {
      containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      clearTimeout(waitingTimer.current)
      waitingTimer.current = null
      waitingTextRef.current && waitingTextRef.current.setNativeProps({ opacity: 0 })
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View ref={containerRef} style={styles.Container}>
        <LottieView
          autoPlay={true}
          loop={true}
          source={findingOpponents}
          style={styles.FindingLottie}
        />
        <Text style={styles.Heading}>Finding Opponents</Text>
        <Text style={styles.SubHeading}>Be Patient</Text>
        <TextInput
          ref={waitingTextRef}
          editable={false}
          style={styles.WaitingTextStyle}
          underlineColorAndroid={null}
          defaultValue={'It may take few more minutes'}
        />
      </View>
    )
  }),
  () => true,
)
