import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, getDate, getSuperScript, getTime, images, randomNumberGenerator, getDateDiffInMilliseconds } from '@utils'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets, TourneyListPresetsDark } from '@constants'
import { useTheme } from '@theme'

import { CustomImage, CustomText } from '../custom-native-components'
import { CardView } from '../card-view/card-view'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles, TOURNEY_CARD_TOP_HEIGHT } from './tourney-list-item.styles'
import PrizeIcon from '../common-assets/tournament-prize-icon.svg'
import PlayersIcon from '../common-assets/tournament-players-icon.svg'
import EntryIcon from '../common-assets/tournament-entry-icon.svg'

const tournamentCardIconUris = {
  1: images['image_tournament_icon'],
  2: images['image_satellite_icon'],
  3: images['image_bounty_icon'],
  4: images['image_multi_day_icon'],
  5: images['image_timer_icon'],
}

const appendTextForSingular = (value: number, appendText: string, appendSingularText: string) => {
  if (value <= 1) {
    return `${value} ${appendText}`
  } else {
    return `${value} ${appendText}${appendSingularText}`
  }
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

const FirstPrizeAmount = (props:any) => {
  const { styles, firstRankPrize } = props
  if (!firstRankPrize) {
    return null
  }
  return (
    <>
      <CustomImage style={styles.FirstPrizeIcon} source={images['image_first_position_win']} />
      <CustomText style={styles.FirstPrizeText}>{`₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomText>
    </>
  )
}

const FirstPrizeTicket = (props:any) => {
  const { styles, prize, isMultiDay } = props

  if (isMultiDay) {
    return null
  }

  return (
    <>
      {
        prize > 1
          ? <View style={styles.MultipleTicketsContainer}>
              <CustomText style={styles.FirstPrizeTicketText}>1</CustomText>
              <CustomText style={styles.FirstPrizeTicketSuperScriptText}>st</CustomText>
              <CustomText style={styles.FirstPrizeTicketText}>{` - ${prize}`}</CustomText>
              <CustomText style={styles.FirstPrizeTicketSuperScriptText}>{getSuperScript(prize)}</CustomText>
            </View>
          : <CustomImage style={styles.FirstPrizeIcon} source={images['image_first_position_win']} />
      }
      <CustomImage source={images['image_ticket_icon']} style={styles.FirstPrizeTicketIcon}/>
    </>
  )
}

const BottomContainerData = (props:any) => {
  const { styles, firstRankPrize, isPrizeTicket, prize, isMultiDay, completionTime } = props

  let completionTimeText = ''
  if (completionTime) {
    completionTimeText = appendTextForSingular(completionTime, 'min', 's')
    if (completionTime >= 60) {
      const hrs = Math.round(completionTime / 60)
      completionTimeText = appendTextForSingular(hrs, 'hr', 's')
    }
  }

  return (
    <View style={styles.CardBottomContainer}>
      <View style={styles.CardBottomFirstPrize}>
        {
          isPrizeTicket
            ? <FirstPrizeTicket styles={styles} prize={prize} isMultiDay={isMultiDay} />
            : <FirstPrizeAmount styles={styles} firstRankPrize={firstRankPrize} />
        }
      </View>
      <View style={styles.CardBottomEndTime}>
        {
          completionTime
            ? <CustomText style={styles.TournamentEndText}>{`Takes ~${completionTimeText} to complete`}</CustomText>
            : null
        }
      </View>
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
    firstRankPrize,
    completionTime = randomNumberGenerator(10, 500, 0),
    lateRegEndTime = randomNumberGenerator(0, 180, 0)
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TourneyPresets = isDark ? TourneyListPresetsDark : TourneyListPresets

  let date = getDate(startTime)
  if (date === getDate(Date.now())) {
    date = "Today"
  }
  let time = getTime(startTime)

  if (Number(status) === TOURNEY_LIST_STATUS.REGISTERING) {
    const timeDiffInMinutes = Math.ceil(getDateDiffInMilliseconds(Date.now(), startTime) / 60000)
    if (timeDiffInMinutes >= 0 && timeDiffInMinutes <= 30) {
      date = 'Starts in'
      time = appendTextForSingular(timeDiffInMinutes || 1, 'min', 's')
    }
  } else if (Number(status) === TOURNEY_LIST_STATUS.LATE_REG && lateRegEndTime) {
    let lateRegEndTimeText = appendTextForSingular(lateRegEndTime, 'min', 's')
    if (lateRegEndTime >= 60) {
      const hrs = Math.floor(lateRegEndTime / 60)
      lateRegEndTimeText = appendTextForSingular(hrs, 'hr', 's')
      const mins = Math.floor(lateRegEndTime % 60)
      if (mins) {
        lateRegEndTimeText += ` ${appendTextForSingular(mins, 'min', 's')}`
      }
    }

    date = 'Ends in'
    time = lateRegEndTimeText
  }

  const prize = (isMultiDay || !isPrizeTicket)
    ? convertNumberToCommasKLC(winAmount, true, false, true)
    : (prizeTicketsCount || '')

  let showBottomContainer = true
  if (isPrizeTicket) {
    if (isMultiDay && !completionTime) {
      showBottomContainer = false
    }
  } else {
    if (!firstRankPrize && !completionTime) {
      showBottomContainer = false
    }
  }

  return (
    <CardView style={[styles.CardContainer, !showBottomContainer && { height: TOURNEY_CARD_TOP_HEIGHT }]} isTouchable={true} onPress={() => onPress(tourney)} shadowRatio={0}>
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
      {
        showBottomContainer
          ? <BottomContainerData
              styles={styles}
              firstRankPrize={firstRankPrize}
              isPrizeTicket={isPrizeTicket}
              prize={prize}
              isMultiDay={isMultiDay}
              completionTime={completionTime}
            />
          : null
      }
      {featured ? <FeaturedIcon styles={styles}/> : null}
    </CardView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
