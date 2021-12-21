import React, { useEffect, useRef, useState } from 'react'
import { InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, LinearGradientProgress, Nudge, Tooltip } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, getMillis, images, getDateDiffInMiliseconds, getSplitDateTime, getTimeInHMS, Device } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { DIALOG_STATE, TourneyType } from '@constants'
import { config } from '@config'

import { styles } from './details.styles'

export interface DetailsScreenProps {
  tourney: TourneyType
}

const customProps = {
  dropDownHeight: 79,
  dropDownWidth: 205,
}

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

export const Details: React.FunctionComponent<DetailsScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [isMount, setMount] = useState(false)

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
  const { satelliteDescriptionDialog } = store.AppStaticConfigStore

  const [satelliteNudgeStatus, setSatelliteNudgeStatus] = useState(showSatelliteNudge && (satelliteTourneyCount > 0 || parentTourneyDetails.length > 0))

  const tooltipRef = useRef(null)
  const upArrowRef = useRef(null)
  const isToolTipOpen = useRef(false)
  const isTourneyFinished = [5].includes(status)
  let timeDifference = getDateDiffInMiliseconds(Date.now(), getMillis(tourneyStartTime, DATE_FORMAT.MMM_DD_YYYY_HHmm))
  if (isTourneyFinished) {
    timeDifference = getDateDiffInMiliseconds(getMillis(tourneyEndTime, DATE_FORMAT.MMM_DD_YYYY_HHmm), Date.now())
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

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setMount(true)
    })

    return () => task.cancel()
  }, [])

  const closeTooltip = () => {
    if (isToolTipOpen.current) {
      isToolTipOpen.current = false
      upArrowRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      tooltipRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }
  }

  const onPressBreakUpInfo = () => {
    if (!isToolTipOpen.current) {
      isToolTipOpen.current = true
      upArrowRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      tooltipRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    } else {
      closeTooltip()
    }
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
      }
    })
  }).current

  const renderBreakIn = () => (
    <>
      <View ref={tooltipRef} style={styles.ToolTipContainer}>
        <View style={styles.ToolTipContent}>
          {buyInDetails.map(({ value, type }, index) => {
            const valueKLC = index === 4 ? `${value}%` : `₹${convertNumberToCommasKLC(Number(value), true, false, true)}`
            return (
              <View style={styles.RowContainerSpaced} key={type}>
                <Text style={styles.ToolTipTextType}>{type}</Text>
                <Text style={styles.ToolTipTextValue}>{valueKLC}</Text>
              </View>
            ) })}
        </View>
      </View>
      <View ref={upArrowRef} style={styles.ToolTipArrow} />
    </>
  )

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
    <Text style={styles.DealBadgeTooltipText}>
      {translate(dealMakingContinue ? `${isSng ? 'sitAndGo' : 'tourney'}.dealHigherRank` : `${isSng ? 'sitAndGo' : 'tourney'}.dealAwardedRank`)}
    </Text>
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
            <CustomImage source={images['image_deal_icon']} height={16} width={16} />
            <Text style={styles.DealBadgeText}>
              {translate(dealDone ? 'tourney.dealDone' : 'tourney.dealApplicable')}
            </Text>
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
            <Text style={[styles.EntryTitle, styles.RedText]}>{getSpotText()}</Text>
            <Text style={styles.EntryTitle}>{`${entrants}/${tourneyMaxEntries}`}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.TimeContentContainer}>
          <Text style={styles.TimeTitle}>{getTimeHeading(status)}</Text>
          <View style={styles.RowContainer}>
            <View style={styles.TimeItem}>
              <Text style={styles.TimeDaysText}>{getInFormat(remainsDays)}</Text>
              <Text style={styles.TimeName}>DAYS</Text>
            </View>
            <View style={styles.TimeItem}>
              <Text style={styles.TimeHourText}>{getInFormat(remainsHours)}</Text>
              <Text style={styles.TimeName}>HOURS</Text>
            </View>
            <View style={styles.TimeItem}>
              <Text style={styles.TimeMinutesText}>{getInFormat(remainsMinutes)}</Text>
              <Text style={styles.TimeName}>MINUTES</Text>
            </View>
          </View>
          <View style={styles.TimeBottomContainer}>
            <View style={styles.TimeCircleRed} />
            <Text style={styles.TimeTitle}>
              {timeTitle}
            </Text>
          </View>
        </View>
      )}
      <View style={styles.RowContainer}>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>{currentLevelLabel}</Text>
          <Text style={styles.TextParagraph}>{currentLevelValue}</Text>
        </View>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Blinds Up</Text>
          <Text style={styles.TextParagraph}>{blindsUp} min</Text>
        </View>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Late Registration</Text>
          <Text style={styles.TextParagraph}>{lateRegValue}</Text>
        </View>
      </View>
    </CardView>
  )

  const openSatelliteExplanation = () => {
    const { header, messages } = satelliteDescriptionDialog
    if (header && messages) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        header,
        messageList: messages,
      })
    }
  }

  return (
    <View style={styles.Container}>
      <ScrollView style={styles.Container} onStartShouldSetResponder={() => true} onResponderGrant={closeTooltip}>
        {!isLoading && isMount && (
          <ScrollView>
            <View style={styles.ContentContainer}>
              {renderTime()}
              <CardView style={styles.FirstCardContainer}>
                <TouchableOpacity style={styles.ContainerItemsFlexStart} onPress={onPressBreakUpInfo} activeOpacity={config.BUTTON_ACTIVE_OPACITY} disabled={isEntryTicket}>
                  <View style={styles.RowContainerCentered}>
                    <View style={styles.IconStyleContainer}>
                    <CustomImage source={images[isEntryTicket ? 'image_ticket_icon' : 'image_money']} style={styles.IconStyle} />
                    </View>
                    <Text style={isEntryTicket ? styles.TextTicketHeadline : styles.TextHeadline}>
                      {
                        isEntryTicket
                          ? `(${translate('tourney.ticket')})`
                          : convertNumberToCommasKLC(Number(buyIn), true, false, true)
                      }
                    </Text>
                  </View>
                  <View style={styles.RowContainerCentered}>
                    <Text style={styles.TextMinion}>{translate('tourney.buyIn')}</Text>
                    {
                      !isEntryTicket &&
                      <View>
                        {renderBreakIn()}
                        <View style={styles.InfoIconContainer}>
                          <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                        </View>
                      </View>
                    }
                  </View>
                </TouchableOpacity>
                <View style={styles.ContainerItemsCenter}>
                  <View style={styles.RowContainerCentered}>
                    <CustomImage source={images['image_goblet']} style={styles.IconStyle} />
                    <Text style={styles.TextHeadline}>{convertNumberToCommasKLC(prizeAmount, true, false, true)}</Text>
                  </View>
                  <Text style={styles.TextMinion}>{translate('tourney.prize')}</Text>
                </View>
                <View style={styles.ContainerItemsFlexEnd}>
                  <View style={styles.RowContainerCentered}>
                    <CustomImage source={images['image_user']} style={styles.IconStyle} />
                    <Text style={styles.TextHeadline}>{entrants}</Text>
                  </View>
                  <Text style={styles.TextMinion}>{isAddOnAvailable ? `${reEntries}R, ${addOnCount}A Re-buys` : `${(reEntries || '-')} Re-entries`}</Text>
                </View>
              </CardView>
              <CardView style={styles.SecondCardContainer}>
                <View style={styles.RowContainer}>
                  <View style={styles.ContainerItemsFlexEnd}>
                    <Text style={styles.TextMinion}>Starting Stack</Text>
                  </View>
                  <View style={styles.CircleContainer}>
                    <View style={styles.Circle} />
                  </View>
                  <View style={styles.ContainerItemsFlexStart}>
                    <Text style={styles.TextMinion}>Average Stack</Text>
                  </View>
                </View>
                <View style={styles.RowContainer}>
                  <View style={styles.ContainerItemsFlexEnd}>
                    <Text style={styles.TextParagraph}>{convertNumberToCommasKLC(startingStake, true, false, true)}</Text>
                  </View>
                  <View style={styles.InsertView} />
                  <View style={styles.ContainerItemsFlexStart}>
                    <Text style={styles.TextParagraph}>
                      {convertNumberToCommasKLC(averageStake || 0, true, false, true) || '-'}
                    </Text>
                  </View>
                </View>
                <View style={styles.BreakInContainer}>
                  <Text style={styles.TextMinion}>Break in</Text>
                  <View style={styles.RowContainerCentered}>
                    <CustomImage source={images['image_alarm_clock']} style={styles.IconStyle} />
                    <Text style={styles.TextParagraph}>{breakIn || ' - '} min</Text>
                  </View>
                </View>
                <View style={styles.RowContainer}>
                  <View style={styles.ContainerItemsFlexEnd}>
                    {isAddOnAvailable ? (
                      <Text style={styles.TextMinion}>Re-buys</Text>
                    ) : (
                      <Text style={styles.TextMinion}>Re-entries</Text>
                    )}
                  </View>
                  <View style={styles.CircleContainer}>
                    <View style={styles.Circle} />
                  </View>
                  <View style={styles.ContainerItemsFlexStart}>
                    <Text style={styles.TextMinion}>Addons</Text>
                  </View>
                </View>

                <View style={styles.RowContainer}>
                  <View style={styles.ContainerItemsFlexEnd}>
                    <Text style={styles.TextParagraph}>
                      {reBuyInCount} until level {rebuyEndLevel}
                    </Text>
                  </View>
                  <View style={styles.InsertView} />
                  <View style={styles.ContainerItemsFlexStart}>
                    <Text style={styles.TextParagraph}>{addonAvailable ? 'Yes' : 'No'}</Text>
                  </View>
                </View>
              </CardView>
              {parentTourneyDetails.map(tourney => (
                <TouchableOpacity
                  key={tourney.tourneyId}
                  onPress={() => onTourneyPress(tourney)}
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.FirstBottomButton}
                >
                  <View style={styles.FirstBottomButtonContentContainer}>
                    <Text style={styles.LinkText}>Satellite to {tourney.tourneyName}</Text>
                    <Icon name={'ios-arrow-forward'} size={15} color={colors.palette.grey70} />
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => navigation.navigate('HomeTourneyBlindsModal')}>
                <View style={styles.SecondBottomButtonContentContainer}>
                  <Text style={styles.LinkText}> Blind Structure </Text>
                  <Icon name={'healp'} size={19} color={colors.palette.lightblue} />
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </ScrollView>
      {!isLoading && isMount && satelliteNudgeStatus && (
        <Nudge
          icon={'light_bulb'}
          title={'What are Satellites & Flights?'}
          description={'Know how to win more for less'}
          actionText={'VIEW MORE'}
          onAction={openSatelliteExplanation}
          onClose={() => {
            setSatelliteNudgeStatus(false)
            setShowStatusSatelliteNudge(false)
          }}
        />
      )}
    </View>
  )
})
