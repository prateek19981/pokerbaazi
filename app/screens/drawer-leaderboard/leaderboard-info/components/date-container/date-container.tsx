import React from 'react'
import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { View } from 'react-native'
import BackDrop from '../../../assets/leaderboard-info-date-container.svg'
import { styles } from './date-container.styles'
import { LEADERBOARD_INFO_COLOR_CONFIG } from '@constants'

interface DateContainerProps {
  date: string
  time: string
  onPress: () => void
  stakesGroup: string
}

const renderDivider = (stake) => {
  const color = LEADERBOARD_INFO_COLOR_CONFIG[stake]?.timeContainer
  const colorStyle = { borderTopColor: color, borderBottomColor: color }
  return <View style={styles.DividerContainer}>
      <View style={[styles.DividerTriangle, colorStyle]}></View>
      {/* <View style={{ borderRadius: 50, height: 40,width: 3, backgroundColor: '#FFFFFF50', transform:[{rotateZ:'-0.4rad'},{translateY:2}]}}></View>
      <View style={{ borderRadius: 50, height: 40,width: 3, backgroundColor: '#FFFFFF50', transform:[{rotateZ:'0.4rad'},{translateY:-2}]}}></View> */}
  </View>
}

const DateContainer = (props: DateContainerProps) => {
  const { date, time, onPress, stakesGroup } = props

  const backgroundStyle = { backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.timeContainer }
  return (
    <View style={styles.Container}>
      {/* <BackDrop /> */}
      <CustomTouchableOpacity
        onPress={onPress}
        style={styles.DateContainer}
      >
        <CustomText style={styles.title}>SELECT DATE</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-calendar" /> {date}
        </CustomText>
      </CustomTouchableOpacity>

      {renderDivider(stakesGroup)}
      <View style={[styles.timeContainer, backgroundStyle]}>
        <CustomText style={styles.title}>SELECT TIME SLOT</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-time" /> {time}
        </CustomText>
      </View>

    </View>
  )
}

export default DateContainer
