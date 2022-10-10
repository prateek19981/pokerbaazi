import React, { memo } from 'react'
import { ImageStyle, TextStyle, View, ViewStyle } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, images, DATE_FORMAT, getFormattedDate } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './personalised-targets-prize-item.styles'

interface PersonalisedTargetsPrizeItemProps {
  prize: any
  numberOfLines?: number
  containerStyle?: ViewStyle
  imageStyle?: ImageStyle
  textStyle?: TextStyle
}
const prizeLabels = {
  rcc: 'RCC',
  rcb: 'RCB',
  commission: 'Commission',
  tournament: 'Tournament',
}

const prizeImages = {
  rcc: 'milestone_money',
  rcb: 'milestone_money',
  commission: 'milestone_money',
  tournament: 'image_prize_ticket_icon',
}

const getPrizeString = (prize) => {
  const { type, value } = prize
  if (type === 'tournament') {
    return prize.tournamentName
  }
  return `${convertNumberToCommasKLC(value)} ${prizeLabels[type]}`
}

const PersonalisedTargetsPrizeItemComponent = (props: PersonalisedTargetsPrizeItemProps) => {
  const { prize, numberOfLines = 1, containerStyle, imageStyle, textStyle } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showTournamentStartDate = prize.tournamentStartDate && numberOfLines > 1
  return (
    <View style={[styles.PrizeContainer, containerStyle]}>
      <CustomImage source={images[prizeImages[prize.type]]} style={[styles.PrizeIcon, imageStyle]} resizeMode={'contain'} />
      <CustomText numberOfLines={numberOfLines} style={[styles.PrizeText, textStyle]}>
        {getPrizeString(prize)}
        {showTournamentStartDate ? <CustomText style={styles.TourneyStartDate}>{`\n STARTING AT ${getFormattedDate(prize.tournamentStartDate, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}`}</CustomText> : null}
      </CustomText>
    </View>
  )
}

export const PersonalisedTargetsPrizeItem = memo(PersonalisedTargetsPrizeItemComponent)
