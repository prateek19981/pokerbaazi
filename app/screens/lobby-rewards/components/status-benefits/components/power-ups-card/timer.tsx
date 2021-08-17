import React, { useState, useEffect } from 'react'
import { View, Text } from 'react-native'
import { styles } from './power-ups-card.styles'
import moment from 'moment'

interface TimerProps {
  time: any
}

const Timer: React.FunctionComponent<TimerProps> = (props) => {
  const { time } = props

  const [timer, setTimer] = useState('0:0:0')
  const [expiry, setExpiry] = useState(moment())

  useEffect(() => {
    if (time) {
      setExpiry(time)
    }
  }, [time])

  const calculateTimer = () => {
    const tempTime = moment(expiry).diff(moment())
    const duration = moment.duration(tempTime)
    const finalTime = `${parseInt(duration.get('hours'))}:${parseInt(duration.get('minutes'))}:${parseInt(duration.get('seconds'))}`
    setTimeout(() => {
      setTimer(finalTime)
    }, 1000)
  }

  useEffect(() => {
    if (expiry) {
      calculateTimer()
    }
  }, [expiry])

  useEffect(() => {
    if (moment() <= moment(expiry)) {
      calculateTimer()
    }
  }, [timer])

  return (
    <View>
      <Text style={styles.TimerText}>
        {timer}
      </Text>
    </View>
  )
}

export default Timer
