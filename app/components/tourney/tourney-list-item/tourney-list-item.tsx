import { getImage } from '@assets'
import React, { FunctionComponent, JSX, memo, useCallback, useMemo } from 'react'
import { View } from 'react-native'

import { appendTextForSingular, convertNumberToCommasKLC, Device, getDate, getDateDiffInMilliseconds, getTime, images } from '@utils'
import { translate } from '@translate'
import {
  TOURNEY_LIST_STATUS,
  TourneyListPresets,
  TourneyListPresetsDark,
  TOURNEY_LISTING_STATUS,
  TourneyListingPresets,
  TourneyDetailsTabName
} from '@constants'
import { useTheme } from '@theme'

import {
  AnimationType,
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity
} from '../../custom-native-components'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles, TOURNEY_CARD_HEIGHT, TOURNEY_CARD_TOP_HEIGHT } from './tourney-list-item.styles'
import { BottomContainerData, FeaturedIcon, NGEDebugInfo } from './components'
import { useStores } from '@models'

const isSpecialTourney = (tourney: TourneyType, specialTourneyIdentifier: string, matchStartsWith = false): boolean => {
  if (!specialTourneyIdentifier) {
    return false
  }

  if (matchStartsWith) {
    return (
      tourney.tourneyShortName?.toLowerCase()?.startsWith(specialTourneyIdentifier.toLowerCase() || '') ||
      tourney.tourneyName?.toLowerCase()?.startsWith(specialTourneyIdentifier.toLowerCase() || '')
    )
  } else {
    return (
      tourney.tourneyShortName?.toLowerCase()?.includes(specialTourneyIdentifier.toLowerCase() || '') ||
      tourney.tourneyName?.toLowerCase()?.includes(specialTourneyIdentifier.toLowerCase() || '')
    )
  }
}

const isSpecialTrophy = (tourney: TourneyType, specialTrophyIdentifiers: string[], matchStartsWith = false): boolean => {
  !tourney.parentTournamentId && specialTrophyIdentifiers.some(
    (wptTrophyIdentifier: string) =>
      wptTrophyIdentifier &&
      matchStartsWith
        ? (
          tourney.tourneyShortName?.toLowerCase()?.startsWith(wptTrophyIdentifier?.toLowerCase() || '') ||
          tourney.tourneyName?.toLowerCase()?.startsWith(wptTrophyIdentifier?.toLowerCase() || '')
        )
        : (
          tourney.tourneyShortName?.toLowerCase()?.includes(wptTrophyIdentifier?.toLowerCase() || '') ||
          tourney.tourneyName?.toLowerCase()?.includes(wptTrophyIdentifier?.toLowerCase() || '')
        )
  )
}

export const getTourneyIcon = (tourney: TourneyType, specialTourneyData?: { specialTourneyIdentifier?: string; specialTrophyIdentifiers?: string[]; specialTourneyImageUrls?: { [key: string]: string }; matchStartsWith: boolean }, isTrophyCabinetEnabled = false): CustomImageSource => {

  if (isTrophyCabinetEnabled && tourney?.listingImg) return ({ uri: tourney.listingImg })

  const { specialTourneyIdentifier = '', specialTrophyIdentifiers = [], specialTourneyImageUrls = {}, matchStartsWith = false } = specialTourneyData || {}

  const isSpecialTourneyEvent = isSpecialTourney(tourney, specialTourneyIdentifier, matchStartsWith)
  const isSpecialTrophyEvent = specialTrophyIdentifiers?.length && isSpecialTrophy(tourney, specialTrophyIdentifiers, matchStartsWith)
  const specialTourneyImages = isSpecialTourneyEvent ? specialTourneyImageUrls : { }

  if (isSpecialTrophyEvent) {
    return specialTourneyImages.trophy ? { uri: specialTourneyImages.trophy } : getImage('tournament_icon_default')
  } else if (tourney.isMultiDay && !tourney.isFinalDay) {
    return specialTourneyImages.multiDayQualifier ? { uri: specialTourneyImages.multiDayQualifier } : getImage('tournament_icon_multi_day')
  } else if (tourney.bountyTournament) {
    return specialTourneyImages.bountyKnockout ? { uri: specialTourneyImages.bountyKnockout } : getImage('tournament_icon_bounty')
  } else if (tourney.timerTournament) {
    return specialTourneyImages.timer ? { uri: specialTourneyImages.timer } : getImage('tournament_icon_timer')
  } else if (tourney.parentTournamentId !== 0) {
    return specialTourneyImages.satellite ? { uri: specialTourneyImages.satellite } : getImage('tournament_icon_satellite')
  }
  return specialTourneyImages.default ? { uri: specialTourneyImages.default } : getImage('tournament_icon_default')
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const prizeSeats = [0, 1]

export const BetaTag = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.BetaTagOuterContainer}>
      <CustomShadowedView style={styles.BetaTagContainer}>
        <CustomFastText style={styles.BetaTag}>BETA</CustomFastText>
      </CustomShadowedView>
    </View>
  )
}

const TourneyListItemComponent: FunctionComponent<TourneyListItemProps> = (props) => {
  const { tourney, onPress, style, isNewListing = false } = props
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
    tourneyShortName,
    isNGE = false,
    satelliteCount = 0
  } = tourney

  const STATUS_ENUM = isNewListing ? TOURNEY_LISTING_STATUS : TOURNEY_LIST_STATUS

  const lateRegEndTime = useMemo(() => {
    if (isNGE) {
      if (status === STATUS_ENUM.LATE_REG && tourney.lateRegEndTime && tourney.lateRegEndTime > Date.now()) {
        return Math.ceil((tourney.lateRegEndTime - Date.now()) / 1000 / 60)
      } else {
        return 0
      }
    } else {
      return tourney.lateRegEndTime
    }
  }, [tourney.lateRegEndTime, status])

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore
  const { specialTourneyData, showBetaTagOnNGE = true } = store.AppStaticConfigStore?.tournamentConfig || {}
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const TourneyPresets = isNewListing ? TourneyListingPresets : isDark ? TourneyListPresetsDark : TourneyListPresets

  let date = getDate(startTime)
  if (date === getDate(Date.now())) {
    date = 'Today'
  }
  let time = getTime(startTime)
  const showSatelliteCount = satelliteCount > 0 && status === STATUS_ENUM.REGISTERING

  if (status === STATUS_ENUM.REGISTERING) {
    const timeDiffInMinutes = Math.ceil(getDateDiffInMilliseconds(Date.now(), startTime) / 60000)
    if (timeDiffInMinutes >= 0 && timeDiffInMinutes <= 30) {
      date = 'Starts in'
      time = appendTextForSingular(timeDiffInMinutes || 1, 'min', 's')
    }
  } else if (status === STATUS_ENUM.LATE_REG) {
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
  } else if (status === STATUS_ENUM.STARTED) {
    date = 'Running Since'
  }

  const prize = (isMultiDay || !isPrizeTicket)
    ? convertNumberToCommasKLC(winAmount, true, false, true)
    : (prizeTicketsCount || '')

  let showBottomContainer = true
  if (isPrizeTicket) {
    if (isMultiDay && !completionTime) {
      showBottomContainer = showSatelliteCount
    }
  } else {
    if (!firstRankPrize && !completionTime) {
      showBottomContainer = showSatelliteCount
    }
  }

  const cardHeight = useMemo((): number => {
    if (showBottomContainer) {
      return TOURNEY_CARD_HEIGHT
    } else {
      return TOURNEY_CARD_TOP_HEIGHT
    }
  }, [showBottomContainer])

  const onTourneyPress = useCallback((initialTabName: TourneyDetailsTabName | undefined = undefined): void => {
    onPress(tourney, initialTabName)
  }, [onPress, tourney])

  const testID = `games-lobby-tournaments-list-item-${startTime}`

  return (
    <Container
      testID={testID}
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={() => onTourneyPress()}
    >
      <CustomShadowedView style={[styles.CardContainer, { height: cardHeight }, style]}>
        <View style={[styles.CardTopContainer, !showBottomContainer && styles.CardTopContainerNoBottom]}>
          <CustomImage source={getTourneyIcon(tourney, specialTourneyData, isTrophyCabinetEnabled)} style={styles.TournamentImage} resizeMode={'contain'} />
          {(showDebugInfo && isNGE && !Device.isRelease)
            ? (
              <View style={styles.NGETagContainer}>
                <CustomFastText style={styles.NGETag}>NGE</CustomFastText>
              </View>
            )
            : null
          }
          <View style={styles.CardTopRightContainer}>
            <CustomFastText testID={`${testID}-title`} numberOfLines={1} style={styles.TournamentNameText}>
              {tourneyShortName || tourneyName}
            </CustomFastText>
            <View style={styles.TournamentInfoContainer}>
              <View testID={`${testID}-prize`} style={styles.TournamentPrizeContainer}>
                <CustomImage style={styles.TournamentPrizeIcon} source={images.image_games_tournament_prize} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPrizeText]}>
                  {isPrizeTicket && !isMultiDay ? prizeSeats.includes(prize) ? `${prize} Seat` :  `${prize} Seats` : `₹${prize}`}
                </CustomFastText>
              </View>
              <View testID={`${testID}-player`} style={styles.TournamentPlayersContainer}>
                <CustomImage style={styles.TournamentPlayersIcon} source={images.image_games_tournament_players} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPlayersText]}>{playerCount}</CustomFastText>
              </View>
              <View testID={`${testID}-entry`} style={styles.TournamentEntryContainer}>
                <CustomImage
                  style={styles.TournamentEntryIcon}
                  source={isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry}
                />
                <CustomFastText
                  style={[styles.TournamentInfoText, isEntryTicket ? styles.TournamentEntryTicketText : styles.TournamentEntryText]}
                >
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
              <View style={styles.TournamentTimeView}>
                <CustomFastText testID={`${testID}-date`} style={styles.TournamentDateText} numberOfLines={1}>{`${date} `}</CustomFastText>
                <CustomFastText testID={`${testID}-time`} style={[styles.TournamentDateText, styles.TournamentTimeText]} numberOfLines={1}>{time}</CustomFastText>
              </View>
              <View
                testID={`${testID}-register`}
                style={[
                  styles.TournamentStatusView,
                  { backgroundColor: TourneyPresets[status]?.backgroundColor || TourneyPresets[STATUS_ENUM.ANNOUNCED].backgroundColor }
                ]}
              >
                <CustomFastText style={styles.TournamentStatusText}>
                  {TourneyPresets[status]?.label || TourneyPresets[STATUS_ENUM.ANNOUNCED].label}
                </CustomFastText>
                <View style={styles.TournamentStatusArrow} />
              </View>
            </View>
          </View>
        </View>
        {showBottomContainer
          ? (
            <BottomContainerData testID={testID} prize={prize} isNewListing={isNewListing} tourney={tourney} onPress={onPress} />
          )
          : null}
        {featured ? <FeaturedIcon /> : null}
        {showDebugInfo && isNGE && !Device.isRelease ? <NGEDebugInfo tourney={tourney} /> : null}
        {(showBetaTagOnNGE && isNGE) ? <BetaTag /> : null}
      </CustomShadowedView>
    </Container>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
