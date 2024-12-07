import { getImage, Lotties } from '@assets'
import {
  CustomFastText,
  CustomImage,
  CustomLottieView,
  CustomShadowedView,
  CustomTouchableOpacity,
  Icon,
  LinearGradientProgress
} from '@components'
import { IBlindStructure, TOURNEY_LIST_STATUS } from '@constants'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, getFormattedDate, images } from '@utils'
import React, { JSX, useCallback, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import {
  getBreakDetails,
  getCurrentLevel,
  getRemainingTime,
  getTimeHeading,
  singularCheck,
  UNLIMITED_REBUY_TEXT
} from '../../utils/helper'
import { DealMaking } from '../deal-making/deal-making'
import { MainContainer } from '../main-container/main-container'
import { makeStyles } from './details.styles'
import { BlindsUpComponentNGE, BlindsUpComponentOGE } from './blinds-up'
import { LateRegComponentNGE, LateRegComponentOGE } from './late-reg'
import { StartsInComponentNGE, StartsInComponentOGE } from './starts-in'

export interface DetailsScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

const BlindStructureView = ({ onPress }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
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
}

const SatelliteToComponent = ({ tourney, onPress }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomTouchableOpacity onPress={() => onPress(tourney)}>
      <CustomShadowedView style={styles.SatelliteToContainer}>
        <View style={styles.SatelliteToNameContainer}>
          <CustomImage source={getImage('tournament_icon_satellite')} style={styles.SatelliteToImage} />
          <CustomFastText numberOfLines={1} style={styles.LinkText}>
            Satellite to <CustomFastText style={[styles.LinkText, styles.ParentTournamentName]}>{tourney?.tourneyName}</CustomFastText>
          </CustomFastText>
        </View>
        <Icon name={'ios-arrow-forward'} size={20} style={styles.Icon} color={colors.palette.orange43} />
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )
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
    lateRegAvailable,
    entrants,
    startingStake,
    averageStake,
    breakIn,
    rebuyEndLevel,
    addonAvailable,
    tourneyStartTime,
    regStartTime,
    parentTourneyDetails = [],
    status,
    tourneyEndTime,
    isSng,
    tourneyMaxEntries,
    tournamentMinPlayers,
    isTourneyOnBreak = false,
    stakeDetails,
    isReentryAllowed = false,
    bigBlind
  } = tourneyDetails || {}

  const startingStackBB = startingStake ? Math.round(Number(startingStake) / Number(bigBlind)) || 0 : -1
  const averageStackBB = bigBlind && averageStake > 0 ? Math.round(Number(averageStake) / Number(bigBlind)) || 0 : -1
  const startingStackFormatted = startingStake ? convertNumberToCommasKLC(startingStake, true, false, true) : '-'
  const averageStackFormatted = averageStake ? convertNumberToCommasKLC(averageStake || 0, true, false, true) || '-' : '-'

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(status)

  const { breakHeading, breakValue } = getBreakDetails(breakIn, status)
  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber } = getCurrentLevel(
    status,
    currentLevel,
    tourneyDetails?.stakeDetails || []
  )

  const reBuyInCount = (rebuyInCount === 9999 || (tourney.isNGE && isReentryAllowed)) ? UNLIMITED_REBUY_TEXT : rebuyInCount

  const parentTourney = parentTourneyDetails && parentTourneyDetails[0]

  const onParentTourneyPress = useRef((parentTourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        status: status,
        isNGE: tourney.isNGE,
        tourneyId: parentTourney.tourneyId,
        serverId: parentTourney.serverId,
        gameType: parentTourney.gameType,
        serverUrl: parentTourney.serverUrl,
        lobbyName: parentTourney.lobbyName,
        tourneyName: parentTourney.tourneyName,
        tourneyShortName: parentTourney.tourneyShortName
      }
    })
    navigation.dispatch(pushAction)
  }).current

  let timeTitle = ''
  let timeTitleValue = ''
  let timeTitleSecondary = ''
  let timeTitleValueSecondary = ''

  const startTime = tourney.isNGE ? getFormattedDate(tourneyStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm) : tourneyStartTime
  const endTime = tourney.isNGE ? getFormattedDate(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm) : tourneyEndTime
  const registrationTime = tourney.isNGE ? getFormattedDate(regStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm) : regStartTime

  if ([TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.SEATING].includes(status)) {
    timeTitle = 'Started on '
    timeTitleValue = `${startTime}`
  } else if (status === TOURNEY_LIST_STATUS.ANNOUNCED) {
    timeTitle = 'Tournament starts at '
    timeTitleValue = `${startTime}`
  } else if ([TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
    timeTitle = 'Starting on '
    timeTitleValue = `${startTime}`
  } else if (status === TOURNEY_LIST_STATUS.FINISHED) {
    timeTitle = 'Finished on '
    timeTitleValue = `${endTime}`
  }

  if (status === TOURNEY_LIST_STATUS.ANNOUNCED) {
    timeTitleSecondary = 'Registrations open at '
    timeTitleValueSecondary = `${registrationTime}`
  }

  const getSpotText = (): string => {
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
      const { remainsHours, remainsMinutes } = getRemainingTime(
        status,
        lateRegEndTime * 60,
        tourneyStartTime,
        tourneyEndTime,
        regStartTime,
        false
      )
      const hrs = remainsHours > 0 ? `${remainsHours}h ` : ''
      const minutes = remainsMinutes > 0 ? `${remainsMinutes}m ` : hrs ? '0m' : ''
      return `Running ${minutes ? 'since' : ''} ${hrs}${minutes}`
    }
    return ''
  }

  const onBlindStructurePress = useCallback(() => {
    navigation.navigate('HomeTourneyBlindsModal', {
      stakeDetails: (stakeDetails || []) as IBlindStructure[],
      currentLevel: currentLevel as string,
      rebuyEndLevel: rebuyEndLevel as number
    })
  }, [rebuyEndLevel, stakeDetails, currentLevel])

  const TimeContainer = (): JSX.Element | null => {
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

    const BlindsUpComponent = tourney.isNGE ? BlindsUpComponentNGE : BlindsUpComponentOGE
    const LateRegComponent = tourney.isNGE ? LateRegComponentNGE : LateRegComponentOGE
    const StartsInComponent = tourney.isNGE ? StartsInComponentNGE : StartsInComponentOGE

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
              <StartsInComponent
                lateRegEndTime={lateRegEndTime}
                tourneyStartTime={tourneyStartTime}
                tourneyEndTime={tourneyEndTime}
                regStartTime={regStartTime}
                status={status}
              />
              <View style={styles.TimeBottomContainer}>
                {timeTitleSecondary && timeTitleValueSecondary
                  ? (
                    <View style={styles.TimeBottomRowContainer}>
                      <View style={styles.TimeCircleRed} />
                      <CustomFastText style={styles.TimeTitle}>
                        {timeTitleSecondary}
                        <CustomFastText style={[styles.TimeTitle, styles.TimeSubTitle]}>{timeTitleValueSecondary}</CustomFastText>
                      </CustomFastText>
                    </View>
                  )
                  : null
                }
                {timeTitle && timeTitleValue
                  ? (
                    <View style={styles.TimeBottomRowContainer}>
                      <View style={styles.TimeCircleRed} />
                      <CustomFastText style={styles.TimeTitle}>
                        {timeTitle}
                        <CustomFastText style={[styles.TimeTitle, styles.TimeSubTitle]}>{timeTitleValue}</CustomFastText>
                      </CustomFastText>
                    </View>
                  )
                  : null
                }
              </View>
            </View>
          )}
        {!isTourneyFinished
          ? (
            <View style={styles.RowContainer}>
              <View style={styles.TimeSecondItem}>
                <CustomFastText style={styles.TextMinion}>
                  {`${currentLevelLabel}`}
                  {currentLevelNumber > 0 ? <CustomFastText style={styles.ActiveLevel}>{` ${currentLevelNumber}`}</CustomFastText> : null}
                </CustomFastText>
                <CustomFastText style={styles.TextParagraph}>{`${currentLevelSmallBlind}/${currentLevelBigBlind}`}</CustomFastText>
              </View>
              <View style={styles.TimeSecondItem}>
                <CustomFastText style={styles.TextMinion}>Blinds Up</CustomFastText>
                <BlindsUpComponent
                  nextLevelIn={nextLevelIn}
                  levelPeriod={tourneyDetails?.stakeDetails?.[0]?.levelPeriod || 0}
                  status={status}
                  isTourneyOnBreak={isTourneyOnBreak}
                />
              </View>
              <View style={styles.TimeSecondItem}>
                <CustomFastText style={styles.TextMinion}>Late Reg</CustomFastText>
                <LateRegComponent lateRegAvailable={lateRegAvailable} lateRegEndTime={lateRegEndTime} status={status} isTourneyOnBreak={isTourneyOnBreak} tourneyStartTime={tourneyStartTime} />
              </View>
            </View>
          )
          : null}
      </CustomShadowedView>
    )
  }

  const SecondaryContainer = (): JSX.Element => {
    const rebuyText = reBuyInCount && rebuyEndLevel ? `${reBuyInCount} till level ${rebuyEndLevel}` : 'No'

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
                    <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB, styles.TextParagraphBB]}>
                      {'BB'}
                    </CustomFastText>
                    {')'}
                  </CustomFastText>
                )
                : (
                  ''
                )}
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
                    <CustomFastText style={[styles.TextParagraph, styles.TextParagraphChipStackBB, styles.TextParagraphBB]}>
                      {'BB'}
                    </CustomFastText>
                    {')'}
                  </CustomFastText>
                )
                : (
                  ''
                )}
            </CustomFastText>
          </View>
        </View>
        {!isTourneyFinished
          ? (
            <View style={styles.BreakInContainer}>
              <CustomFastText style={[styles.TextMinion, styles.BreakLabelText]}>{breakHeading}</CustomFastText>
              <View style={styles.RowContainerCentered}>
                <CustomLottieView
                  style={styles.AlarmClockImage}
                  source={Lotties.AlarmClock}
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
                    <CustomFastText style={styles.TextParagraph}>{breakValue}</CustomFastText>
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
          <MainContainer tourneyDetails={tourneyDetails} tourney={tourney} />
          <TimeContainer />
          {parentTourney ? <SatelliteToComponent tourney={parentTourney} onPress={onParentTourneyPress} /> : null}
          <SecondaryContainer />
          <BlindStructureView onPress={onBlindStructurePress} />
        </View>
      </ScrollView>
    </View>
  )
}
