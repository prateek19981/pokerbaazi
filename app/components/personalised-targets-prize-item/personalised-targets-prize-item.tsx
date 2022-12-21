import React, { memo } from 'react'
import { ImageStyle, TextStyle, View, ViewStyle } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, images, DATE_FORMAT, getFormattedDate } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './personalised-targets-prize-item.styles'
import { translate } from '@translate'

interface PersonalisedTargetsPrizeItemProps {
  prize: any
  numberOfLines?: number
  showFullTitle?: boolean
  containerStyle?: ViewStyle
  imageStyle?: ImageStyle
  textStyle?: TextStyle
  tourneyDateTextStyle?: TextStyle
}

const prizeLabels = {
  rcc: 'RCC',
  rcb: 'RCB',
  commission: 'Commission',
  tournament: 'Tournament',
}

const prizeLabelsFull = {
  rcc: translate('personalisedTarget.prizeTypes.rcc'),
  rcb: translate('personalisedTarget.prizeTypes.rcb'),
  commission: translate('personalisedTarget.prizeTypes.commission'),
  tournament: translate('personalisedTarget.prizeTypes.ticket'),
}

const prizeImages = {
  rcc: 'milestone_money',
  rcb: 'milestone_money',
  commission: 'milestone_money',
  tournament: 'image_prize_ticket_icon',
}

export const getPrizeString = (prize, showFullTitle) => {
  const { type, value } = prize
  if (type === 'tournament') {
    return (showFullTitle ? prizeLabelsFull.tournament : '') + prize.tournamentName
  }
  if (showFullTitle) {
    return `${convertNumberToCommasKLC(value)} ${prizeLabelsFull[type]}`
  } else {
    return `${convertNumberToCommasKLC(value)} ${prizeLabels[type]}`
  }
}

const PersonalisedTargetsPrizeItemComponent = (props: PersonalisedTargetsPrizeItemProps) => {
  const { prize, numberOfLines = 1, showFullTitle, containerStyle, imageStyle, textStyle, tourneyDateTextStyle } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showTournamentStartDate = prize.tournamentStartDate && numberOfLines > 1
  return (
    <View style={[styles.PrizeContainer, containerStyle]}>
      <CustomImage source={images[prizeImages[prize.type]]} style={[styles.PrizeIcon, imageStyle]} resizeMode={'contain'} />
      <CustomText numberOfLines={numberOfLines} style={[styles.PrizeText, textStyle]}>
        {getPrizeString(prize, showFullTitle)}
        {showTournamentStartDate ? <CustomText style={[styles.TourneyStartDate, tourneyDateTextStyle]}>{`\n STARTING AT ${getFormattedDate(prize.tournamentStartDate, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}`}</CustomText> : null}
      </CustomText>
    </View>
  )
}

export const PersonalisedTargetsPrizeItem = memo(PersonalisedTargetsPrizeItemComponent)
