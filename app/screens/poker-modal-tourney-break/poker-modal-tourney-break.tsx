import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, View } from 'react-native'
import { styles } from './poker-modal-tourney-break.styles'
import { SwipeModal, Timer } from '@components'
import { colors, Icon } from '@theme'
import { Sentry } from '@services'

interface PokerModalTournamentBreakProps { }

export const PokerModalTourneyBreak = memo(forwardRef((props: PokerModalTournamentBreakProps, ref) => {

  const breakModalRef = useRef(null)
  const isAddOn = useRef(false).current
  const timerRef = useRef(null)

  const headerRef = useRef<TextInput>(null)
  const modalContainerRef = useRef<View>(null)

  const hide = () => {
    modalContainerRef.current.setNativeProps({ display: 'none' })

    if (!breakModalRef?.current) {
      Sentry.log(`Screen: poker-modal-toruney-break, method: hide, ref: breakModalRef, refValue: ${breakModalRef}`)
    }
    breakModalRef.current && breakModalRef.current.hide()
  }

  const setTimer = useRef((time) => {
    timerRef.current && timerRef.current.startTimer(time)
  }).current

  const setData = (data) => {
    if (data.isAddOn) {
      headerRef.current.setNativeProps({ text: 'ADD-ON BREAK' })
    } else {
      headerRef.current.setNativeProps({ text: 'BREAK' })
    }
  }

  const show = (data) => {
    modalContainerRef.current.setNativeProps({ display: 'flex' })
    setData(data)

    if (!breakModalRef?.current) {
      Sentry.log(`Screen: poker-modal-toruney-break, method: show, ref: breakModalRef, refValue: ${breakModalRef}`)
    }
    breakModalRef.current && breakModalRef.current.show()
  }

  useImperativeHandle(ref, () => ({ show, hide, setTimer }))

  return (
    <View ref={modalContainerRef} style={styles.ModalContainer} pointerEvents={'box-none'}>
      <SwipeModal
        ref={breakModalRef}
        showHeader={false}
        inOutAnimation={'fade'}
        animationDuration={75}
        backdropColor={colors.transparent}
        modalStyle={styles.ModalBackdropContainer}
        containerStyle={styles.Modal}
      >
        <View style={styles.TimerContainer} >
          <View style={styles.BreakModal}>
            <View style={styles.BreakContainer}>
              <Icon name={'table-break'} size={16} color={colors.palette.white} />
              <TextInput ref={headerRef} style={styles.BreakLabel} editable={false} underlineColorAndroid={null}/>
            </View>
            <Timer ref={timerRef} onTimeFinish={hide}/>
          </View>
        </View>
      </SwipeModal>
    </View>
  )
}),
() => true
)
