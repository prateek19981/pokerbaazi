import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import {
  appendTextForSingular,
  convertNumberToCommasKLC, Device,
  getDate,
  getDateDiffInMilliseconds,
  getSuperScript,
  getTime,
  images,
} from '@utils'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets, TourneyListPresetsDark } from '@constants'
import { useTheme } from '@theme'

import {
  AnimationType,
  CustomImage,
  CustomShadowedView,
  CustomText,
  CustomTouchable,
  CustomTouchableOpacity,
} from '../custom-native-components'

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
  const { styles, firstRankPrize, isPrizeTicket, prize, isMultiDay, completionTime, status, testID } = props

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
      <View testID={`${testID}-footer-left`} style={styles.CardBottomFirstPrize}>
        {isPrizeTicket ? (
          <FirstPrizeTicket styles={styles} prize={prize} isMultiDay={isMultiDay} />
        ) : (
          <FirstPrizeAmount styles={styles} firstRankPrize={firstRankPrize} />
        )}
      </View>
      {completionTime && [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(Number(status)) ? (
        <CustomText
          testID={`${testID}-footer-right`}
          style={styles.TournamentEndText}
        >{`Takes ~ ${completionTimeText} to complete`}</CustomText>
      ) : null}
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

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
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    isMultiDay,
    firstRankPrize,
    completionTime,
    lateRegEndTime,
    tourneyShortName,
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
  } else if (Number(status) === TOURNEY_LIST_STATUS.LATE_REG) {
    if (lateRegEndTime) {
      let lateRegEndTimeText = appendTextForSingular(lateRegEndTime, 'min', 's')
      if (lateRegEndTime >= 60) {
        const hrs = Math.floor(lateRegEndTime / 60)
        lateRegEndTimeText = appendTextForSingular(hrs, 'hr', 's')
        const mins = Math.floor(lateRegEndTime % 60)
        if (mins) {
          lateRegEndTimeText += ` ${appendTextForSingular(mins, 'min', 's')}`
        }
      }

      date = 'Reg Ends In'
      time = lateRegEndTimeText
    } else {
      date = 'Running Since'
    }
  } else if (Number(status) === TOURNEY_LIST_STATUS.STARTED) {
    date = 'Running Since'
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

  const testID = `games-lobby-tournaments-list-item-${startTime}`

  return (
    <CustomShadowedView>
      <Container
        testID={testID}
        useRn={true}
        animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
        style={[styles.CardContainer, !showBottomContainer && { height: TOURNEY_CARD_TOP_HEIGHT }]}
        onPress={() => onPress(tourney)}
        // unstable_pressDelay={150}
      >
        <View style={styles.CardTopContainer}>
          <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.TournamentImage}/>
          <View style={styles.CardTopRightContainer}>
            <CustomText testID={`${testID}-title`} numberOfLines={1} style={styles.TournamentNameText}>{tourneyShortName || tourneyName}</CustomText>
            <View style={styles.TournamentInfoContainer}>
              <View testID={`${testID}-prize`} style={styles.TournamentPrizeContainer}>
                <PrizeIcon width={16} height={16} style={styles.TournamentPrizeIcon} />
                <CustomText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>{(isPrizeTicket && !isMultiDay) ? prize : `₹${prize}`}</CustomText>
                {isPrizeTicket && !isMultiDay && <CustomImage source={images['image_ticket_icon']} style={styles.PrizeTicketIcon}/>}
              </View>
              <View testID={`${testID}-player`} style={styles.TournamentPlayersContainer}>
                <PlayersIcon width={16} height={16} style={styles.TournamentPlayersIcon} />
                <CustomText style={[styles.TournamentInfoText, styles.TournamentPlayersText]}>{playerCount}</CustomText>
              </View>
              <View testID={`${testID}-entry`} style={styles.TournamentEntryContainer}>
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
            <View
              style={[
                styles.TournamentTimeStatusView,
                { borderColor: TourneyPresets[status]?.borderColor },
                { backgroundColor: TourneyPresets[status]?.backgroundColorAlternate }
              ]}
            >
              <CustomText testID={`${testID}-date`} style={styles.TournamentDateText} numberOfLines={1}>
                {date}<CustomText style={styles.TournamentTimeText}> {time}</CustomText>
              </CustomText>
              <View testID={`${testID}-register`} style={[styles.TournamentStatusView, { backgroundColor: TourneyPresets[status]?.backgroundColor || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor }]}>
                <CustomText style={styles.TournamentStatusText}>{TourneyPresets[status]?.label || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</CustomText>
                <View style={styles.TournamentStatusArrow}/>
              </View>
            </View>
          </View>
        </View>
        {
          showBottomContainer
            ? <BottomContainerData
                testID={testID}
                styles={styles}
                firstRankPrize={firstRankPrize}
                isPrizeTicket={isPrizeTicket}
                prize={prize}
                isMultiDay={isMultiDay}
                completionTime={completionTime}
                status={status}
              />
            : null
        }
        {featured ? <FeaturedIcon styles={styles}/> : null}
      </Container>
    </CustomShadowedView>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
