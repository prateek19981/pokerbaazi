import React, { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'

import {
  CustomImage,
  CustomLottieView,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LinearGradientProgress,
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, getDateDiffInMilliseconds, getMillis, getSplitDateTime, images } from '@utils'
import { colors, useTheme } from '@theme'
import { TOURNEY_LIST_STATUS, TourneyType } from '@constants'

import { makeStyles } from './details.styles'
import BreakLottie from '../../assets/alarm-clock.json'
import { MainContainer } from '../main-container/main-container'
import { DealMaking } from '../deal-making/deal-making'

export interface DetailsScreenProps {
  tourney: TourneyType
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

const getInFormat = (value: number) => [String(value).length === 1 ? `0${value}` : value]

const getTimeHeading = (status: number) => {
  if ([0, 1].includes(status)) {
    return 'Starting in'
  } else if ([2, 3, 4, 7, 8].includes(status)) {
    return 'Running since'
  } else if ([5].includes(status)) {
    return 'Finished since'
  } else if ([6].includes(status)) {
    return 'Cancelled'
  }
  return ''
}

const singularCheck = (check: boolean) => (check ? 's' : '')

const BlindStructureView = ({ styles, colors, onPress }) => {
  return (
    <CustomShadowedView>
      <CustomTouchableOpacity style={styles.BlindStructureContainer} onPress={onPress}>
        <View style={styles.SatelliteToNameContainer}>
          <CustomImage source={images.image_blind_structure} style={styles.BlindStructureImage} />
          <CustomText style={styles.BlindStructureText}>Blind Structure</CustomText>
        </View>
        <Icon name={'ios-arrow-forward'} size={20} style={styles.Icon} color={colors.inverseBlackWhiteColor} />
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

const SatelliteToComponent = ({ tourney, styles, onPress }) => {
  return (
    <CustomShadowedView>
      <CustomTouchableOpacity style={styles.SatelliteToContainer} onPress={() => onPress(tourney)}>
        <View style={styles.SatelliteToNameContainer}>
          <CustomImage source={images.image_satellite_icon} style={styles.SatelliteToImage} />
          <CustomText numberOfLines={1} style={styles.LinkText}>
            Satellite to <CustomText style={styles.ParentTournamentName}>{tourney?.tourneyName}</CustomText>
          </CustomText>
        </View>
        <Icon name={'ios-arrow-forward'} size={20} style={styles.Icon} color={colors.palette.orange43} />
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

const UNLIMITED_TEXT = `Allowed`

export const Details: React.FunctionComponent<DetailsScreenProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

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
  } = tourneyDetails || {}

  const isTourneyFinished = [TOURNEY_LIST_STATUS.FINISHED].includes(status)
  let timeDifference = getDateDiffInMilliseconds(Date.now(), getMillis(tourneyStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm))
  if (isTourneyFinished) {
    timeDifference = getDateDiffInMilliseconds(getMillis(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm), Date.now())
  }
  const [remainsDays, remainsHours, remainsMinutes] = (tourneyStartTime || tourneyEndTime)
    ? getSplitDateTime(timeDifference * (timeDifference > 0 ? 1 : -1))
    : []

  const currentLevelValue = currentLevel
    ? convertNumberToCommasKLC(Number(currentLevel.split('/')[0]), true, false, true) +
      '/' +
      convertNumberToCommasKLC(Number(currentLevel.split('/')[1]), true, false, true)
    : '-'

  const reBuyInCount = rebuyInCount === 9999 ? UNLIMITED_TEXT : rebuyInCount
  const blindsUp = nextLevelIn > 0 ? nextLevelIn : '-'
  const currentLevelLabel = tourneyStatus === 1 ? 'Starting Level' : 'Current Level'
  const lateRegValue = lateRegAvailable ? lateRegEndTime + 'm' : 'Closed'

  const satelliteToVisible = parentTourneyDetails && parentTourneyDetails[0]

  const onParentTourneyPress = useRef((tourney: TourneyType) => {
    const pushAction = StackActions.push('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
      }
    })
    navigation.dispatch(pushAction)
  }).current

  let timeTitle = ''
  let timeTitleValue = ''
  if (lateRegAvailable) {
    timeTitleValue = `${lateRegEndTime} min${lateRegEndTime > 0 ? 's' : ''}`
    if ([0, 1].includes(tourneyStatus) || (tourneyStatus === 9 && status === 1)) {
      timeTitle = `Late registration available for `
    } else {
      timeTitle = `Late reg ending in `
    }
  } else if (status === 5) {
    timeTitle = `Finished on `
    timeTitleValue = `${tourneyEndTime}`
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

  const onBlindStructurePress = useRef(() => {
    navigation.navigate('HomeTourneyBlindsModal', { stakeDetails: tourneyDetails.stakeDetails })
  }).current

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
      <CustomShadowedView>
        <View style={styles.TimeContainer}>
          {isSng ? (
            <View style={styles.ProgressContainer}>
              <LinearGradientProgress
                width={Device.screenWidth - 80}
                progress={sngProgress}
                startColor={colors.palette.orangeE62}
                endColor={colors.palette.red103}
              />
              <View style={[styles.CenterSpacedRow, styles.TopMargin]}>
                <CustomText style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</CustomText>
                <CustomText style={styles.EntryTitle}>{`${entrants}/${tourneyMaxEntries}`}</CustomText>
              </View>
            </View>
          ) : (
            <View style={styles.TimeContentContainer}>
              <CustomText style={styles.TimeTitle}>{getTimeHeading(status)}</CustomText>
              <View testID={`games-lobby-tournaments-details-time-starts-in`} style={styles.RowContainer}>
                <View style={styles.TimeItem}>
                  <CustomText style={styles.TimeDaysText}>{getInFormat(remainsDays)}</CustomText>
                  <CustomText style={styles.TimeName}>DAYS</CustomText>
                </View>
                <View style={styles.TimeItem}>
                  <CustomText style={styles.TimeHourText}>{getInFormat(remainsHours)}</CustomText>
                  <CustomText style={styles.TimeName}>HOURS</CustomText>
                </View>
                <View style={styles.TimeItem}>
                  <CustomText style={styles.TimeMinutesText}>{getInFormat(remainsMinutes)}</CustomText>
                  <CustomText style={styles.TimeName}>MINUTES</CustomText>
                </View>
              </View>
              <View style={styles.TimeBottomContainer}>
                <View style={styles.TimeCircleRed} />
                <CustomText style={styles.TimeTitle}>
                  {timeTitle}
                  <CustomText style={styles.TimeSubTitle}>{timeTitleValue}</CustomText>
                </CustomText>
              </View>
            </View>
          )}
          {!isTourneyFinished
            ? <View style={styles.RowContainer}>
                <View style={styles.TimeSecondItem}>
                  <CustomText style={styles.TextMinion}>{currentLevelLabel}</CustomText>
                  <CustomText style={styles.TextParagraph}>{currentLevelValue}</CustomText>
                </View>
                <View style={styles.TimeSecondItem}>
                  <CustomText style={styles.TextMinion}>Blinds Up</CustomText>
                  <CustomText style={styles.TextParagraph}>{blindsUp} min</CustomText>
                </View>
                <View style={styles.TimeSecondItem}>
                  <CustomText style={styles.TextMinion}>Late Registration</CustomText>
                  <CustomText style={styles.TextParagraph}>{lateRegValue}</CustomText>
                </View>
              </View>
            : null
          }
        </View>
      </CustomShadowedView>
    )
  }
  const SecondaryContainer = () => {

    const rebuyText = (reBuyInCount && rebuyEndLevel)
      ? `${reBuyInCount} (upto level ${rebuyEndLevel})`
      : `No`

    return (
      <CustomShadowedView style={styles.SecondCardContainer}>
          <View style={styles.RowContainer}>
            <View style={styles.ContainerItemsFlexEnd}>
              <CustomText style={styles.TextMinion}>Starting Stack</CustomText>
            </View>
            <View style={styles.CircleContainer}>
              <View style={styles.Circle} />
            </View>
            <View style={styles.ContainerItemsFlexStart}>
              <CustomText style={styles.TextMinion}>Average Stack</CustomText>
            </View>
          </View>
          <View style={styles.RowContainer}>
            <View style={styles.ContainerItemsFlexEnd}>
              <CustomText style={styles.TextParagraph}>{convertNumberToCommasKLC(startingStake, true, false, true)}</CustomText>
            </View>
            <View style={styles.InsertView} />
            <View style={styles.ContainerItemsFlexStart}>
              <CustomText style={styles.TextParagraph}>
                {convertNumberToCommasKLC(averageStake || 0, true, false, true) || '-'}
              </CustomText>
            </View>
          </View>
          {!isTourneyFinished
            ? <View style={styles.BreakInContainer}>
                <CustomText style={[styles.TextMinion, styles.BreakLabelText]}>Break In</CustomText>
                <View style={styles.RowContainerCentered}>
                  <CustomLottieView style={styles.AlarmClockImage} source={BreakLottie} loop={isTourneyOnBreak} autoPlay={isTourneyOnBreak} speed={0.2} />
                  {isTourneyOnBreak
                    ? <View style={styles.BreakTextContainer}><CustomText style={[styles.TextParagraph, styles.BreakText]}>Tournament is on
                      break</CustomText></View>
                    : <CustomText style={styles.TextParagraph}>{breakIn || ' - '} min</CustomText>
                  }
                </View>
              </View>
            : <View style={styles.BreakInContainer} />
          }
          <View style={styles.RowContainer}>
            <View style={styles.ContainerItemsFlexEnd}>
              <CustomText style={styles.TextMinion}>Re-entries/Re-buys</CustomText>
            </View>
            <View style={styles.CircleContainer}>
              <View style={styles.Circle} />
            </View>
            <View style={styles.ContainerItemsFlexStart}>
              <CustomText style={styles.TextMinion}>Addons</CustomText>
            </View>
          </View>
          <View style={styles.RowContainer}>
              <View style={styles.ContainerItemsFlexEnd}>
                <CustomText style={styles.TextParagraph}>
                  {rebuyText}
                </CustomText>
              </View>
              <View style={styles.InsertView} />
              <View style={styles.ContainerItemsFlexStart}>
                <CustomText style={styles.TextParagraph}>{addonAvailable ? 'Yes' : 'No'}</CustomText>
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
          { satelliteToVisible ? <SatelliteToComponent tourney={parentTourneyDetails[0]} styles={styles} onPress={onParentTourneyPress} /> : null}
          <SecondaryContainer />
          <BlindStructureView styles={styles} colors={colors} onPress={onBlindStructurePress}/>
        </View>
      </ScrollView>
    </View>
  )
}
