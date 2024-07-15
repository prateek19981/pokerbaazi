import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { LEADERBOARD_INFO_COLOR_CONFIG, StakeType } from '@constants'
import { images } from '@utils'

import { styles } from './leaderboard-date-container.styles'

interface DateContainerProps {
  date: string
  time: string
  onPress: () => void
  stakesGroup: string
  onTimePress?: () => void
  gameType?: string
}

const renderDivider = (stake: StakeType) => {
  const color = LEADERBOARD_INFO_COLOR_CONFIG[stake]?.timeContainer
  const leftColor = LEADERBOARD_INFO_COLOR_CONFIG[stake]?.dateContainer
  const colorStyle = { borderTopColor: color, borderBottomColor: color, borderLeftColor: leftColor }
  return (
    <View style={styles.DividerContainer}>
      <View style={[styles.DividerTriangle, colorStyle]}></View>
    </View>
  )
}

export const LeaderboardDateContainer = (props: DateContainerProps) => {
  const { date, time, onPress, onTimePress, stakesGroup, gameType } = props

  const backgroundDateStyle = { backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.dateContainer }
  const backgroundStyle = { backgroundColor: LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.timeContainer }
  const isVip = stakesGroup === 'vip'
  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity onPress={onPress} style={[styles.DateContainer, backgroundDateStyle]} activeOpacity={0.9} disabled={!onPress}>
        <CustomText style={styles.title}>SELECT DATE</CustomText>
        <CustomText style={styles.values}>
          <Icon name="edit-calendar" /> {date}
        </CustomText>
      </CustomTouchableOpacity>

      {renderDivider(stakesGroup)}

      <CustomTouchableOpacity
        onPress={!!time && gameType === 'cash' ? onTimePress : undefined}
        activeOpacity={0.9}
        disabled={!onPress}
        style={[styles.timeContainer, backgroundStyle]}
      >
        <CustomImage
          source={images[isVip ? 'image_vip_arrow' : 'image_big_arrow']}
          height={65}
          width={62}
          contentFit={'contain'}
          style={styles.DividerImage}
        />

        {time && gameType === 'cash' ? <CustomText style={styles.title}>SELECT TIME SLOT</CustomText> : null}
        {time && gameType === 'cash' ? (
          <CustomText style={styles.values}>
            <Icon name="edit-time" /> {time}
          </CustomText>
        ) : null}
      </CustomTouchableOpacity>
    </View>
  )
}
