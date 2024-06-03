import React, { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'

import {
  CustomFastText,
  CustomImage,
  CustomLottieView,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
  LinearGradientProgress
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, getDateDiffInMilliseconds, getFormattedDate, getMillis, getSplitDateTime, images } from '@utils'
import { colors, useTheme } from '@theme'
import { TOURNEY_LIST_STATUS, TourneyType } from '@constants'

import { makeStyles } from './details.styles'
import BreakLottie from '../../assets/alarm-clock.json'
import { MainContainer } from '../main-container/main-container'
import { DealMaking } from '../deal-making/deal-making'
import { getTimeHeading } from '../../utils/helper'

export interface DetailsScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

const getInFormat = (value: number) => [String(value).length === 1 ? `0${value}` : value]

const singularCheck = (check: boolean) => (check ? 's' : '')

const BlindStructureView = ({ styles, colors, onPress }) => (
  <CustomTouchableOpacity onPress={onPress}>
    <CustomShadowedView style={styles.BlindStructureContainer}>
      <View style={styles.SatelliteToNameContainer}>
        <CustomImage source={images.image_blind_structure} style={styles.BlindStructureImage} />
        <CustomFastText style={styles.BlindStructureText}>Blind Structure</CustomFastText>
      </View>
      <Icon name={'ios-arrow-forward'} size={20} style={styles.Icon} color={colors.inverseBlackWhiteColor} />
    </CustomShadowedView>
  </CustomTouchableOpacity>
)

const SatelliteToComponent = ({ tourney, styles, onPress }) => (
  <CustomTouchableOpacity  onPress={() => onPress(tourney)}>
    <CustomShadowedView style={styles.SatelliteToContainer}>
      <View style={styles.SatelliteToNameContainer}>
        <CustomImage source={images.image_satellite_icon} style={styles.SatelliteToImage} />
        <CustomFastText numberOfLines={1} style={styles.LinkText}>
          Satellite to <CustomFastText style={[styles.LinkText, styles.ParentTournamentName]}>{tourney?.tourneyName}</CustomFastText>
        </CustomFastText>
      </View>
      <Icon name={'ios-arrow-forward'} size={20} style={styles.Icon} color={colors.palette.orange43} />
    </CustomShadowedView>
  </CustomTouchableOpacity>
)

const UNLIMITED_TEXT = 'Allowed'

const getCurrentLevel = (status: number, currentLevel: string, stakeDetails: any) => {
  const currentLevelLabel = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) ? 'Starting Level' : 'Current Level'
  let currentLevelSmallBlind: number | string = ''
  let currentLevelBigBlind: number | string = ''
  if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
    if (stakeDetails?.length && stakeDetails[0]) {
      currentLevelSmallBlind = convertNumberToCommasKLC(Number(stakeDetails[0].smallBlind), true, false, true)
      currentLevelBigBlind = convertNumberToCommasKLC(Number(stakeDetails[0].bigBlind), true, false, true)
    }
  } else if (currentLevel) {
    currentLevelSmallBlind = convertNumberToCommasKLC(Number(currentLevel.split('/')[0]), true, false, true)
    currentLevelBigBlind = convertNumberToCommasKLC(Number(currentLevel.split('/')[1]), true, false, true)
  }

  return { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind }
}

export const Details: React.FunctionComponent<DetailsScreenProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, tourney } = props

  const {
    rebuyInCount,
    lateRegEndTime,
    currentLevel,
    nextLevelIn,
    tourneyStatus,
    lateRegAvailable,
    entrants,
    startingStake,
    averageStake,
    breakIn,
    rebuyEndLevel,
    addonAvailable,
    tourneyStartTime,
    parentTourneyDetails = [],
    status,
    tourneyEndTime,
    isSng,
    tourneyMaxEntries,
    tournamentMinPlayers,
    isTourneyOnBreak = false,
    stakeDetails
  } = tourneyDetails || {}

  const bigBlind = currentLevel ? Number(currentLevel.split('/')[1]) : 0
  let bigBlindForStartingStack = 0
  if (status === TOURNEY_LIST_STATUS.LATE_REG) {
    bigBlindForStartingStack = bigBlind
  } else if (status === TOURNEY_LIST_STATUS.REGISTERING) {
    bigBlindForStartingStack = Number(tourneyDetails?.stakeDetails?.length ? tourneyDetails.stakeDetails[0]?.bigBlind || 0 : 0)
  }
  const startingStackBB = bigBlindForStartingStack && startingStake ? Math.round(Number(startingStake) / Number(bigBlindForStartingStack)) || 0 : -1
  const averageStackBB = bigBlind && averageStake >= 0 ? Math.round(Number(averageStake) / Number(bigBlind)) || 0 : -1
  const startingStackFormatted = startingStake ? convertNumberToCommasKLC(startingStake, true, false, true) : '-'
  const averageStackFormatted = averageStake ? convertNumberToCommasKLC(averageStake || 0, true, false, true) || '-' : '-'

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(status)
  const startTime = tourney.isNGE ? tourneyStartTime : getMillis(tourneyStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)
  let timeDifference = getDateDiffInMilliseconds(Date.now(), startTime)

  if (isTourneyFinished) {
    const endTimeMillis = tourney.isNGE ? tourneyEndTime : getMillis(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)
    timeDifference = getDateDiffInMilliseconds(endTimeMillis, Date.now())
  }
  const [remainsDays, remainsHours, remainsMinutes] = (tourneyStartTime || tourneyEndTime)
    ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    : []

  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind } = getCurrentLevel(status, currentLevel, tourneyDetails?.stakeDetails)

  const reBuyInCount = rebuyInCount === 9999 ? UNLIMITED_TEXT : rebuyInCount
  const blindsUp = nextLevelIn > 0 ? nextLevelIn : '-'
  const lateRegValue = lateRegAvailable ? lateRegEndTime + 'm' : 'Closed'

  const satelliteToVisible = parentTourneyDetails && parentTourneyDetails[0]

  const onParentTourneyPress = useRef((tourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        status: status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName
      }
    })
    navigation.dispatch(pushAction)
  }).current

  let timeTitle = ''
  let timeTitleValue = ''
  if (lateRegAvailable) {
    timeTitleValue = `${lateRegEndTime} min${lateRegEndTime > 0 ? 's' : ''}`
    if ([0, 1].includes(tourneyStatus) || (tourneyStatus === 9 && status === 1)) {
      timeTitle = 'Late registration available for '
    } else {
      timeTitle = 'Late reg ending in '
    }
  } else if (status === 5) {
    timeTitle = 'Finished on '
    const endTime = tourney.isNGE ? getFormattedDate(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm) : tourneyEndTime
    timeTitleValue = `${endTime}`
  } else {
    timeTitle = 'Late registration closed'
  }

  const getSpotText = () => {
    if (+status === 8) {
      const remainingPlayersCount = tourneyMaxEntries - entrants
      return `${remainingPlayersCount} spot${singularCheck(remainingPlayersCount > 1)} left`
    } else if (+status === 1) {
      const remainingPlayersCount = tournamentMinPlayers - entrants
      if (remainingPlayersCount <= 0) {
        return 'Starting soon'
      }
      return `Starts when ${remainingPlayersCount} player${singularCheck(remainingPlayersCount > 1)} join${singularCheck(remainingPlayersCount <= 1)}`
    } else if (+status === 3) {
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const minutes = remainsMinutes > 0 ? `${remainsMinutes}m ` : hrs ? '0m' : ''
      return `Running ${minutes ? 'since' : ''} ${hrs}${minutes}`
    }
    return ''
  }

  const onBlindStructurePress = () => {
    navigation.navigate('HomeTourneyBlindsModal', { stakeDetails })
  }

  const TimeContainer = () => {

    let sngProgress = 1
    if (isSng && entrants && tourneyMaxEntries) {
      sngProgress = (entrants / tourneyMaxEntries) * 100
      if (sngProgress < 1) {
        sngProgress = 1
      }
    }

    if (isSng && isTourneyFinished) {
      return null
    }

    return (
      <CustomShadowedView style={styles.TimeContainer}>
        {isSng
          ? (
            <View style={styles.ProgressContainer}>
              <LinearGradientProgress
                width={Device.screenWidth - 80}
                progress={sngProgress}
                startColor={colors.palette.orangeE62}
                endColor={colors.palette.red103}
              />
              <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
                <CustomFastText style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</CustomFastText>
                <CustomFastText style={styles.EntryTitle}>{`${entrants}/${tourneyMaxEntries}`}</CustomFastText>
              </View>
            </View>
          )
          : (
            <View style={styles.TimeContentContainer}>
              <CustomFastText style={styles.TimeTitle}>{getTimeHeading(status)}</CustomFastText>
              <View testID={'games-lobby-tournaments-details-time-starts-in'} style={styles.RowContainer}>
                <View style={styles.TimeItem}>
                  <CustomFastText style={styles.TimeDaysText}>{getInFormat(remainsDays)}</CustomFastText>
                  <CustomFastText style={styles.TimeName}>DAYS</CustomFastText>
                </View>
                <View style={styles.TimeItem}>
                  <CustomFastText style={styles.TimeHourText}>{getInFormat(remainsHours)}</CustomFastText>
                  <CustomFastText style={styles.TimeName}>HOURS</CustomFastText>
                </View>
                <View style={styles.TimeItem}>
                  <CustomFastText style={styles.TimeMinutesText}>{getInFormat(remainsMinutes)}</CustomFastText>
                  <CustomFastText style={styles.TimeName}>MINUTES</CustomFastText>
                </View>
              </View>
              <View style={styles.TimeBottomContainer}>
                <View style={styles.TimeCircleRed} />
                <CustomFastText style={styles.TimeTitle}>
                  {timeTitle}
                  <CustomFastText style={[styles.TimeTitle, styles.TimeSubTitle]}>{timeTitleValue}</CustomFastText>
                </CustomFastText>
              </View>
            </View>
          )}
        {!isTourneyFinished
          ? <View style={styles.RowContainer}>
            <View style={styles.TimeSecondItem}>
              <CustomFastText style={styles.TextMinion}>{currentLevelLabel}</CustomFastText>
              <CustomFastText style={styles.TextParagraph}>{`${currentLevelSmallBlind}/${currentLevelBigBlind}`}</CustomFastText>
            </View>
            <View style={styles.TimeSecondItem}>
              <CustomFastText style={styles.TextMinion}>Blinds Up</CustomFastText>
              <CustomFastText style={styles.TextParagraph}>{blindsUp} min</CustomFastText>
            </View>
            <View style={styles.TimeSecondItem}>
              <CustomFastText style={styles.TextMinion}>Late Registration</CustomFastText>
              <CustomFastText style={styles.TextParagraph}>{lateRegValue}</CustomFastText>
            </View>
          </View>
          : null
        }
      </CustomShadowedView>
    )
  }
  const SecondaryContainer = () => {

    const rebuyText = (reBuyInCount && rebuyEndLevel)
      ? `${reBuyInCount} till level ${rebuyEndLevel}`
      : 'No'

    return (
      <CustomShadowedView style={styles.SecondCardContainer}>
        <View style={styles.RowContainer}>
          <View style={styles.ContainerItemsFlexEnd}>
            <CustomFastText style={styles.TextMinion}>Starting Stack</CustomFastText>
          </View>
          <View style={styles.CircleContainer}>
            <View style={styles.Circle} />
          </View>
          <View style={styles.ContainerItemsFlexStart}>
            <CustomFastText style={styles.TextMinion}>Average Stack</CustomFastText>
          </View>
        </View>
        <View style={styles.RowContainer}>
          <View style={styles.ContainerItemsFlexEnd}>
            <CustomFastText style={styles.TextParagraph}>
              {startingStackFormatted}
              {startingStackBB >= 0
                ? (
                  <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB]}>
                    {` (${startingStackBB}`}
                    <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB, styles.TextParagraphBB]}>{'BB'}</CustomFastText>
                    {')'}
                  </CustomFastText>
                )
                : ''}
            </CustomFastText>
          </View>
          <View style={styles.InsertView} />
          <View style={styles.ContainerItemsFlexStart}>
            <CustomFastText style={styles.TextParagraph}>
              {averageStackFormatted}
              {averageStackBB >= 0
                ? (
                  <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB]}>
                    {` (${averageStackBB}`}
                    <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB, styles.TextParagraphBB]}>{'BB'}</CustomFastText>
                    {')'}
                  </CustomFastText>
                )
                : ''}
            </CustomFastText>
          </View>
        </View>
        {!isTourneyFinished
          ? (
            <View style={styles.BreakInContainer}>
              <CustomFastText style={[styles.TextMinion, styles.BreakLabelText]}>Break In</CustomFastText>
              <View style={styles.RowContainerCentered}>
                <CustomLottieView
                  style={styles.AlarmClockImage}
                  source={BreakLottie}
                  loop={isTourneyOnBreak}
                  autoPlay={isTourneyOnBreak}
                  speed={0.2}
                />
                {isTourneyOnBreak
                  ? (
                    <View style={styles.BreakTextContainer}>
                      <CustomFastText style={[styles.TextParagraph, styles.BreakText]}>Tournament is on break</CustomFastText>
                    </View>
                  )
                  : (
                    <CustomFastText style={styles.TextParagraph}>{breakIn || ' - '} min</CustomFastText>
                  )}
              </View>
            </View>
          )
          : (
            <View style={styles.BreakInContainer} />
          )}
        <View style={styles.RowContainer}>
          <View style={styles.ContainerItemsFlexEnd}>
            <CustomFastText style={styles.TextMinion}>Re-entries/Re-buys</CustomFastText>
          </View>
          <View style={styles.CircleContainer}>
            <View style={styles.Circle} />
          </View>
          <View style={styles.ContainerItemsFlexStart}>
            <CustomFastText style={styles.TextMinion}>Addons</CustomFastText>
          </View>
        </View>
        <View style={styles.RowContainer}>
          <View style={styles.ContainerItemsFlexEnd}>
            <CustomFastText style={styles.TextParagraph}>{rebuyText}</CustomFastText>
          </View>
          <View style={styles.InsertView} />
          <View style={styles.ContainerItemsFlexStart}>
            <CustomFastText style={styles.TextParagraph}>{addonAvailable ? 'Yes' : 'No'}</CustomFastText>
          </View>
        </View>
      </CustomShadowedView>
    )
  }

  return (
    <View style={styles.Container}>
      <DealMaking tourneyDetails={tourneyDetails} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.ContentContainer}>
          <MainContainer tourneyDetails={tourneyDetails}/>
          <TimeContainer />
          {satelliteToVisible ? <SatelliteToComponent tourney={parentTourneyDetails[0]} styles={styles} onPress={onParentTourneyPress} /> : null}
          <SecondaryContainer />
          <BlindStructureView styles={styles} colors={colors} onPress={onBlindStructurePress}/>
        </View>
      </ScrollView>
    </View>
  )
}
