import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyData,
  ITourneyDetails
} from '@baazi-games/connector-services'
import { EBuyinBreakupTypes, IBuyinBreakupData } from '@baazi-games/connector-services/connector-sfs/constants.ts'
import { CustomFastText, CustomImageBackground, CustomShadowedView, onPressInfo } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { getCurrentLevel, getTimeContainerTagValues, getTimeHeading, getTransformedBuyinBreakup } from '../../utils/helper'
import { BlindsUpComponentNGE } from '../blinds-up/blinds-up'
import { LateRegComponentNGE } from '../late-reg/late-reg'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { StartsInComponentNGE } from '../starts-in/starts-in'
import { makeStyles } from './details-top-container.styles'

interface IDetailsTopContainerProps {
  tourneyDetails: TTourneyDetailsV2Type
}

export const DetailsTopContainer: FC<IDetailsTopContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
    uniquePlayerCount = 0
  } = dynamicLobbyData

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { isEntryTicket = false, buyIn = 0, tourneyStartTime = 0, tourneyEndTime, regStartTime, buyInDetails = [] } = tournamentDetails

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)

  const getTimeValues = useMemo(() => {
    let timeTitle = ''
    let timeTitleValue = ''
    let timeTitleSecondary = ''
    let timeTitleValueSecondary = ''

    const startTime = getFormattedDate(tourneyStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)
    const endTime = getFormattedDate(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)
    const registrationTime = getFormattedDate(regStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)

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
  }, [regStartTime, tournamentStatus, tourneyEndTime, tourneyStartTime])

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
          return (
            <View style={styles.RowContainer} key={type}>
              <View style={styles.LabelContainer}>
                <CustomFastText style={styles.Label}>{`${type}:`}</CustomFastText>
              </View>
              <View style={styles.ValueContainer}>
                <CustomFastText style={styles.Value}>{valueKLC}</CustomFastText>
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

  const buyInContent: ContentObject[] = [
    {
      label: translate('tourney.buyIn'),
      image: isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry,
      value: isEntryTicket ? `(${translate('tourney.ticket')})` : `${convertNumberToCommasKLC(Number(buyIn), true, false, true)}`,
      showInfoIcon: !isEntryTicket,
      onInfoIconPress: onBuyinInfoPress
    },
    {
      label: translate('tourney.prize'),
      image: getImage('tournament_icon_default'),
      value: `${convertNumberToCommasKLC(totalPrizePool || '-', true, true, true)}`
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
          tourneyStartTime={tourneyStartTime || 0}
          tourneyEndTime={tourneyEndTime || 0}
          regStartTime={regStartTime}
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
              <CustomFastText style={styles.TextParagraph}>{`${currentLevelSmallBlind}/${currentLevelBigBlind}`}</CustomFastText>
              <CustomFastText style={styles.TextMinion}>
                {`${currentLevelLabel}`}
                {currentLevelNumber > 0 ? <CustomFastText style={styles.ActiveLevel}>{` ${currentLevelNumber}`}</CustomFastText> : null}
              </CustomFastText>
            </View>
            <View style={styles.TimeSecondItem}>
              <BlindsUpComponentNGE
                nextLevelIn={nextLevelInSec}
                levelPeriod={blindLevelIncrementTime || 1}
                status={tournamentStatus}
                isTourneyOnBreak={isTourneyOnBreak}
              />
              <CustomFastText style={styles.TextMinion}>Blinds Up</CustomFastText>
            </View>
            <View style={styles.TimeSecondItem}>
              <LateRegComponentNGE
                lateRegAvailable={isLateRegistrationActive}
                lateRegEndTime={lateRegistrationEndingTimeStamp}
                status={tournamentStatus}
                isTourneyOnBreak={isTourneyOnBreak}
                tourneyStartTime={tourneyStartTime || 0}
              />
              <CustomFastText style={styles.TextMinion}>Late Reg</CustomFastText>
            </View>
          </View>
        )
        : null}
      <ListHeader contents={buyInContent} isCardView={false} containerStyle={styles.BuyinContainerStyle} />
    </CustomShadowedView>
  )
})
