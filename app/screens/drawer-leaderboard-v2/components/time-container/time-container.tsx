import React from 'react'
import { View } from 'react-native'
import { CustomText } from '@components'
import { TimeContainerProps } from '../../types'
import { styles } from './time-container.styles'

export const TimeContainer: React.FC<TimeContainerProps> = ({ showDate = false, date, interval, isBackgroundDark, isScaled }) => {
  return (
    <View style={isBackgroundDark ? styles.DarkTimeContainer : styles.TimeContainer}>
      <CustomText style={isScaled ? styles.TimeTextScaled : styles.TimeText}>
        {showDate && date} ({interval})
      </CustomText>
    </View>
  )
}
