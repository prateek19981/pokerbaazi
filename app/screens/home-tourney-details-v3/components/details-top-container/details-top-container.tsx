import { getImage } from '@assets'
import { DEFAULT_BLIND_LEVEL, DEFAULT_DYNAMIC_DATA, IBlindStructureData, IDynamicLobbyData } from '@baazi-games/connector-services'
import { EBuyinBreakupTypes, IBuyinBreakupData, ITourneySubscriptionData, IUserTourneyStatus, TOURNAMENT_PRIZE_TYPE } from '@baazi-games/connector-services/connector-sfs/constants.ts'
import { AICBuyinModal, AicDiscountChip, CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon, onPressInfo } from '@components'
import { COIN_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import {
  convertNumberToCommasKLC,
  DATE_FORMAT,
  getFormattedDate,
  getFormattedPrize,
  images,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useMemo, JSX } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { getCurrentLevel, getTimeContainerTagValues, getTimeHeading, getTransformedBuyinBreakup } from '../../utils/helper'
import { BlindsUpComponentNGE } from '../blinds-up/blinds-up'
import { LateRegComponentNGE } from '../late-reg/late-reg'
import { ContentObject } from '../list-header/list-header'
import { StartsInComponentNGE } from '../starts-in/starts-in'
import { makeStyles } from './details-top-container.styles'
import { useStores } from '@models'

const ENTRIES_MODAL_ID = 'ENTRIES_MODAL_ID'

interface ILateRegClosedTagProps {
  isLateRegistrationActive: boolean
  tournamentStatus: TOURNEY_LIST_STATUS
  lateRegistrationEndingTimeStamp: number
  isMultiDayFinalTourney: boolean
}

enum EntriesLabel {
  QUALIFIED = 'Qualified',
  PLAYERS_LEFT = 'Players Left',
  TOTAL = 'Total Entries',
  UNIQUE = 'Unique Entries',
  RE_ENTRIES = 'Re-entries'
}

const LateRegClosedTag: FC<ILateRegClosedTagProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isLateRegistrationActive, tournamentStatus, lateRegistrationEndingTimeStamp, isMultiDayFinalTourney } = props

  if (isLateRegistrationActive || tournamentStatus !== TOURNEY_LIST_STATUS.STARTED || lateRegistrationEndingTimeStamp > Date.now() || isMultiDayFinalTourney) {
    return null
  }

  return <CustomFastText style={styles.LateRegClosedText}>• Late Reg Closed</CustomFastText>
}

interface IDetailsTopContainerProps {
  tourneyDetails: TTourneyDetailsV2Type
}

export const DetailsTopContainer: FC<IDetailsTopContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { tourneyDetails } = props

  const stakeDetails: IBlindStructureData[] = useMemo(
    () => (tourneyDetails?.stakeDetails || []) as IBlindStructureData[],
    [tourneyDetails?.stakeDetails]
  )

  const entriesCount = tourneyDetails?.playerEntriesList?.length || 0

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const userTournamentStatusData: IUserTourneyStatus = tourneyDetails?.userTourneyStatusData
    ? (tourneyDetails.userTourneyStatusData as IUserTourneyStatus)
    : ({} as unknown as IUserTourneyStatus)
  const { isAicDiscountApplicable = false } = userTournamentStatusData

  const {
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    nextBlindLevel = DEFAULT_BLIND_LEVEL,
    isTourneyOnBreak = false,
    isLateRegistrationActive,
    lateRegistrationEndingTimeStamp = 0,
    nextLevelInSec = 0,
    blindLevelIncrementTime = 1,
    totalPrizePool = 0,
    rebuyFinishLevel = 0,
    reentryRebuyCount = 0,
    uniquePlayerCount = 0,
    remainingPlayerCount = 0,
    registerCoinTypes = [],
    tourneyStartTimestamp = 0,
    tourneyEndTimestamp = 0,
    regStartTimestamp = 0,
    buyInDetails = [],
    totalBuyin = 0,
    tournamentName,
    prizeType,
    isMultiDay,
    isFinalDay,
    pauseResponseData
  } = dynamicLobbyData

  const isMultiDayFinalTourney = isMultiDay && isFinalDay

  const discountData: ITourneySubscriptionData = tourneyDetails?.discountData
    ? (tourneyDetails.discountData as ITourneySubscriptionData)
    : ({} as unknown as ITourneySubscriptionData)
  const { subscribedMemberBuyin, isSubscriptionEnabled, discountedBuyInBreakup, isDiscountAvailed } = discountData
  const isEntryTicket: boolean = (registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET) || (isMultiDay && isFinalDay)

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)
  const { discountChipNonAIC, discountChipAIC } = store?.AppStaticConfigStore?.aicConfig?.tourney || {}
  const isAICEnabledForTourney = store.AppStaticConfigStore?.aicConfig?.tourney?.enabled
  const isAICMember = store.AICStore?.aicMemberData?.aicActiveMember
  const isDiscounted = isAICEnabledForTourney && isAICMember && isSubscriptionEnabled && isAicDiscountApplicable
  const isNonAICDiscounted = isAICEnabledForTourney && isSubscriptionEnabled && !isAICMember
  const resumeTimestamp = pauseResponseData?.nextPauseData?.epochTimeToResume ?? 0

  const getTimeValues = useMemo(() => {
    let timeTitle = ''
    let timeTitleValue = ''
    let timeTitleSecondary = ''
    let timeTitleValueSecondary = ''

    const startTime = getFormattedDate(tourneyStartTimestamp, DATE_FORMAT.MMM_DD_YYYY_HHmm)
    const endTime = getFormattedDate(tourneyEndTimestamp, DATE_FORMAT.MMM_DD_YYYY_HHmm)
    const registrationTime = getFormattedDate(regStartTimestamp, DATE_FORMAT.MMM_DD_YYYY_HHmm)

    if ([TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.SEATING].includes(tournamentStatus)) {
      timeTitle = 'Started on '
      timeTitleValue = `${startTime}`
    } else if (tournamentStatus === TOURNEY_LIST_STATUS.ANNOUNCED) {
      timeTitle = 'Tournament starts at '
      timeTitleValue = `${startTime}`
    } else if ([TOURNEY_LIST_STATUS.REGISTERING].includes(tournamentStatus)) {
      timeTitle = 'Starting on '
      timeTitleValue = `${startTime}`
    } else if (tournamentStatus === TOURNEY_LIST_STATUS.FINISHED) {
      timeTitle = 'Finished on '
      timeTitleValue = `${endTime}`
    } else if (tournamentStatus === TOURNEY_LIST_STATUS.PAUSED) {
      timeTitle = 'Resuming on '
      timeTitleValue = `${getFormattedDate(resumeTimestamp, DATE_FORMAT.MMM_DD_YYYY_HHmm)}`
    }

    if (tournamentStatus === TOURNEY_LIST_STATUS.ANNOUNCED) {
      timeTitleSecondary = 'Registrations open at '
      timeTitleValueSecondary = `${registrationTime}`
    }

    return { timeTitle, timeTitleValue, timeTitleSecondary, timeTitleValueSecondary }
  }, [regStartTimestamp, tournamentStatus, tourneyEndTimestamp, tourneyStartTimestamp, resumeTimestamp])

  const { timeTitle, timeTitleValue, timeTitleSecondary, timeTitleValueSecondary } = getTimeValues

  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber } = getCurrentLevel(
    tournamentStatus,
    currentBlindLevel,
    stakeDetails,
    false
  )

  const {
    currentLevelLabel: nextLevelLabel,
    currentLevelSmallBlind: nextLevelSmallBlind,
    currentLevelBigBlind: nextLevelBigBlind,
    currentLevelNumber: nextLevelNumber
  } = getCurrentLevel(tournamentStatus, nextBlindLevel, stakeDetails, true)

  const entrantsText: string = useMemo(() => {
    if ([TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)) {
      if (rebuyFinishLevel > 0) {
        return `${reentryRebuyCount || 0} Re-entries`
      }
    }
    return 'Entries'
  }, [rebuyFinishLevel, reentryRebuyCount, tournamentStatus])

  const BuyinBreakup: FC = () => {
    const { transformedBuyInDetails, feePercentage } = getTransformedBuyinBreakup(buyInDetails)

    return (
      <View style={styles.BuyinBreakupContainer}>
        {transformedBuyInDetails.map(({ value, type }: IBuyinBreakupData) => {
          const valueKLC =
            type === EBuyinBreakupTypes.BOUNTY_PERCENTAGE ? `${value}%` : `₹${convertNumberToCommasKLC(Number(value), true, false, true)}`

          const discountedBrekupRawVal = discountedBuyInBreakup?.[type]
          const breakupValue =
            isDiscounted && discountedBrekupRawVal ? `₹${convertNumberToCommasKLC(discountedBrekupRawVal, true, false, true)}` : valueKLC
          const shouldShowNonDiscounted = isDiscounted && discountedBrekupRawVal && discountedBrekupRawVal !== value
          return (
            <View style={styles.RowContainer} key={type}>
              <View style={styles.LabelContainer}>
                <CustomFastText style={styles.Label}>{`${type}:`}</CustomFastText>
              </View>
              <View style={styles.ValueContainer}>
                {shouldShowNonDiscounted ? <CustomText style={styles.ToolTipTextValueStrike}>{valueKLC}</CustomText> : null}
                <CustomFastText style={styles.Value}>{breakupValue}</CustomFastText>
              </View>
            </View>
          )
        })}
        <View style={styles.BuyinNoteContainer}>
          <CustomFastText style={styles.BuyinNoteText}>{`Note: Buy-in includes ${feePercentage}% entry fee`}</CustomFastText>
        </View>
      </View>
    )
  }

  const RegistrationModal = (): JSX.Element => (
    <View style={styles.BuyinBreakupContainer}>
      <CustomFastText style={styles.RegistrationText}>Registration through qualifiers only</CustomFastText>
    </View>
  )

  const onBuyinInfoPress = useCallback((): void => {
    if (isEntryTicket) {
      onPressInfo(RegistrationModal, false, 'Buy-in')
    } else {
      onPressInfo(BuyinBreakup, false, 'Buy-in')
    }
  }, [isEntryTicket, BuyinBreakup])

  const openAicBuyinModal = useCallback((): void => {
    if (isAICMember) return
    store.ToasterStore.showBottomSheetDialog({
      id: 'AicBuyinModal',
      children: <AICBuyinModal originalPrice={totalBuyin} discountedPrice={subscribedMemberBuyin} />,
      handleComponent: null,
      snapPoints: [580]
    })
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_INFO_CLICKED, store.AuthStore, {
      tournament_name: tournamentName
    })
  }, [isAICMember, subscribedMemberBuyin, totalBuyin, tournamentName])

  const buyInContent: ContentObject[] = [
    {
      label: translate('tourney.buyIn'),
      image: isEntryTicket ? images.image_ticket_icon : getImage('money_icon_v2'),
      value: isEntryTicket ? `(${translate('tourney.ticket')})` : `₹${convertNumberToCommasKLC(Number(totalBuyin), true, false, true)}`,
      showInfoIcon: !isEntryTicket,
      onInfoIconPress: onBuyinInfoPress
    },
    {
      label: translate('tourney.prize'),
      image: getImage('prize_icon_v2'),
      value: getFormattedPrize(totalPrizePool, prizeType, true),
      imageStyle: styles.PrizeImage,
      valueStyle: styles.PrizeValue
    },
    {
      label: entrantsText,
      image: getImage('entries_icon_v2'),
      value: `${(uniquePlayerCount || 0) + (reentryRebuyCount || 0)}`
    }
  ]
  const showReducedPrizeFont = buyInContent[1]?.value?.length >= 12 && prizeType === TOURNAMENT_PRIZE_TYPE.POINTS

  const timeContainerTag = getTimeContainerTagValues(tournamentStatus)

  const entriesData = [
    { label: EntriesLabel.TOTAL, value: uniquePlayerCount + reentryRebuyCount },
    { label: EntriesLabel.UNIQUE, value: uniquePlayerCount },
    { label: EntriesLabel.RE_ENTRIES, value: reentryRebuyCount }
  ]

  const EntriesModal = () => entriesData.map((entriesValue) =>
    <CustomView style={styles.EntriesModalRowContainer} key={entriesValue.label}>
      <CustomView style={styles.LabelContainer}>
        <CustomFastText style={styles.EntriesLabel}>{entriesValue.label}</CustomFastText>
      </CustomView>
      <CustomView style={styles.EntriesModalRowValue}>
        <CustomFastText style={styles.EntriesValue}>{entriesValue.value}
        </CustomFastText>
      </CustomView>
    </CustomView>
  )

  const showEntriesModal = () => {
    if (![entriesData[0]?.label, entriesData[1]?.label].includes(EntriesLabel.QUALIFIED)) {
      entriesData.unshift({ label: EntriesLabel.QUALIFIED, value: entriesCount })
    }
    if (tournamentStatus === TOURNEY_LIST_STATUS.STARTED && entriesData[0]?.label !== EntriesLabel.PLAYERS_LEFT) {
      entriesData.unshift({ label: EntriesLabel.PLAYERS_LEFT, value: remainingPlayerCount })
    }
    onPressInfo(EntriesModal, false, 'Entries', ENTRIES_MODAL_ID)
  }

  return (
    <>
      <CustomShadowedView style={styles.Container}>
        <View style={[styles.TopGradient, { backgroundColor: timeContainerTag.backgroundColor }]} />
        <CustomImageBackground source={timeContainerTag.imageSource} style={styles.TimeContainerTagImage} resizeMode={'contain'}>
          <View style={[styles.HeadingTimeTitleContainer, { backgroundColor: timeContainerTag.color }]}>
            <CustomFastText style={styles.HeadingTimeTitle}>{getTimeHeading(tournamentStatus)}</CustomFastText>
          </View>
          <StartsInComponentNGE
            lateRegEndTime={lateRegistrationEndingTimeStamp}
            tourneyStartTime={tourneyStartTimestamp || 0}
            tourneyEndTime={tourneyEndTimestamp || 0}
            regStartTime={regStartTimestamp}
            status={tournamentStatus}
            isTourneyOnBreak={isTourneyOnBreak}
            color={timeContainerTag.color}
            resumeTimestamp={resumeTimestamp}
          />
        </CustomImageBackground>
        <LateRegClosedTag
          tournamentStatus={tournamentStatus}
          isLateRegistrationActive={isLateRegistrationActive}
          lateRegistrationEndingTimeStamp={lateRegistrationEndingTimeStamp}
          isMultiDayFinalTourney={isMultiDayFinalTourney}
        />
        <View style={styles.TimeTextContainer}>
          {timeTitleSecondary && timeTitleValueSecondary
            ? (
              <View style={[styles.TimeTitleContainer, styles.TimeTitleSeparator]}>
                <CustomFastText style={styles.TimeTitle}>
                  {timeTitleSecondary}
                  <CustomFastText style={[styles.TimeTitle, styles.TimeSubTitle]}>{timeTitleValueSecondary}</CustomFastText>
                </CustomFastText>
              </View>
            )
            : null}
          {timeTitle && timeTitleValue
            ? (
              <View style={styles.TimeTitleContainer}>
                <CustomFastText style={styles.TimeTitle}>
                  {timeTitle}
                  <CustomFastText style={[styles.TimeTitle, styles.TimeSubTitle]}>{timeTitleValue}</CustomFastText>
                </CustomFastText>
              </View>
            )
            : null}
        </View>
        {!isTourneyFinished
          ? (
            <View style={styles.LevelContainer}>
              <View style={styles.TimeSecondItem}>
                <View style={styles.TimeSecondItemLeft}>
                  <CustomFastText style={styles.TextParagraph}>{`${currentLevelSmallBlind}/${currentLevelBigBlind}`}</CustomFastText>
                  <CustomFastText style={styles.TextMinion}>
                    {`${currentLevelLabel}`}
                    {currentLevelNumber > 0 ? <CustomFastText style={styles.ActiveLevel}>{` ${currentLevelNumber}`}</CustomFastText> : null}
                  </CustomFastText>
                </View>
              </View>
              <View style={styles.TimeSecondItem}>
                <BlindsUpComponentNGE
                  nextLevelIn={nextLevelInSec}
                  levelPeriod={blindLevelIncrementTime || 1}
                  tournamentStatus={tournamentStatus}
                  isTourneyOnBreak={isTourneyOnBreak}
                />
                <CustomFastText style={styles.TextMinion}>Blinds Up</CustomFastText>
              </View>
              <View style={styles.TimeSecondItem}>
                {[TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(tournamentStatus)
                  ? (
                    <View style={styles.TimeSecondItemRight}>
                      <CustomFastText style={styles.TextParagraph}>{`${nextLevelSmallBlind}/${nextLevelBigBlind}`}</CustomFastText>
                      <CustomFastText style={styles.TextMinion}>
                        {`${nextLevelLabel}`}
                        {nextLevelNumber > 0 ? <CustomFastText style={styles.ActiveLevel}>{` ${nextLevelNumber}`}</CustomFastText> : null}
                      </CustomFastText>
                    </View>
                  )
                  : (
                    <View style={styles.TimeSecondItemRight}>
                      <LateRegComponentNGE
                        lateRegAvailable={isLateRegistrationActive}
                        lateRegEndTime={lateRegistrationEndingTimeStamp}
                        status={tournamentStatus}
                        isTourneyOnBreak={isTourneyOnBreak}
                        tourneyStartTime={tourneyStartTimestamp || 0}
                      />
                      <CustomFastText style={styles.TextMinion}>Late Reg</CustomFastText>
                    </View>
                  )}
              </View>
            </View>
          )
          : null}
        <View style={isDiscounted ? styles.AICBuyinPrizeInfoContainer : styles.BuyinPrizeInfoContainer}>
          <CustomView style={styles.RowContainer}>
            <CustomTouchableOpacity onPress={onBuyinInfoPress} disabled={isEntryTicket && !isMultiDayFinalTourney} style={styles.TimeSecondItem}>
              <View style={styles.TimeSecondItemLeft}>
                <View style={isDiscounted ? styles.AICBuyinPrizeInfoInnerContainer : styles.BuyinPrizeInfoInnerContainer}>
                  <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[0].imageStyle]} source={buyInContent[0].image} />
                  {isDiscounted && !isDiscountAvailed
                    ? (
                      <View style={styles.AIColumn}>
                        <CustomFastText
                          style={[styles.StrikeThrough, buyInContent[0].valueStyle]}
                        >{`${convertNumberToCommasKLC(buyInContent[0].value, true, false, true)}`}</CustomFastText>
                        <CustomFastText
                          style={[styles.TextParagraph, buyInContent[0].valueStyle]}
                        >{`₹${convertNumberToCommasKLC(subscribedMemberBuyin, true, false, true)}`}</CustomFastText>
                      </View>
                    )
                    : (
                      <CustomFastText
                        style={[styles.TextParagraph, buyInContent[0].valueStyle]}
                      >{`${convertNumberToCommasKLC(buyInContent[0].value, true, false, true)}`}</CustomFastText>
                    )}
                </View>
                <View style={styles.BuyinLabelContainer}>
                  <CustomFastText style={styles.TextMinion}>{`${buyInContent[0].label}`}</CustomFastText>
                  <Icon name="info-circle" style={styles.InfoIcon} color={colors.palette.greyA6A} />
                </View>
              </View>
            </CustomTouchableOpacity>
            <View style={styles.TimeSecondItem}>
              <View style={styles.BuyinPrizeInfoInnerContainer}>
                <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[1].imageStyle]} source={buyInContent[1].image} />
                <CustomFastText style={[styles.TextParagraph, buyInContent[1].valueStyle, showReducedPrizeFont && styles.PrizePointValue]}>{`${buyInContent[1].value}`}</CustomFastText>
              </View>
              <CustomFastText style={styles.TextMinion}>{`${buyInContent[1].label}`}</CustomFastText>
            </View>
            <View style={styles.TimeSecondItem}>
              <CustomPressable onPress={showEntriesModal} disabled={!isMultiDayFinalTourney} style={styles.TimeSecondItemRight}>
                <View style={styles.BuyinPrizeInfoInnerContainer}>
                  <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[2].imageStyle]} source={buyInContent[2].image} />
                  <CustomFastText style={[styles.TextParagraph, buyInContent[2].valueStyle]}>{isMultiDayFinalTourney ? tournamentStatus === TOURNEY_LIST_STATUS.STARTED ? `${remainingPlayerCount}/${entriesCount}` : entriesCount : `${buyInContent[2].value}`}</CustomFastText>
                </View>
                <View style={styles.BuyinLabelContainer}>
                  <CustomFastText style={styles.TextMinion}>{isMultiDayFinalTourney ? `${uniquePlayerCount + reentryRebuyCount} Total` : `${buyInContent[2].label}`}</CustomFastText>
                  {isMultiDayFinalTourney && <Icon name="info-circle" style={styles.InfoIcon} color={colors.palette.greyA6A} />}
                </View>
              </CustomPressable>
            </View>
          </CustomView>

          {(isDiscounted || isNonAICDiscounted) && !isDiscountAvailed
            ? (
              <CustomView style={styles.DiscountChipContainer}>
                <AicDiscountChip
                  buyIn={totalBuyin}
                  membershipPrice={subscribedMemberBuyin}
                  onPress={!isAICMember ? openAicBuyinModal : undefined}
                  title={isAICMember ? discountChipAIC : discountChipNonAIC}
                  isAicMember={isAICMember}
                  reverseBg={true}
                />
              </CustomView>
            )
            : null}
        </View>
      </CustomShadowedView>
    </>
  )
})
