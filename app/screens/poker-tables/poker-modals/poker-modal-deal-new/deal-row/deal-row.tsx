import { IUserDealData } from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, Icon } from '@components'
import { colors } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import React, { memo } from 'react'
import { View } from 'react-native'
import Reanimated, { interpolateColor, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { styles } from './deal-row.styles'

interface DealRowProps {
  deal: IUserDealData
  animatedOpacity: { opacity: number }
  indexRow: number
  animatedValue: SharedValue<number>
}

export const DealRow = memo((props: DealRowProps) => {
  const { deal, animatedOpacity, indexRow, animatedValue } = props
  const color = deal.isCurrentUser ? colors.palette.yellow85 : colors.palette.white

  const bgColorStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      animatedValue.value,
      [0, 1],
      [
        colors.palette.transparent,
        deal.movedUp ? colors.palette.green4C : deal.movedDown ? colors.palette.red06 : colors.palette.transparent
      ]
    )
    return { backgroundColor }
  })

  return (
    <Reanimated.View
      key={`row-${deal.userId}`}
      style={[styles.FieldContainer, bgColorStyle, indexRow === 0 ? styles.FieldContainerTopRow : {}]}
    >
      <View style={[styles.FieldCell, styles.RankText]}>
        <CustomFastText style={[styles.RowInfoText, { color }]}>{deal.rank}</CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.UsernameText]}>
        <CustomFastText style={[styles.RowInfoText, { color }]} numberOfLines={1}>
          {deal.userName}
        </CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.StackText]}>
        <CustomFastText style={[styles.RowInfoText, { color }]}>{convertNumberToCommasKLC(deal.chips, true, false)}</CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.PayoutText]}>
        <CustomFastText style={[styles.RowInfoText, { color }]}>{convertNumberToCommasKLC(deal.payout, true, false)}</CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.IcmText]}>
        <Reanimated.View style={[styles.MovementIconContainer, animatedOpacity]}>
          {deal.movedUp ? <CustomImage source={images.image_up_green_icon} style={styles.MovementIcon} /> : null}
          {deal.movedDown ? <CustomImage source={images.image_down_red_icon} style={styles.MovementIcon} /> : null}
        </Reanimated.View>
        <CustomFastText style={[styles.RowInfoText, { color }]}>{convertNumberToCommasKLC(deal.icm, true, false)}</CustomFastText>
      </View>
      <View style={[styles.FieldCell, styles.DealText]}>
        {deal.dealStatus
          ? (
            <Icon name={'tick'} style={styles.CheckIcon} size={20} />
          )
          : (
            <Icon name={'header-cross'} style={styles.CrossIcon} size={20} />
          )}
      </View>
    </Reanimated.View>
  )
})
