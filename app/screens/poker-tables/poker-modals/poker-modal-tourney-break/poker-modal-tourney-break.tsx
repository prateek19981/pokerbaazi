import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { CustomTextInput, SwipeModal, Timer, ModalAnimation } from '@components'
import { colors, Icon } from '@theme'

import { styles } from './poker-modal-tourney-break.styles'

interface PokerModalTournamentBreakProps { }

export const PokerModalTourneyBreak = memo(forwardRef((props: PokerModalTournamentBreakProps, ref) => {

  const breakModalRef = useRef(null)
  const timerRef = useRef(null)

  const headerRef = useRef(null)
  const modalContainerRef = useRef<View>(null)

  const hide = () => {
    modalContainerRef.current.setNativeProps({ display: 'none' })

    breakModalRef.current?.hide()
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

    breakModalRef?.current && breakModalRef.current.show()
  }

  useImperativeHandle(ref, () => ({ show, hide, setTimer }))

  return (
    <View ref={modalContainerRef} style={styles.ModalContainer} pointerEvents={'box-none'}>
      <SwipeModal
        tag={'PokerModalTourneyBreak'}
        ref={breakModalRef}
        showHeader={false}
        inOutAnimation={ModalAnimation.FADE}
        animationDuration={75}
        backdropColor={colors.transparent}
        modalStyle={styles.ModalBackdropContainer}
        containerStyle={styles.Modal}
      >
        <View style={styles.TimerContainer} >
          <View style={styles.BreakModal}>
            <View style={styles.BreakContainer}>
              <Icon name={'table-break'} size={16} color={colors.palette.white} />
              <CustomTextInput ref={headerRef} style={styles.BreakLabel} editable={false} underlineColorAndroid={null}/>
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
