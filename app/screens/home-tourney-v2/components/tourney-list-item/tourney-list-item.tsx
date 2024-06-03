import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { appendTextForSingular, convertNumberToCommasKLC, Device, getDate, getDateDiffInMilliseconds, getTime, images } from '@utils'
import { translate } from '@translate'
import { TOURNEY_LISTING_STATUS, TourneyListingPresets, TourneyListPresets, TourneyListPresetsDark } from '@constants'
import { useTheme } from '@theme'

import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity
} from '@components'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles, TOURNEY_CARD_TOP_HEIGHT } from './tourney-list-item.styles'
import { BottomContainerData, FeaturedIcon } from './components'
import { useStores } from '@models'

const tournamentCardIconUris = {
  1: images.image_tournament_icon,
  2: images.image_satellite_icon,
  3: images.image_bounty_icon,
  4: images.image_multi_day_icon,
  5: images.image_timer_icon
}

const getTourneyIcon = (tourney) => {
  if (tourney.isMultiDay) return 4
  else if (tourney.bountyTournament) return 3
  else if (tourney.timerTournament) return 5
  else if (tourney.parentTournamentId !== 0) return 2
  return 1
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
    status = TOURNEY_LISTING_STATUS.ANNOUNCED,
    isEntryTicket,
    isPrizeTicket,
    prizeTicketsCount,
    isMultiDay,
    firstRankPrize,
    completionTime,
    lateRegEndTime,
    tourneyShortName,
    isNGE
  } = tourney

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const TourneyPresets = TourneyListingPresets

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  let date = getDate(startTime)
  if (date === getDate(Date.now())) {
    date = 'Today'
  }
  let time = getTime(startTime)

  if (status === TOURNEY_LISTING_STATUS.REGISTERING) {
    const timeDiffInMinutes = Math.ceil(getDateDiffInMilliseconds(Date.now(), startTime) / 60000)
    if (timeDiffInMinutes >= 0 && timeDiffInMinutes <= 30) {
      date = 'Starts in'
      time = appendTextForSingular(timeDiffInMinutes || 1, 'min', 's')
    }
  } else if (status === TOURNEY_LISTING_STATUS.LATE_REG) {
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
  } else if (status === TOURNEY_LISTING_STATUS.STARTED) {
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
    <Container
      testID={testID}
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={() => onPress(tourney)}
    >
      <CustomShadowedView style={[styles.CardContainer, !showBottomContainer && { height: TOURNEY_CARD_TOP_HEIGHT }, style]}>
        <View style={[styles.CardTopContainer, !showBottomContainer && styles.CardTopContainerNoBottom]}>
          <CustomImage source={tournamentCardIconUris[getTourneyIcon(tourney)]} style={styles.TournamentImage}/>
          <View style={styles.CardTopRightContainer}>
            <CustomFastText testID={`${testID}-title`} numberOfLines={1} style={styles.TournamentNameText}>{tourneyShortName || tourneyName}{showDebugInfo && isNGE && <CustomFastText style={styles.NGETag}> NGE</CustomFastText>}</CustomFastText>
            <View style={styles.TournamentInfoContainer}>
              <View testID={`${testID}-prize`} style={styles.TournamentPrizeContainer}>
                <CustomImage width={16} height={16} style={styles.TournamentPrizeIcon} source={images.image_games_tournament_prize} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>{(isPrizeTicket && !isMultiDay) ? prize : `₹${prize}`}</CustomFastText>
                {isPrizeTicket && !isMultiDay && <CustomImage source={images.image_ticket_icon} style={styles.PrizeTicketIcon}/>}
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
              <View testID={`${testID}-register`} style={[styles.TournamentStatusView, { backgroundColor: TourneyPresets[status]?.backgroundColor || TourneyPresets[TOURNEY_LISTING_STATUS.ANNOUNCED]?.backgroundColor }]}>
                <CustomFastText style={styles.TournamentStatusText}>{TourneyPresets[status]?.label || TourneyPresets[TOURNEY_LISTING_STATUS.ANNOUNCED].label}</CustomFastText>
                <View style={styles.TournamentStatusArrow}/>
              </View>
            </View>
          </View>
        </View>
        {
          showBottomContainer
            ? <BottomContainerData
              testID={testID}
              firstRankPrize={firstRankPrize}
              isPrizeTicket={isPrizeTicket}
              prize={prize}
              isMultiDay={isMultiDay}
              completionTime={completionTime}
              status={status}
            />
            : null
        }
        {featured ? <FeaturedIcon /> : null}
      </CustomShadowedView>
    </Container>
  )
}

export const TourneyListItemV2 = memo(TourneyListItemComponent)
