import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getTime, images } from '@utils'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets, TourneyListPresetsDark } from '@constants'
import { useTheme } from '@theme'

import { CustomImage, CustomText } from '../custom-native-components'
import { CardView } from '../card-view/card-view'

import { TourneyListItemNewProps } from './tourney-list-item-new.props'
import { makeStyles } from './tourney-list-item-new.styles'
import { Tooltip } from '../tooltip'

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
    isMultiDay,
    firstRankPrize
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TourneyPresets = isDark ? TourneyListPresetsDark : TourneyListPresets

  let date = getDate(startTime)
  if (date === getDate(Date.now())) {
    date = "Today"
  }
  const time = getTime(startTime)

  const prize = (isMultiDay || !isPrizeTicket)
    ? convertNumberToCommasKLC(winAmount, true, false, true)
    : (prizeTicketsCount || '')

  const toolTip = (child = () => (<View/>), data) => {
    const { text, height, width } = data
    return (
      <Tooltip
        skipAndroidStatusBar={true}
        pointerColor={isDark ? colors.palette.black : colors.palette.black}
        containerStyle={{}}
        backgroundColor={isDark ? colors.palette.black : colors.palette.black}
        overlayColor={colors.palette.transparent}
        popover={<CustomText style={styles.ToolTipText}>{text}</CustomText>}
        height={height}
        width={width}
        toggleOnPress={true}
        withOverlay={false}
      >
        {child()}
      </Tooltip>
    )
  }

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
                { borderColor: TourneyPresets[status]?.borderColor },
                { backgroundColor: TourneyPresets[status]?.backgroundColorAlternate }
              ]}
            >
              <View style={styles.TournamentTimeView}>
                <CustomText style={styles.TournamentDateText}>{date}</CustomText>
                <CustomText style={styles.TournamentTimeText}>{time}</CustomText>
              </View>
              <View style={[styles.TournamentStatusView, { backgroundColor: TourneyPresets[status]?.backgroundColor || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor }]}>
                <CustomText style={styles.TournamentStatusText}>{TourneyPresets[status]?.label || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</CustomText>
                <View style={styles.TournamentStatusArrow}/>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.CardBottomContainer}>
        {toolTip(() => (
        <View style={styles.CardBottomFirstPrize}>
          <CustomImage style={styles.FirstPrizeIcon} source={images['image_first_position_win']} />
          {
            isPrizeTicket
              ? <CustomImage source={images['image_ticket_icon']} style={styles.FirstPrizeTicketIcon}/>
              : <CustomText style={styles.FirstPrizeText}>{`₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomText>
          }
        </View>
        ), {
          text: isPrizeTicket ? `First Prize = Ticket Worth ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}` : `First Prize = ₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`,
          height: 40,
          width: 190
        })}
        <View style={styles.CardBottomEndTime}>
          <CustomText style={styles.TournamentEndText}>Takes ~2hrs to complete</CustomText>
        </View>
      </View>
    </CardView>
  )
}

export const TourneyListItemNew = memo(TourneyListItemComponent)
