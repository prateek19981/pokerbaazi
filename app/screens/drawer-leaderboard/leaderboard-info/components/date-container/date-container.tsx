import React from 'react'
import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { View } from 'react-native'
import BackDrop from '../../../assets/leaderboard-info-date-container.svg'
import { styles } from './date-container.styles'

interface DateContainerProps {
  date: string
  time: string
  onPress: () => void
}

const DateContainer = (props: DateContainerProps) => {
  const { date, time, onPress } = props
  return (
    <View style={styles.Container}>
      <BackDrop />
      <View style={styles.timeContainer}>
        <CustomText style={styles.title}>SELECT TIME SLOT</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-time" /> {time}
        </CustomText>
      </View>

      <CustomTouchableOpacity
        onPress={onPress}
        style={styles.DateContainer}
      >
        <CustomText style={styles.title}>SELECT DATE</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-calendar" /> {date}
        </CustomText>
      </CustomTouchableOpacity>
    </View>
  )
}

export default DateContainer
