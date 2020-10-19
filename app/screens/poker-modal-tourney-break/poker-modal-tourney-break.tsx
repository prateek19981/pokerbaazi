import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { ModalTournamentBreakProps } from './poker-modal-tourney-break.props'
import { PokerModalTourneyBreakComponent } from './poker-modal-tourney-break-component'

export const PokerModalTourneyBreak: Component<ModalTournamentBreakProps> = memo(props => {
  const { visible, onCloseModal, breakTime = 5, addOnBreak = true } = props

  const timerInterval = useRef(null)
  const breakModalRef = useRef(null)

  const updateTimerValue = useRef((timerValue) => {
    breakModalRef.current && breakModalRef.current.setTimerValue(timerValue)
  }).current

  const changeTimerValue = () => {
    let value = breakTime * 60 * 2
    let hideColon = false
    if (value > 0) {
      timerInterval.current = setInterval(() => {
        if (value === 0) {
          onCloseModal && onCloseModal()
          clearInterval(timerInterval.current)
        } else {
          value--
          if (hideColon) {
            breakModalRef.current && breakModalRef.current.toggleColon(false)
            updateTimerValue(value / 2)
          } else {
            breakModalRef.current && breakModalRef.current.toggleColon(true)
          }
          hideColon = !hideColon
        }
      }, 500)
    }
  }

  const timeReset = () => {
    clearInterval(timerInterval.current)
    updateTimerValue(breakTime * 60)
  }

  useEffect(() => {
    if (visible) {
      breakModalRef.current && breakModalRef.current.show()
      updateTimerValue(breakTime * 60)
      changeTimerValue()
    } else {
      breakModalRef.current && breakModalRef.current.hide()
      clearInterval(timerInterval.current)
    }
  }, [breakTime, visible])

  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  return (
    <PokerModalTourneyBreakComponent
      ref={breakModalRef}
      onCloseModal={onCloseModal}
      addOnBreak={addOnBreak}
    />
  )
})
