import React from 'react'
import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { View } from 'react-native'
import BackDrop from '../../../assets/leaderboard-info-date-container.svg'
import { styles } from './date-container.styles'
import { LEADERBOARD_INFO_COLOR_CONFIG } from '@constants'
import { images } from '@utils'

interface DateContainerProps {
  date: string
  time: string
  onPress: () => void
  stakesGroup: string
  onTimePress?: () => void
}

const renderDivider = (stake) => {
  const color = LEADERBOARD_INFO_COLOR_CONFIG[stake]?.timeContainer
  const leftColor = LEADERBOARD_INFO_COLOR_CONFIG[stake]?.dateContainer
  const colorStyle = { borderTopColor: color, borderBottomColor: color, borderLeftColor: leftColor }
  return <View style={styles.DividerContainer}>
      <View style={[styles.DividerTriangle, colorStyle]}></View>
  </View>
}

const DateContainer = (props: DateContainerProps) => {
  const { date, time, onPress, onTimePress, stakesGroup, gameType } = props

  const backgroundDateStyle = { backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.dateContainer }
  const backgroundStyle = { backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.timeContainer }
  return (
    <View style={styles.Container}>
      {/* <BackDrop /> */}
      <CustomTouchableOpacity
        onPress={onPress}
        style={[styles.DateContainer, backgroundDateStyle]}
      >
        <CustomText style={styles.title}>SELECT DATE</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-calendar" /> {date}
        </CustomText>
      </CustomTouchableOpacity>

      {renderDivider(stakesGroup)}

      <CustomTouchableOpacity
      onPress={time && gameType === 'cash' && onTimePress}
      activeOpacity={0.8}
      style={[styles.timeContainer, backgroundStyle]}>
        <CustomImage source={images['image_big_arrow']} height={65} width={65} resizeMode="contain" style={styles.DividerImage}/>

        {time && gameType === 'cash' && <CustomText style={styles.title}>SELECT TIME SLOT</CustomText>}
        {time && gameType === 'cash' && <CustomText style={styles.values}>
          <Icon name="edit-time" /> {time}
        </CustomText>}
        {/* <CustomText style={styles.title}>SELECT TIME SLOT</CustomText> */}
        {/* <CustomText style={styles.values}>
          <Icon name="edit-time" /> {time}
        </CustomText> */}
      </CustomTouchableOpacity>

    </View>
  )
}

export default DateContainer
