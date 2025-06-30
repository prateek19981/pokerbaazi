import React, { FC } from 'react'
import { CustomImage, CustomPressable, CustomText, CustomView, Icon } from '@components'
import { styles } from './psl-ticket-status-item.styles'
import { colors } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'
import { DATE_FORMAT, getDateDifference, Logger } from '@services'
import moment from 'moment'
import { getImage } from '@assets'
import { onPSLButtonAction } from '../../../../helpers'

type TicketConfig = {
  topCropStyle: ViewStyle
  bgColorStyle: ViewStyle
  textColorStyle: TextStyle
  showIcon?: boolean
}

const CompletedTicketConfig: TicketConfig = {
  topCropStyle: styles.TicketCompletedCrop,
  bgColorStyle: styles.CompletedTicketBgColor,
  textColorStyle: styles.CompletedTicketText,
  showIcon: true
}
const RegisteredTicketConfig: TicketConfig = {
  topCropStyle: styles.TicketTopCrop,
  bgColorStyle: styles.RegisteredTicketBgColor,
  textColorStyle: {}
}
const DefaultTicketConfig: TicketConfig = {
  topCropStyle: styles.TicketTopCrop,
  bgColorStyle: {},
  textColorStyle: {}
}

const getTickets = (completedCount: number, registeredCount: number, unusedCount: number): TicketConfig[] => {
  try {
    return [
      ...Array(completedCount).fill(CompletedTicketConfig),
      ...Array(registeredCount).fill(RegisteredTicketConfig),
      ...Array(unusedCount).fill(DefaultTicketConfig)
    ]
  } catch (error) {
    Logger.error(`PSLTicketStatusWidget::getTickets error, tickets - ${completedCount} | ${registeredCount} | ${unusedCount}`, error)
    return []
  }
}

const TicketStatusLabels = [
  { text: 'Completed', bgColorStyle: styles.CompletedTicketBgColor },
  { text: 'Registered', bgColorStyle: styles.RegisteredTicketBgColor },
  { text: 'Unused', bgColorStyle: {} }
]

interface IPSLTicketStatusWidget {
  completedTickets: number
  registeredTickets: number
  unusedTicket: number
  qualifierEndDateTime: string
  userRank: number | null
}

export const PSLTicketStatusWidget: FC<IPSLTicketStatusWidget> = ({
  completedTickets,
  registeredTickets,
  unusedTicket,
  userRank,
  qualifierEndDateTime
}) => {
  const totalTickets = completedTickets + registeredTickets + unusedTicket
  const tickets = getTickets(completedTickets, registeredTickets, unusedTicket)

  const endDate = moment(qualifierEndDateTime, DATE_FORMAT.YYYY_MM_DD)
  const daysRemaining = getDateDifference(endDate)
  const playMoreText = `${completedTickets}/${totalTickets} Qualifiers Played | ${daysRemaining} Days Left`

  const renderTickets = (item: TicketConfig, index: number): React.JSX.Element => (
    <CustomView style={[styles.TicketView, item.bgColorStyle]} key={`${index}`}>
      <CustomText style={[styles.TicketText, item.textColorStyle]}>{`T${index + 1}`}</CustomText>
      <CustomView style={styles.MaskedTicketView}>
        <CustomView style={[styles.TicketCrop, item.topCropStyle]}>
          {item.showIcon ? <Icon name={'tick-icon'} size={11} color={colors.palette.blue06} /> : <></>}
        </CustomView>
        <CustomView style={[styles.TicketCrop, styles.TicketBottomCrop]} />
      </CustomView>
    </CustomView>
  )

  const renderLabels = (item: (typeof TicketStatusLabels)[0], index: number): React.JSX.Element => (
    <CustomView style={styles.CenteredRow} key={`${index}-label`}>
      <CustomView style={[styles.TicketStatusCircle, item.bgColorStyle]} />
      <CustomText style={styles.TicketStatusText}>{item.text}</CustomText>
    </CustomView>
  )

  const goToLeaderboard = (): void => {
    onPSLButtonAction('leaderboard')
  }

  return (
    <CustomView style={styles.MainContainer}>
      <CustomView style={styles.TicketStatusContainer}>
        <CustomText style={styles.TicketHeading}>{playMoreText}</CustomText>
        <CustomView style={styles.TicketsRow}>{tickets.map(renderTickets)}</CustomView>
        <CustomView style={styles.StatusLabelRow}>{TicketStatusLabels.map(renderLabels)}</CustomView>
      </CustomView>
      <CustomPressable style={styles.LeaderboardView} onPress={goToLeaderboard}>
        <CustomImage source={getImage('psl_leaderboard_badge')} style={styles.LeaderboardBadge} />
        <CustomText style={styles.RankText}>
          <CustomText style={styles.RankDescText}>{'Your PSL Rank: '}</CustomText>
          {userRank || 'NA'}
        </CustomText>
        <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.black00} />
      </CustomPressable>
    </CustomView>
  )
}
