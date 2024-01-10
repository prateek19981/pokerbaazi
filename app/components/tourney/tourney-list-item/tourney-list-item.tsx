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
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity,
} from '../../custom-native-components'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles, TOURNEY_CARD_TOP_HEIGHT } from './tourney-list-item.styles'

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
      <CustomFastText style={styles.FeaturedText}>{translate('tourney.featured')}</CustomFastText>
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
      <CustomFastText style={styles.FirstPrizeText}>{`₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomFastText>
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
              <CustomFastText style={styles.FirstPrizeTicketText}>1</CustomFastText>
              <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>st</CustomFastText>
              <CustomFastText style={styles.FirstPrizeTicketText}>{` - ${prize}`}</CustomFastText>
              <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>{getSuperScript(prize)}</CustomFastText>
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
        <CustomFastText
          testID={`${testID}-footer-right`}
          style={styles.TournamentEndText}
        >{`Takes ~ ${completionTimeText} to complete`}</CustomFastText>
      ) : null}
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const TourneyListItemComponent: FunctionComponent<TourneyListItemProps> = (props) => {
  const { tourney, onPress, style } = props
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
        style={[styles.CardContainer, !showBottomContainer && { height: TOURNEY_CARD_TOP_HEIGHT }, style]}
        onPress={() => onPress(tourney)}
        // unstable_pressDelay={150}
      >
        <View style={[styles.CardTopContainer, !showBottomContainer && styles.CardTopContainerNoBottom]}>
          <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.TournamentImage}/>
          <View style={styles.CardTopRightContainer}>
            <CustomFastText testID={`${testID}-title`} numberOfLines={1} style={styles.TournamentNameText}>{tourneyShortName || tourneyName}</CustomFastText>
            <View style={styles.TournamentInfoContainer}>
              <View testID={`${testID}-prize`} style={styles.TournamentPrizeContainer}>
                <CustomImage width={16} height={16} style={styles.TournamentPrizeIcon} source={images.image_games_tournament_prize} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>{(isPrizeTicket && !isMultiDay) ? prize : `₹${prize}`}</CustomFastText>
                {isPrizeTicket && !isMultiDay && <CustomImage source={images['image_ticket_icon']} style={styles.PrizeTicketIcon}/>}
              </View>
              <View testID={`${testID}-player`} style={styles.TournamentPlayersContainer}>
                <CustomImage style={styles.TournamentPlayersIcon} source={images.image_games_tournament_players} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPlayersText]}>{playerCount}</CustomFastText>
              </View>
              <View testID={`${testID}-entry`} style={styles.TournamentEntryContainer}>
                <CustomImage style={styles.TournamentEntryIcon} source={isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry} />
                <CustomFastText style={[styles.TournamentInfoText, isEntryTicket ? styles.TournamentEntryTicketText : styles.TournamentEntryText]}>
                  {isEntryTicket ? `(${translate('tourney.ticket')})` : `₹${convertNumberToCommasKLC(buyIn, true, false, true)}`}
                </CustomFastText>
              </View>
            </View>
            <View
              style={[
                styles.TournamentTimeStatusView,
                { borderColor: TourneyPresets[status]?.borderColor },
                { backgroundColor: TourneyPresets[status]?.backgroundColorAlternate }
              ]}
            >
              <CustomFastText testID={`${testID}-date`} style={styles.TournamentDateText} numberOfLines={1}>
                {date}<CustomFastText style={[styles.TournamentDateText, styles.TournamentTimeText]}> {time}</CustomFastText>
              </CustomFastText>
              <View testID={`${testID}-register`} style={[styles.TournamentStatusView, { backgroundColor: TourneyPresets[status]?.backgroundColor || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].backgroundColor }]}>
                <CustomFastText style={styles.TournamentStatusText}>{TourneyPresets[status]?.label || TourneyPresets[TOURNEY_LIST_STATUS.ANNOUNCED].label}</CustomFastText>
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
