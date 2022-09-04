import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AppState, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'

import { CustomText } from '@components'

import { styles } from './countdown.style'

const CountDown = ({ timeLeft, onFinish }) => {
  const [state, setState] = useState({
    until: Math.max(timeLeft, 0),
    lastUntil: null,
  })
  const timerRef = useRef(null)
  const wentAwayRef = useRef(null)
  const onActiveTab = () => {
    const diff = (Date.now() - wentAwayRef.current) / 1000
    setState(prevState => ({
      ...prevState,
      lastUntil: prevState.until,
      until: Math.max(0, prevState.until - diff),
    }))
  }
  const onInactiveTab = () => {
    wentAwayRef.current = Date.now()
  }
  const _handleAppStateChange = currentAppState => {
    if (currentAppState === 'active' && wentAwayRef.current) {
      onActiveTab()
    }
    if (currentAppState === 'background') {
      onInactiveTab()
    }
  }

  const getTimeLeft = () => {
    const { until } = state
    return {
      seconds: until % 60,
      minutes: parseInt(String(until / 60), 10) % 60,
      hours: parseInt(String(until / (60 * 60)), 10) % 24,
      days: parseInt(String(until / (60 * 60 * 24)), 10),
    }
  }

  const updateTimer = () => {
    const { lastUntil, until } = state
    if (lastUntil === until) {
      clearInterval(timerRef.current)
      return
    }
    if (until === 1 || (until === 0 && lastUntil !== 1)) {
      if (onFinish) {
        onFinish()
        clearInterval(timerRef.current)
      }
    }

    if (until === 0) {
      setState(prevState => ({
        ...prevState,
        lastUntil: 0,
        until: 0,
      }))
    } else {
      setState(prevState => ({
        ...prevState,
        lastUntil: prevState.until,
        until: Math.max(0, prevState.until - 1),
      }))
    }
  }

  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange)
    return () => {
      AppState.removeEventListener('change', _handleAppStateChange)
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      timerRef.current = setInterval(updateTimer, 1000)
      if (wentAwayRef.current) {
        onActiveTab()
      }
      return () => {
        onInactiveTab()
        clearInterval(timerRef.current)
      }
    }, []),
  )

  const renderDigit = d => {
    return (
      <View style={[styles.digitCont, { width: 50, height: 40 }]}>
        <CustomText style={styles.digitTxt}>{d > 9 ? d : `0${d}`}</CustomText>
      </View>
    )
  }

  const renderDoubleDigits = (label, digits) => {
    return (
      <View style={styles.doubleDigitCont}>
        <View style={styles.timeInnerCont}>{renderDigit(digits)}</View>
        <CustomText style={styles.timeTxt}>{label}</CustomText>
      </View>
    )
  }

  const renderSeparator = () => {
    return (
      <View style={styles.Seperator}>
        <CustomText style={styles.SeparatorTxt}>{':'}</CustomText>
      </View>
    )
  }

  const renderCountDown = () => {
    const { days, hours, minutes, seconds } = getTimeLeft()
    const newTime = [days, hours, minutes, seconds]
    return (
      <View style={styles.timeCont}>
        {renderDoubleDigits('Days', newTime[0])}
        {renderSeparator()}
        {renderDoubleDigits('Hours', newTime[1])}
        {renderSeparator()}
        {renderDoubleDigits('Minutes', newTime[2])}
      </View>
    )
  }
  return <View style={styles.Container}>{renderCountDown()}</View>
}

export default CountDown
