import { getImage } from '@assets'
import React, { FC, FunctionComponent, JSX, memo, PropsWithChildren, useCallback, useMemo } from 'react'
import { View } from 'react-native'

import { appendTextForSingular, convertNumberToCommasKLC, Device, getDate, getDateDiffInMilliseconds, getTime, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { TOURNEY_LIST_STATUS, TourneyListPresets, TourneyListPresetsDark, TOURNEY_LISTING_STATUS, TourneyListingPresets, TourneyDetailsTabName } from '@constants'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { AicDiscountChip, AICBuyinModal } from '@components'
import { CustomLinearGradient } from '@components'

import { AnimationType, CustomFastText, CustomImage, CustomShadowedView, CustomPressable, CustomTouchableOpacity } from '../../custom-native-components'
import { PokerGameUtils } from '../../../screens/poker-tables/poker-table-main/utils'
import { BottomContainerData, FeaturedIcon, NGEDebugInfo } from './components'

import { TourneyListItemProps } from './tourney-list-item.props'
import { makeStyles, TOURNEY_CARD_TOP_HEIGHT, TOURNEY_CARD_BOTTOM_HEIGHT, AIC_STRIP_HEIGHT, AIC_STRIKE_THROUGH_HEIGHT } from './tourney-list-item.styles'
import { getSplitDateTime, TOURNAMENT_TYPE_MAP } from '@services'

const Container = Device.isIOS ? CustomPressable : CustomTouchableOpacity

const prizeSeats = [0, 1]

const getCardHeight = (showBottomContainer: boolean, isAICMember: boolean, isAICEnabledForTourney: boolean, showAICStrip: boolean) => {
  const result = {
    cardTotalHeight: TOURNEY_CARD_TOP_HEIGHT,
    cardTopHeight: TOURNEY_CARD_TOP_HEIGHT
  }

  if (isAICEnabledForTourney && showAICStrip) {
    result.cardTopHeight = result.cardTopHeight + AIC_STRIP_HEIGHT
    if (isAICMember) {
      result.cardTopHeight = result.cardTopHeight + AIC_STRIKE_THROUGH_HEIGHT
    }
  }

  if (showBottomContainer) {
    result.cardTotalHeight = result.cardTopHeight + TOURNEY_CARD_BOTTOM_HEIGHT
  }

  return result
}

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

const GRADIENT_PROPS = {
  colors: [colors.palette.white, colors.palette.yellowde],
  locations: [0.5, 0.9],
  useAngle: true,
  angle: 95
}

interface IContainerComponentProps extends PropsWithChildren {
  isAICDiscounted: boolean
  height: number
  showBottomContainer: boolean
}

const ContainerComponent: FC<IContainerComponentProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isAICDiscounted, height, showBottomContainer, children } = props

  if (isAICDiscounted) {
    return (
      <CustomLinearGradient
        {...GRADIENT_PROPS}
        style={[
          styles.CardTopContainer,
          { height },
          !showBottomContainer && styles.CardTopContainerNoBottom
        ]}
      >
        <CustomImage source={getImage('aic_membership_pattern')} style={styles.MembershipPattern} resizeMode={'cover'} />
        {children}
      </CustomLinearGradient>
    )
  } else {
    return <View style={[styles.CardTopContainer, !showBottomContainer && styles.CardTopContainerNoBottom]}>{children}</View>
  }
}

const TourneyListItemComponent: FunctionComponent<TourneyListItemProps> = (props) => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourney, onPress, style, isNewListing = false, isHorizontalListItem = false, dimmed = false } = props
  const {
    tourneyName = '',
    featured,
    winAmount = 0,
    playerCount = 0,
    buyIn = 0,
    startTime,
    status = 0,
    isPrizeTicket,
    prizeTicketsCount,
    isMultiDay,
    firstRankPrize,
    completionTime,
    tourneyShortName,
    isNGE = false,
    satelliteCount = 0,
    isSubscriptionEnabled = false,
    subscribedMemberBuyin,
    tournamentSubscribedMemberBuyin,
    isTournamentSubscriptionEnabled,
    tournamentType,
    tournamentResumeTime
  } = tourney

  let { isEntryTicket } = tourney
  const STATUS_ENUM = isNewListing ? TOURNEY_LISTING_STATUS : TOURNEY_LIST_STATUS

  const { showDebugInfo } = store.DebuggerStore
  const { specialTourneyData, showBetaTagOnNGE = true } = store.AppStaticConfigStore.tournamentConfig || {}
  const isTrophyCabinetEnabled = store.AppStaticConfigStore.trophyCabinetConfig?.enabled
  const { discountChipAIC, discountChipNonAIC } = store.AppStaticConfigStore.aicConfig?.tourney || {}
  const isAICEnabledForTourney = isTournamentSubscriptionEnabled || false
  const isAICMember = isSubscriptionEnabled || store.AICStore.aicMemberData?.aicActiveMember
  const discountedPrice = isAICMember ? subscribedMemberBuyin : tournamentSubscribedMemberBuyin
  const showAICStrip: boolean = (buyIn - discountedPrice) > 0
  const isAICDiscounted = isAICEnabledForTourney && isAICMember
  const isNonAICDiscounted = isAICEnabledForTourney && !isAICMember
  const TourneyPresets = isNewListing ? TourneyListingPresets : isDark ? TourneyListPresetsDark : TourneyListPresets
  const showSatelliteCount = satelliteCount > 0 && status === STATUS_ENUM.REGISTERING
  const isPSLTourney = tournamentType === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT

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

  let date = getDate(startTime)
  if (date === getDate(Date.now())) {
    date = 'Today'
  }
  let time = getTime(startTime)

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
  } else if (status === STATUS_ENUM.PAUSED) {
    date = 'Resuming in'
    const timeDiffInMinutes = !!tournamentResumeTime && tournamentResumeTime > Date.now() ? Math.floor((tournamentResumeTime - Date.now())) : 0
    const [ days, hours, minutes ] = getSplitDateTime(timeDiffInMinutes)
    if (days > 0) {
      time = appendTextForSingular(days, 'day', 's')
    } else if (hours > 0) {
      time = appendTextForSingular(hours, 'hr', 's')
    } else {
      time = appendTextForSingular(minutes, 'min', 's')
    }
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
  const prizeText = isPrizeTicket && !isMultiDay ? prizeSeats.includes(prize as number) ? `${prize} Seat` :  `${prize} Seats` : isPSLTourney ? `${prize}` : `₹${prize}`
  const cardHeight = getCardHeight(showBottomContainer, isAICMember, isAICEnabledForTourney, showAICStrip)

  const onTourneyPress = useCallback((initialTabName: TourneyDetailsTabName | undefined = undefined): void => {
    onPress(tourney, initialTabName)
  }, [onPress, tourney])

  const testID = `games-lobby-tournaments-list-item-${startTime}`

  const openAicBuyinModal = (): void => {

    store.ToasterStore.showBottomSheetDialog({
      id: 'AicBuyinModal',
      children: <AICBuyinModal originalPrice={tourney.buyIn} discountedPrice={discountedPrice} />,
      handleComponent: null,
      snapPoints: [570]
    })
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_INFO_CLICKED, store.AuthStore, {
      tournament_name: tourney.tourneyName
    })
  }

  /**
   * ##WORKAROUND## [must be handled in BE in future]
   * Forcefully make PSL tournaments ticket only
   * this is to cater a specific PSL requirement
   */
  if (isPSLTourney) {
    isEntryTicket = true
  }

  return (
    <Container
      testID={testID}
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={() => onTourneyPress()}
    >
      <CustomShadowedView style={[styles.CardContainer, { height: cardHeight.cardTotalHeight }, style, isAICDiscounted ? styles.AicBg : null ]}>
        <ContainerComponent height={cardHeight.cardTopHeight} isAICDiscounted={isAICDiscounted} showBottomContainer={showBottomContainer}>

          <CustomImage source={dimmed ? getImage('image_trophy_dimmed') : PokerGameUtils.getTourneyIcon(tourney, specialTourneyData, isTrophyCabinetEnabled)} style={styles.TournamentImage} resizeMode={'contain'} />

          <View style={[styles.CardTopRightContainer, { height: cardHeight.cardTopHeight }]}>
            <View style={styles.Row1}>
              <CustomFastText testID={`${testID}-title`} numberOfLines={1} style={styles.TournamentNameText}>
                {tourneyShortName || tourneyName}
              </CustomFastText>
            </View>
            {
              isAICDiscounted && (buyIn !== discountedPrice)
                ? (
                  <View style={styles.StrikeThroughContainer}>
                    <CustomFastText style={styles.StrikeThrough}>
                      {`₹${convertNumberToCommasKLC(buyIn, true, false, true)}`}
                    </CustomFastText>
                  </View>
                )
                : null
            }
            <View style={styles.Row2}>
              <View testID={`${testID}-prize`} style={[styles.TournamentPrizeContainer, isHorizontalListItem && styles.Flex0]}>
                <CustomImage style={styles.TournamentPrizeIcon} source={dimmed ? getImage('image_prize_icon_dimmed') :  images.image_games_tournament_prize} />
                <CustomFastText style={[styles.TournamentInfoText, styles.TournamentPrizeText, dimmed && styles.GrayText]}>
                  {prizeText}
                  {isPSLTourney ? <CustomFastText style={styles.TournamentPrizePoints}>{'(pts)'}</CustomFastText> : null}
                </CustomFastText>
              </View>
              <View testID={`${testID}-player`} style={[styles.TournamentPlayersContainer, isHorizontalListItem && styles.Flex0]}>
                <CustomImage style={styles.TournamentPlayersIcon} source={dimmed ? getImage('image_user_dimmed') : images.image_games_tournament_players} />
                <CustomFastText style={styles.TournamentInfoText}>{playerCount}</CustomFastText>
              </View>
              <View style={[styles.TournamentEntryContainer, isHorizontalListItem && styles.Flex0]}>
                <View testID={`${testID}-entry`} style={styles.TournamentEntrySubContainer}>
                  {dimmed
                    ? (
                      <CustomImage
                        style={styles.CashDimmed}
                        source={getImage('image_cash_icon_dimmed')}
                        resizeMode='contain'
                      />
                    )
                    : (
                      <CustomImage
                        style={styles.TournamentEntryIcon}
                        source={isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry}
                      />
                    )}
                  <CustomFastText style={[styles.TournamentInfoText, isEntryTicket ? styles.TournamentEntryTicketText : {}]}>
                    {isEntryTicket ? `(${translate('tourney.ticket')})` : `₹${convertNumberToCommasKLC((isAICDiscounted && (buyIn !== discountedPrice)) ? discountedPrice : buyIn, true, false, true)}`}
                  </CustomFastText>
                </View>
              </View>
            </View>
            {
              (isNonAICDiscounted || isAICDiscounted) && showAICStrip
                ? (
                  <View style={styles.DiscountChipWrapperAIC}>
                    <AicDiscountChip buyIn={buyIn} membershipPrice={discountedPrice} onPress={!isAICMember ? openAicBuyinModal : undefined} isAicMember={isAICMember} title={isAICMember ? discountChipAIC : discountChipNonAIC} />
                  </View>
                )
                : null
            }
            <View style={styles.Row3}>
              <View style={[
                styles.TournamentTimeStatusView,
                { borderColor: dimmed ? colors.palette.grayDA : TourneyPresets[status]?.borderColor },
                { backgroundColor: dimmed ? colors.palette.grayF6 : TourneyPresets[status]?.backgroundColorAlternate }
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
                    { backgroundColor: dimmed ? colors.palette.grey9D : TourneyPresets[status]?.backgroundColor || TourneyPresets[STATUS_ENUM.ANNOUNCED].backgroundColor }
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
        </ContainerComponent>
        {
          showBottomContainer
            ? <BottomContainerData testID={testID} prize={prize} isNewListing={isNewListing} tourney={tourney} onPress={onPress} dimmed={dimmed} />
            : null
        }
        {featured ? <FeaturedIcon /> : null}
        {showDebugInfo && isNGE && !Device.isRelease ? <NGEDebugInfo tourney={tourney} /> : null}
        {(showBetaTagOnNGE && isNGE && !(Device.isRelease && Device.isIOS)) ? <BetaTag /> : null}
      </CustomShadowedView>
    </Container>
  )
}

export const TourneyListItem = memo(TourneyListItemComponent)
