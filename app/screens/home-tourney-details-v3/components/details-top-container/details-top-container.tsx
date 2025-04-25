import { getImage } from '@assets'
import { DEFAULT_BLIND_LEVEL, DEFAULT_DYNAMIC_DATA, IBlindStructureData, IDynamicLobbyData } from '@baazi-games/connector-services'
import { EBuyinBreakupTypes, IBuyinBreakupData, ITourneySubscriptionData } from '@baazi-games/connector-services/connector-sfs/constants.ts'
import { AICBuyinModal, AicDiscountChip, CustomFastText, CustomImage, CustomImageBackground, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon, onPressInfo } from '@components'
import { COIN_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { getCurrentLevel, getTimeContainerTagValues, getTimeHeading, getTransformedBuyinBreakup } from '../../utils/helper'
import { BlindsUpComponentNGE } from '../blinds-up/blinds-up'
import { LateRegComponentNGE } from '../late-reg/late-reg'
import { ContentObject } from '../list-header/list-header'
import { StartsInComponentNGE } from '../starts-in/starts-in'
import { makeStyles } from './details-top-container.styles'
import { useStores } from '@models'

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

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const {
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    isTourneyOnBreak = false,
    isLateRegistrationActive,
    lateRegistrationEndingTimeStamp = 0,
    nextLevelInSec = 0,
    blindLevelIncrementTime = 1,
    totalPrizePool = 0,
    rebuyFinishLevel = 0,
    reentryRebuyCount = 0,
    uniquePlayerCount = 0,
    registerCoinTypes = [],
    tourneyStartTimestamp = 0,
    tourneyEndTimestamp = 0,
    regStartTimestamp = 0,
    buyInDetails = [],
    totalBuyin = 0,
    tournamentName
  } = dynamicLobbyData

  const discountData: ITourneySubscriptionData = tourneyDetails?.discountData ? tourneyDetails.discountData as ITourneySubscriptionData : ({} as unknown as ITourneySubscriptionData)
  const { subscribedMemberBuyin, isSubscriptionEnabled, discountedBuyInBreakup } = discountData
  const isEntryTicket: boolean = registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)
  const { discountExcludeMsg, discountChipNonAIC } = store?.AppStaticConfigStore?.aicConfig || {}
  const isAICFeatureEnabled = store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTourneyLobby
  const isAICMember = store.AICStore.aicMemberData.aicMember
  const isDiscounted = isAICFeatureEnabled && isAICMember && isSubscriptionEnabled
  const isNonAICDiscounted = isAICFeatureEnabled && isSubscriptionEnabled && !isAICMember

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
    }

    if (tournamentStatus === TOURNEY_LIST_STATUS.ANNOUNCED) {
      timeTitleSecondary = 'Registrations open at '
      timeTitleValueSecondary = `${registrationTime}`
    }

    return { timeTitle, timeTitleValue, timeTitleSecondary, timeTitleValueSecondary }
  }, [regStartTimestamp, tournamentStatus, tourneyEndTimestamp, tourneyStartTimestamp])

  const { timeTitle, timeTitleValue, timeTitleSecondary, timeTitleValueSecondary } = getTimeValues

  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber } = getCurrentLevel(
    tournamentStatus,
    currentBlindLevel,
    stakeDetails
  )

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
          const breakupValue = isDiscounted && discountedBrekupRawVal ? `₹${convertNumberToCommasKLC(discountedBrekupRawVal, true, false, true)}` : valueKLC
          const shouldShowNonDiscounted = isDiscounted && discountedBrekupRawVal && discountedBrekupRawVal !== value
          return (
            <View style={styles.RowContainer} key={type}>
              <View style={styles.LabelContainer}>
                <CustomFastText style={styles.Label}>{`${type}:`}</CustomFastText>
              </View>
              <View style={styles.ValueContainer}>
                <CustomFastText style={styles.Value}>{breakupValue}</CustomFastText>
                {shouldShowNonDiscounted ? <CustomText style={styles.ToolTipTextValueStrike}>{valueKLC}</CustomText> : null}
              </View>
            </View>
          )
        })}
        <View style={styles.BuyinNoteContainer}>
          <CustomFastText style={styles.BuyinNoteText}>
            {`Note: Buy-in includes ${feePercentage}% entry fee`}
          </CustomFastText>
        </View>
      </View>
    )
  }

  const onBuyinInfoPress = (): void => {
    onPressInfo(BuyinBreakup, false, 'Buy-in')
  }
  const openAicBuyinModal = (): void => {
    store.ToasterStore.showBottomSheetDialog({
      id: 'AicBuyinModal',
      children: <AICBuyinModal originalPrice={totalBuyin} discountedPrice={subscribedMemberBuyin} />,
      handleComponent: null,
      snapPoints: [600]
    })
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_LOBBY_AIC_INFO_CLICKED, store.AuthStore, {
      tournament_name: tournamentName
    })
  }

  const buyInContent: ContentObject[] = [
    {
      label: translate('tourney.buyIn'),
      image: isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry,
      value: isEntryTicket ? `(${translate('tourney.ticket')})` : `${convertNumberToCommasKLC(Number(totalBuyin), true, false, true)}`,
      showInfoIcon: !isEntryTicket,
      onInfoIconPress: onBuyinInfoPress
    },
    {
      label: translate('tourney.prize'),
      image: getImage('tournament_icon_default'),
      value: `₹${convertNumberToCommasKLC(totalPrizePool || 0, true, true, true)}`,
      imageStyle: styles.PrizeImage,
      valueStyle: styles.PrizeValue
    },
    {
      label: entrantsText,
      image: images.image_games_tournament_players,
      value: `${(uniquePlayerCount || 0) + (reentryRebuyCount || 0)}`
    }
  ]

  const timeContainerTag = getTimeContainerTagValues(tournamentStatus)

  return (
    <CustomShadowedView style={styles.Container}>
      <View style={[styles.TopGradient, { backgroundColor: timeContainerTag.backgroundColor }]} />
      <CustomImageBackground source={timeContainerTag.imageSource} style={styles.TimeContainerTagImage}>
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
        />
      </CustomImageBackground>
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
            </View>
          </View>
        )
        : null}
      <View style={styles.BuyinPrizeInfoContainer}>
        <CustomView style={styles.RowContainer}>
          <CustomTouchableOpacity onPress={onBuyinInfoPress} disabled={isEntryTicket} style={styles.TimeSecondItem}>
            <View style={styles.TimeSecondItemLeft}>
              <View style={isDiscounted ? styles.AICBuyinPrizeInfoInnerContainer : styles.BuyinPrizeInfoInnerContainer}>
                <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[0].imageStyle]} source={buyInContent[0].image} />
                {isDiscounted
                  ? <>
                    <CustomFastText style={[styles.TextParagraph, buyInContent[0].valueStyle]}>{`₹${convertNumberToCommasKLC(subscribedMemberBuyin, true, false, true)}`}</CustomFastText>
                    <CustomFastText style={[styles.StrikeThrough, buyInContent[0].valueStyle]}>{`₹${convertNumberToCommasKLC(buyInContent[0].value, true, false, true)}`}</CustomFastText>
                  </>
                  : <CustomFastText style={[styles.TextParagraph, buyInContent[0].valueStyle]}>{`₹${convertNumberToCommasKLC(buyInContent[0].value, true, false, true)}`}</CustomFastText>}
              </View>
              <View style={isDiscounted ? styles.AICBuyinConatainer : styles.BuyinLabelContainer}>
                {isDiscounted && <CustomImage source={getImage('aic_member_icon')} style={styles.MemberIcon} resizeMode={'contain'} />}
                <CustomFastText style={isDiscounted ? styles.AicBuyinText : styles.TextMinion}>{`${buyInContent[0].label}`}</CustomFastText>
                <Icon name='info-icon-big' style={styles.InfoIcon} color={isDiscounted ? colors.palette.black : colors.palette.grey9D} />
              </View>
            </View>
          </CustomTouchableOpacity>
          <View style={styles.TimeSecondItem}>
            <View style={styles.BuyinPrizeInfoInnerContainer}>
              <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[1].imageStyle]} source={buyInContent[1].image} />
              <CustomFastText style={[styles.TextParagraph, buyInContent[1].valueStyle]}>{`${buyInContent[1].value}`}</CustomFastText>
            </View>
            <CustomFastText style={styles.TextMinion}>{`${buyInContent[1].label}`}</CustomFastText>
          </View>
          <View style={styles.TimeSecondItem}>
            <View style={styles.TimeSecondItemRight}>
              <View style={styles.BuyinPrizeInfoInnerContainer}>
                <CustomImage style={[styles.BuyinPrizeInfoImage, buyInContent[2].imageStyle]} source={buyInContent[2].image} />
                <CustomFastText style={[styles.TextParagraph, buyInContent[2].valueStyle]}>{`${buyInContent[2].value}`}</CustomFastText>
              </View>
              <View>
                <CustomFastText style={styles.TextMinion}>{`${buyInContent[2].label}`}</CustomFastText>
              </View>
            </View>
          </View>
        </CustomView>
        {isDiscounted ?
          <CustomView style={[styles.AlertContainer, styles.ErrorAlert]}>
            <CustomImage source={getImage('aic_warning_sign')} style={styles.WarningSign} />
            <CustomFastText style={styles.AlertText}>{discountExcludeMsg}</CustomFastText>
          </CustomView>
          : null}

        {isNonAICDiscounted ?
          <CustomView style={styles.DiscountChipContainer}>
            <AicDiscountChip buyIn={totalBuyin} membershipPrice={subscribedMemberBuyin} onPress={openAicBuyinModal} title={discountChipNonAIC} isAicMember={isAICMember} />
          </CustomView>
          : null}
      </View>
    </CustomShadowedView>
  )
})
