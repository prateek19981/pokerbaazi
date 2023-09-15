import React, { useMemo, useRef, useState } from 'react'
import { ScrollView, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  IconHeader,
  Icon,
  LinearGradientProgress,
  Nudge,
  Tooltip,
  CustomPressable,
  ReactNativeModal,
} from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, getDateDiffInMilliseconds, getMillis, getSplitDateTime, getTimeInHMS, images } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { TourneyType } from '@constants'

import EntryIcon from '../../../../components/common-assets/tournament-entry-icon.svg'
import PrizeIcon from '../../../../components/common-assets/tournament-prize-icon.svg'
import PlayersIcon from '../../../../components/common-assets/tournament-players-icon.svg'
import { Loader } from '../loader/loader'

import { ARROW_SIZE, makeStyles, TOOLTIP_HEIGHT, TOOLTIP_WIDTH } from './details.styles'

export interface DetailsScreenProps {
  tourney: TourneyType
}

const customProps = {
  dropDownHeight: 79,
  dropDownWidth: 205,
}

const TOOLTIP_ADJ = Device.isAndroid ? 140 : 100

const getInFormat = (value) => [String(value).length === 1 ? `0${value}` : value]

const getTimeHeading = (status) => {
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

const BlindStructureView = (props: any) => {
  const { styles, onPress } = props
  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.BlindStructureContainer} hitSlop={styles.IconBackHitSlop}>
      <CustomText style={styles.BlindLinkText}>Blind Structure</CustomText>
      <IconHeader
        onPress={onPress}
        icon={'header-back'}
        size={16}
        color={colors.palette.white}
        style={styles.IconBack}
      />
    </CustomTouchableOpacity>
  )
}

export const Details: React.FunctionComponent<DetailsScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    rebuyInCount,
    lateRegEndTime,
    currentLevel,
    nextLevelIn,
    tourneyStatus,
    lateRegAvailable,
    buyIn,
    prizeAmount,
    entrants,
    reEntries,
    startingStake,
    averageStake,
    breakIn,
    rebuyEndLevel,
    addonAvailable,
    tourneyStartTime,
    isLoading,
    isAddOnAvailable,
    addOnCount,
    parentTourneyDetails = [],
    buyInDetails = [],
    status,
    tourneyEndTime,
    dealMakingEnabled,
    dealMakingContinue,
    isSng,
    tourneyMaxEntries,
    isEntryTicket,
    dealDone,
    tournamentMinPlayers,
    satelliteTourneyCount,
    setShowStatusSatelliteNudge,
    showSatelliteNudge
  } = store.HomeTourneysDetails

  const [satelliteNudgeStatus, setSatelliteNudgeStatus] = useState(showSatelliteNudge && (satelliteTourneyCount > 0 || parentTourneyDetails.length > 0))
  const [isBuyInToolTipVisible, setBuyInToolTipVisible] = useState(false)
  const [buyInToolTipPosition, setBuyInToolTipPosition] = useState({ top: 0, left: 0 })

  const isTourneyFinished = [5].includes(status)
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

  const reBuyInCount = rebuyInCount === 9999 ? 'Unlimited' : rebuyInCount
  const blindsUp = nextLevelIn > 0 ? nextLevelIn : '-'
  const currentLevelLabel = tourneyStatus === 1 ? 'Starting Level' : 'Current Level'
  const lateRegValue = lateRegAvailable ? lateRegEndTime + 'm' : 'Closed'

  const dealMakingBadgeVisible = dealMakingEnabled && (!isTourneyFinished || dealDone)

  const toggleBuyInToolTip = (e?: { nativeEvent: { pageY: number; locationY: number; pageX: number; locationX: number }}) => {
    console.log(e.nativeEvent)

    setBuyInToolTipPosition({
      top:
        e.nativeEvent.pageY -
        TOOLTIP_HEIGHT -
        e.nativeEvent.locationY +
        TOOLTIP_ADJ,
      left: e.nativeEvent.pageX - e.nativeEvent.locationX - 16,
    })
    setBuyInToolTipVisible(!isBuyInToolTipVisible)
  }

  const onTourneyPress = useRef(tourney => {
    navigation.navigate('HomeTourneyDetails', {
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
  }).current

  const tooltipContentStyle = useMemo(() => {
    let left = 0
    if (buyInToolTipPosition.left + TOOLTIP_WIDTH > Device.screenWidth) {
      left = -(Device.screenWidth - TOOLTIP_WIDTH) + 10
    }
    return {
      height: TOOLTIP_HEIGHT,
      width: TOOLTIP_WIDTH,
      left
    } as ViewStyle
  }, [buyInToolTipPosition])

  const BuyInBreakup = () => isBuyInToolTipVisible ? (
    <ReactNativeModal isVisible={true} onBackdropPress={toggleBuyInToolTip} animationOutTiming={0} animationInTiming={300} animationIn={'fadeIn'} backdropColor={colors.palette.transparent} useNativeDriver={true}>
      <CustomPressable
        animated={false}
        useRn={false}
        style={[
          styles.ToolTipContainer,
          {
            top: buyInToolTipPosition.top - (ARROW_SIZE / 2),
            left: buyInToolTipPosition.left - ARROW_SIZE,
          }
        ]} onPress={toggleBuyInToolTip}>
        <View style={styles.ToolTipArrow} />
        <View style={[styles.ToolTipContentContainer, tooltipContentStyle]}>
          <View style={styles.ToolTipContent}>
            {buyInDetails.map(({ value, type }, index) => {
              const valueKLC = index === 4 ? `${value}%` : `₹${convertNumberToCommasKLC(Number(value), true, false, true)}`
              return (
                <View style={styles.RowContainerSpaced} key={type}>
                  <CustomText style={styles.ToolTipTextType}>{type}</CustomText>
                  <CustomText style={styles.ToolTipTextValue}>{valueKLC}</CustomText>
                </View>
              ) })}
          </View>
        </View>
      </CustomPressable>
    </ReactNativeModal>
  ) : null

  let timeTitle = ''
  if (lateRegAvailable) {
    timeTitle = ([0, 1].includes(tourneyStatus) || (tourneyStatus === 9 && status === 1))
      ? `Late registration available for ${lateRegEndTime} min${lateRegEndTime > 0 ? 's' : ''}`
      : `Late reg ending in ${lateRegEndTime} min${lateRegEndTime > 0 ? 's' : ''}`
  } else if (status === 5) {
    timeTitle = `Finished at ${getTimeInHMS(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm)}`
  } else {
    timeTitle = 'Late registration closed'
  }

  const renderPopover = () => (
    <CustomText style={styles.DealBadgeTooltipText}>
      {translate(dealMakingContinue ? `${isSng ? 'sitAndGo' : 'tourney'}.dealHigherRank` : `${isSng ? 'sitAndGo' : 'tourney'}.dealAwardedRank`)}
    </CustomText>
  )

  const singularCheck = (check) => (check ? 's' : '')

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
    navigation.navigate('HomeTourneyBlindsModal', { stakeDetails: store.HomeTourneysDetails.stakeDetails })
  }).current

  const renderTime = () => (
    <CardView style={styles.TimeContainer}>
      {dealMakingBadgeVisible && <View style={styles.DealBadgeContainer}>
        <Tooltip
          closeOnlyOnBackdropPress={true}
          skipAndroidStatusBar={true}
          containerStyle={styles.DealBadgeTooltipContainer}
          backgroundColor={colors.palette.white}
          overlayColor={colors.palette.transparent}
          popover={renderPopover()}
          height={customProps.dropDownHeight}
          width={customProps.dropDownWidth}>
          <View style={styles.DealBadgeIconContainer}>
            <CustomImage source={images['image_deal_icon']} style={styles.DealBadgeImage} />
            <CustomText style={styles.DealBadgeText}>
              {translate(dealDone ? 'tourney.dealDone' : 'tourney.dealApplicable')}
            </CustomText>
          </View>
        </Tooltip>
      </View>}
      {isSng ? (
        <View style={styles.ProgressContainer}>
          <LinearGradientProgress
            width={Device.screenWidth - 80}
            progress={(entrants / tourneyMaxEntries) * 100}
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
            </CustomText>
          </View>
        </View>
      )}
      <View style={styles.RowContainer}>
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
      <BlindStructureView styles={styles} onPress={onBlindStructurePress} />
    </CardView>
  )

  const openSatelliteExplanation = () => {
    navigation.navigate('HomeTourneySatelliteExplanation')
  }

  return (
    <View style={styles.Container}>
        {isLoading ? <Loader /> : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.ContentContainer}>
              {renderTime()}
              <CardView style={styles.FirstCardContainer}>
                <CustomTouchableOpacity
                  testID='games-lobby-tournaments-buy-in'
                  style={styles.ContainerItemsFlexStart}
                  onPress={toggleBuyInToolTip}
                  disabled={isEntryTicket}>
                  <View style={styles.RowContainerCentered}>
                    {
                      isEntryTicket
                        ? <CustomImage source={images['image_ticket_icon']} style={styles.IconStyle} />
                        : <EntryIcon width={16} height={16} style={styles.IconStyle} />
                    }
                    <CustomText style={isEntryTicket ? styles.TextTicketHeadline : styles.TextHeadline}>
                      {
                        isEntryTicket
                          ? `(${translate('tourney.ticket')})`
                          : convertNumberToCommasKLC(Number(buyIn), true, false, true)
                      }
                    </CustomText>
                  </View>
                  <View style={styles.RowContainerCentered}>
                    <CustomText style={styles.TextMinion}>{translate('tourney.buyIn')}</CustomText>
                    {
                      !isEntryTicket &&
                      <View>
                        <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                      </View>
                    }
                  </View>
                </CustomTouchableOpacity>
                 <BuyInBreakup/>

                <View testID='games-lobby-tournaments-prize' style={styles.ContainerItemsCenter}>
                  <View style={styles.RowContainerCentered}>
                    <PrizeIcon width={16} height={16} style={styles.IconStyle} />
                    <CustomText style={styles.TextHeadline}>{convertNumberToCommasKLC(prizeAmount, true, false, true)}</CustomText>
                  </View>
                  <CustomText style={styles.TextMinion}>{translate('tourney.prize')}</CustomText>
                </View>
                <View testID='games-lobby-tournaments-entries' style={styles.ContainerItemsFlexEnd}>
                  <View style={styles.RowContainerCentered}>
                    <PlayersIcon width={16} height={16} style={styles.IconStyle} />
                    <CustomText style={styles.TextHeadline}>{entrants}</CustomText>
                  </View>
                  <CustomText style={styles.TextMinion}>{isAddOnAvailable ? `${reEntries}R, ${addOnCount}A Re-buys` : `${(reEntries || '-')} Re-entries`}</CustomText>
                </View>
              </CardView>
              <CardView style={styles.SecondCardContainer}>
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
                <View style={styles.BreakInContainer}>
                  <CustomText style={styles.TextMinion}>Break in</CustomText>
                  <View style={styles.RowContainerCentered}>
                    <CustomImage source={images['image_alarm_clock']} style={styles.IconStyle} />
                    <CustomText style={styles.TextParagraph}>{breakIn || ' - '} min</CustomText>
                  </View>
                </View>
                <View style={styles.RowContainer}>
                  <View style={styles.ContainerItemsFlexEnd}>
                    <CustomText style={styles.TextMinion}>Re-entries/Rebuys</CustomText>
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
                      {reBuyInCount} until level {rebuyEndLevel}
                    </CustomText>
                  </View>
                  <View style={styles.InsertView} />
                  <View style={styles.ContainerItemsFlexStart}>
                    <CustomText style={styles.TextParagraph}>{addonAvailable ? 'Yes' : 'No'}</CustomText>
                  </View>
                </View>
              </CardView>
              {parentTourneyDetails.map(tourney => (
                <CustomTouchableOpacity
                  key={tourney.tourneyId}
                  onPress={() => onTourneyPress(tourney)}
                  style={styles.FirstBottomButton}
                >
                  <View style={styles.FirstBottomButtonContentContainer}>
                    <CustomText numberOfLines={1} style={[styles.LinkText, tourney.tourneyName?.length > 30 && styles.LinkTextSmall]}>
                      Satellite to {tourney.tourneyName}
                    </CustomText>
                    <Icon name={'ios-arrow-forward'} size={15} color={colors.palette.grey70} />
                  </View>
                </CustomTouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}
      {(!isLoading && satelliteNudgeStatus) ? (
        <Nudge
          icon={'light_bulb'}
          title={'What are Satellites & Flights?'}
          description={'Know how to win more for less'}
          actionText={'VIEW MORE'}
          containerStyle={styles.NudgeContainer}
          onContainerPress={openSatelliteExplanation}
          onClose={() => {
            setSatelliteNudgeStatus(false)
            setShowStatusSatelliteNudge(false)
          }}
        />
      ) : null}
    </View>
  )
})
