import { getImage, Lotties } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyBlindLevel,
  IDynamicLobbyData,
  IParentSattyTourneyData,
  ITourneyDetails
} from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomLottieView, CustomShadowedView, CustomTouchableOpacity, Icon } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate, images } from '@utils'
import React, { JSX, useCallback, useMemo, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { convertParentSattyToTourneyType, getBreakDetails, getCurrentLevel, getTimeHeading, UNLIMITED_REBUY_TEXT } from '../../utils/helper'
import { DealMaking } from '../deal-making/deal-making'
import { MainContainer } from '../main-container/main-container'
import { BlindsUpComponentNGE } from './blinds-up'
import { makeStyles } from './details.styles'
import { LateRegComponentNGE } from './late-reg'
import { StartsInComponentNGE } from './starts-in'

export interface DetailsScreenProps {
  tourney: TourneyType
  openTable: (roomId?: string) => void
  tourneyDetails: TTourneyDetailsV2Type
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

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const {
    parentTourneyDetails,
    tourneyStartTime = 0,
    tourneyEndTime,
    regStartTime,
    startingStack = 0,
    rebuyEndLevel = 0
  } = tournamentDetails

  const stakeDetails: IBlindStructureData[] = useMemo(() => (tourneyDetails?.stakeDetails || []) as IBlindStructureData[], [tourneyDetails?.stakeDetails])

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData) : DEFAULT_DYNAMIC_DATA
  const {
    averageStack = 0,
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    isTourneyOnBreak = false,
    nextBreakInSeconds = 0,
    isLateRegistrationActive,
    lateRegistrationEndingTimeStamp = 0,
    nextLevelInSec = 0
  } = dynamicLobbyData

  const currentBigBlind: number = useMemo((): number => {
    if (currentBlindLevel?.bigBlind) {
      return currentBlindLevel?.bigBlind
    }
    return stakeDetails[0]?.bigBlind || 0
  }, [currentBlindLevel?.bigBlind, stakeDetails])

  const startingStackBB = useMemo(() => (startingStack > 0 && currentBigBlind) ? Math.round(startingStack / currentBigBlind) || 0 : -1, [currentBigBlind, startingStack])
  const averageStackBB = useMemo(() => (averageStack > 0 && currentBigBlind) ? Math.round(averageStack / currentBigBlind) || 0 : -1, [averageStack, currentBigBlind])
  const startingStackFormatted = useMemo(() => startingStack ? convertNumberToCommasKLC(startingStack, true, false, true) : '-', [startingStack])
  const averageStackFormatted = useMemo(() => averageStack ? convertNumberToCommasKLC(averageStack, true, false, true) || '-' : '-', [averageStack])

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)

  const { breakHeading, breakValue } = getBreakDetails(nextBreakInSeconds, tournamentStatus)
  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber } = getCurrentLevel(
    tournamentStatus,
    currentBlindLevel,
    stakeDetails
  )

  const onParentTourneyPress = useRef((pressedParentTourney: IParentSattyTourneyData) => {
    const convertedTourney: TourneyType = convertParentSattyToTourneyType(pressedParentTourney)
    const pushAction = StackActions.push('HomeTourneyDetailsV2', { tourney: convertedTourney })
    navigation.dispatch(pushAction)
  }).current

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

  const onBlindStructurePress = useCallback(() => {
    navigation.navigate('HomeTourneyBlindsModalV2', {
      stakeDetails: (stakeDetails || []) as IBlindStructureData[],
      currentLevel: currentBlindLevel as IDynamicLobbyBlindLevel,
      rebuyEndLevel
    })
  }, [rebuyEndLevel, stakeDetails, currentBlindLevel])

  const TimeContainer = useMemo((): JSX.Element | null => {
    const { timeTitle, timeTitleValue, timeTitleSecondary, timeTitleValueSecondary } = getTimeValues
    return (
      <CustomShadowedView style={styles.TimeContainer}>
        <View style={styles.TimeContentContainer}>
          <CustomFastText style={styles.TimeTitle}>{getTimeHeading(tournamentStatus)}</CustomFastText>
          <StartsInComponentNGE
            lateRegEndTime={lateRegistrationEndingTimeStamp}
            tourneyStartTime={tourneyStartTime || 0}
            tourneyEndTime={tourneyEndTime || 0}
            regStartTime={regStartTime}
            status={tournamentStatus}
            isTourneyOnBreak={isTourneyOnBreak}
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
              : null}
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
              : null}
          </View>
        </View>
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
                <BlindsUpComponentNGE
                  nextLevelIn={nextLevelInSec}
                  levelPeriod={stakeDetails?.[0]?.levelPeriod || 0}
                  status={tournamentStatus}
                  isTourneyOnBreak={isTourneyOnBreak}
                />
              </View>
              <View style={styles.TimeSecondItem}>
                <CustomFastText style={styles.TextMinion}>Late Reg</CustomFastText>
                <LateRegComponentNGE
                  lateRegAvailable={isLateRegistrationActive}
                  lateRegEndTime={lateRegistrationEndingTimeStamp}
                  status={tournamentStatus}
                  isTourneyOnBreak={isTourneyOnBreak}
                  tourneyStartTime={tourneyStartTime || 0}
                />
              </View>
            </View>
          )
          : null}
      </CustomShadowedView>
    )
  }, [currentLevelBigBlind, currentLevelLabel, currentLevelNumber, currentLevelSmallBlind, getTimeValues, isLateRegistrationActive, isTourneyFinished, isTourneyOnBreak, lateRegistrationEndingTimeStamp, nextLevelInSec, regStartTime, stakeDetails])

  const SecondaryContainer = useMemo((): JSX.Element => (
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
          <CustomFastText style={styles.TextParagraph}>{rebuyEndLevel ? UNLIMITED_REBUY_TEXT : 'No'}</CustomFastText>
        </View>
        <View style={styles.InsertView} />
        <View style={styles.ContainerItemsFlexStart}>
          <CustomFastText style={styles.TextParagraph}>{'No'}</CustomFastText>
        </View>
      </View>
    </CustomShadowedView>
  ), [averageStackBB, averageStackFormatted, breakHeading, breakValue, isTourneyFinished, isTourneyOnBreak, rebuyEndLevel, startingStackBB, startingStackFormatted])

  return (
    <View style={styles.Container}>
      <DealMaking tourneyDetails={tourneyDetails} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.ContentContainer}>
          <MainContainer tourneyDetails={tourneyDetails} tourney={tourney} />
          {TimeContainer}
          {parentTourneyDetails ? <SatelliteToComponent tourney={parentTourneyDetails} onPress={onParentTourneyPress} /> : null}
          {SecondaryContainer}
          <BlindStructureView onPress={onBlindStructurePress} />
        </View>
      </ScrollView>
    </View>
  )
}
