import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getTime, images, CustomSvg } from '@utils'
import { translate } from '@translate'
import { TourneyListPresets, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'

import { CustomImage, CustomText } from '../custom-native-components'
import { CardView } from '../card-view/card-view'

import { TourneyListItemNewProps } from './tourney-list-item-new.props'
import { makeStyles } from './tourney-list-item-new.styles'

const tournamentCardIconUris = {
  1: images['image_tournament_icon'],
  2: images['image_satellite_icon'],
  3: images['image_bounty_icon'],
  4: images['image_multi_day_icon'],
  5: images['image_timer_icon'],
}

const getTourneyIcon = (tourney) => {
  if (tourney.isMultiDay) return 4
  else if (tourney.bountyTournament) return 3
  else if (tourney.timerTournament) return 5
  else if (tourney.parentTournamentId !== 0) return 2
  return 1
}

const TourneyListItemComponent: FunctionComponent<TourneyListItemNewProps> = (props) => {
  const { tourney, onPress } = props
  const {
    tourneyName = '',
    featured,
    winAmount = 0,
    playerCount = 0,
    buyIn = 0,
    startTime,
    status = 0,
    showNps,
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    isMultiDay
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const date = getDate(startTime)
  const time = getTime(startTime)

  const prize = (isMultiDay || !isPrizeTicket)
    ? convertNumberToCommasKLC(winAmount, true, false, true)
    : (prizeTicketsCount || '')

  return (
    <CardView style={styles.CardContainer} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
      <View style={styles.CardTopContainer}>
        <View style={styles.CardTopLeftContainer}>
          <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.TournamentImage}/>
        </View>
        <View style={styles.CardTopRightContainer}>
          <View style={styles.TournamentNameContainer}>
            <CustomText numberOfLines={1} style={styles.TournamentNameText}>{tourneyName}</CustomText>
          </View>
          <View style={styles.TournamentInfoContainer}>
            <View style={styles.TournamentPrizeContainer}>
              <CustomImage source={images['image_small_cup_icon']} style={styles.TournamentPrizeIcon}/>
              <CustomText style={styles.TournamentPrizeText}>{(isPrizeTicket && !isMultiDay) ? prize : `₹${prize}`}</CustomText>
              {isPrizeTicket && !isMultiDay && <CustomImage source={images['image_ticket_icon']} style={styles.PrizeTicketIcon}/>}
            </View>
            <View style={styles.TournamentPlayersContainer}>
              <CustomImage style={styles.TournamentPlayersIcon} source={images['image_cash_games_players_icon']} />
              <CustomText style={styles.TournamentPlayersText}>{playerCount}</CustomText>
            </View>
            <View style={styles.TournamentEntryContainer}>
              <CustomImage style={styles.TournamentEntryIcon} source={images[isEntryTicket ? 'image_ticket_icon' : 'image_money']} />
              <CustomText style={isEntryTicket ? styles.TournamentEntryTicketText : styles.TournamentEntryText}>
                {isEntryTicket ? `(${translate('tourney.ticket')})` : `₹${convertNumberToCommasKLC(buyIn, true, false, true)}`}
              </CustomText>
            </View>
          </View>
          <View style={styles.TournamentTimeStatusContainer}>
            <View
              style={[
                styles.TournamentTimeStatusView,
                { borderColor: TourneyListPresets[status]?.borderColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].borderColor },
                { backgroundColor: TourneyListPresets[status]?.backgroundColorAlternate || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColorAlternate }
              ]}
            >
              <View style={styles.TournamentTimeView}>
                <CustomText style={styles.TournamentDateText}>{date}</CustomText>
                <CustomText style={styles.TournamentTimeText}>{time}</CustomText>
              </View>
              <View style={[styles.TournamentStatusView, { backgroundColor: TourneyListPresets[status]?.backgroundColor || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor }]}>
                <CustomText style={styles.TournamentStatusText}>{TourneyListPresets[status]?.label || TourneyListPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</CustomText>
                <View style={styles.TournamentStatusArrow}/>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.CardBottomContainer}></View>
    </CardView>
  )
}

export const TourneyListItemNew = memo(TourneyListItemComponent)
