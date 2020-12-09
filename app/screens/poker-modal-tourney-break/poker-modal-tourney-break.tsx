import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef } from 'react'
import { ModalTournamentBreakProps } from './poker-modal-tourney-break.props'
import { PokerModalTourneyBreakComponent } from './poker-modal-tourney-break-component'

export const PokerModalTourneyBreak = memo(forwardRef((props: ModalTournamentBreakProps, ref) => {

  const timerInterval = useRef(null)
  const breakModalRef = useRef(null)
  const breakTime = useRef(0)
  const isAddOn = useRef(false).current

  const updateTimerValue = useRef((timerValue) => {
    breakModalRef.current && breakModalRef.current.setTimerValue(timerValue)
  }).current

  const hide = () => {
    breakModalRef.current && breakModalRef.current.hide()
    clearInterval(timerInterval.current)
  }

  const changeTimerValue = () => {
    let value = breakTime.current * 60 * 2
    let hideColon = false
    if (value > 0) {
      timerInterval.current = setInterval(() => {
        if (value === 0) {
          hide()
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

  const show = (data) => {
    breakModalRef.current && breakModalRef.current.show(data)
    breakTime.current = data.time
    updateTimerValue(data.time * 60)
    changeTimerValue()
  }

  const timeReset = () => {
    clearInterval(timerInterval.current)
    updateTimerValue(breakTime.current * 60)
  }

  useEffect(() => {
    return () => {
      clearInterval(timerInterval.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalTourneyBreakComponent
      ref={breakModalRef}
    />
  )
})
)
