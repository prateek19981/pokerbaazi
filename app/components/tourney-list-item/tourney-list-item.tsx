import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getTime, images } from '@utils'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets, TourneyListPresetsDark } from '@constants'
import { useTheme } from '@theme'

import { CustomImage, CustomText } from '../custom-native-components'
import { CardView } from '../card-view/card-view'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles } from './tourney-list-item.styles'
import { Tooltip } from '../tooltip'
import PrizeIcon from './assets/tournament-prize-icon.svg'
import PlayersIcon from './assets/tournament-players-icon.svg'
import EntryIcon from './assets/tournament-entry-icon.svg'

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

const FeaturedIcon = (props:any) => {
  const { styles } = props

  return (
    <View style={styles.FeaturedContainer}>
      <View style={styles.RibbonLower} />
      <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
      <CustomText style={styles.FeaturedText}>{translate('tourney.featured')}</CustomText>
    </View>
  )
}

const TourneyListItemComponent: FunctionComponent<TourneyListItemProps> = (props) => {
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
              <PrizeIcon width={16} height={16} style={styles.TournamentPrizeIcon} />
              <CustomText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>{(isPrizeTicket && !isMultiDay) ? prize : `₹${prize}`}</CustomText>
              {isPrizeTicket && !isMultiDay && <CustomImage source={images['image_ticket_icon']} style={styles.PrizeTicketIcon}/>}
            </View>
            <View style={styles.TournamentPlayersContainer}>
              <PlayersIcon width={16} height={16} style={styles.TournamentPlayersIcon} />
              <CustomText style={[styles.TournamentInfoText, styles.TournamentPlayersText]}>{playerCount}</CustomText>
            </View>
            <View style={styles.TournamentEntryContainer}>
              {
                isEntryTicket
                  ? <CustomImage style={styles.TournamentEntryIcon} source={images['image_ticket_icon']} />
                  : <EntryIcon width={16} height={16} style={styles.TournamentEntryIcon} />
              }
              <CustomText style={[styles.TournamentInfoText, isEntryTicket ? styles.TournamentEntryTicketText : styles.TournamentEntryText]}>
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
      {featured ? <FeaturedIcon styles={styles}/> : null}
    </CardView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
