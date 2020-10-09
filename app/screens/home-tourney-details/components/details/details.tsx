import React, { useEffect, useState } from 'react'
import { Image, InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { CardView, LoadProgress } from '../../../../components'

import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { getDateDiffInMiliseconds, getFormattedDate } from '../../../../utils/date'

import { styles } from './details.styles'
import { colors, Icon } from '@theme'

const moneyIcon = require('../../assets/money.png')
const gobletIcon = require('../../assets/goblet.png')
const userIcon = require('../../assets/user.png')
const alarmClockIcon = require('../../assets/alarm-clock.png')

const buttonActiveOpacity = 0.6

export interface DetailsScreenProps {}

const getInFormat = value => [String(value).length === 1 ? `0${value}` : value]

export const Details: React.FunctionComponent<DetailsScreenProps> = observer((props: DetailsScreenProps) => {
  const store = useStores()
  const [isMount, setMount] = useState(false)
  const navigation = useNavigation()

  const MainTourneyDetails = store.HomeTourneysDetails
  const isLoading = store.HomeTourneysDetails.isLoading

  const tourneyStartTime = store.HomeTourneysDetails.tourneyStartTime
  const timeDifference = getDateDiffInMiliseconds(Date.now(), tourneyStartTime)
  const [remainsDays, remainsHours, remainsMins] = store.HomeTourneysDetails.tourneyStartTime
    ? getFormattedDate(timeDifference * (timeDifference > 0 ? 1 : -1))
    : []
  const reBuyInCount = MainTourneyDetails.rebuyInCount === 9999 ? 'Unlimited' : MainTourneyDetails.rebuyInCount
  const lateRegEndTime = MainTourneyDetails.lateRegEndTime
  const currentLevelFormatted = MainTourneyDetails.currentLevel
    ? convertNumberToCommasKLC(MainTourneyDetails.currentLevel.split('/')[0], true, false, true) +
      '/' +
      convertNumberToCommasKLC(MainTourneyDetails.currentLevel.split('/')[1], true, false, true)
    : '-'
  const blindsUp =
    MainTourneyDetails.nextLevelIn > 0
      ? MainTourneyDetails.nextLevelIn
      : MainTourneyDetails.stakeDetails.length
        ? MainTourneyDetails.stakeDetails[0].levelPeriod
        : '-'
  const currentLevelLabel = MainTourneyDetails.tourneyStatus === (0 || 1) ? 'Starting Level' : 'Current Level'
  const currentLevelValue =
    MainTourneyDetails.tourneyStatus === (0 || 1)
      ? convertNumberToCommasKLC(MainTourneyDetails.stakeDetails[0].smallBlind, true, false, true) +
        '/' +
        convertNumberToCommasKLC(MainTourneyDetails.stakeDetails[0].bigBlind, true, false, true)
      : currentLevelFormatted
  // 0 or 1 registering
  // 2 seating
  // 3 started
  // 5 finished
  // 8 late reg
  const lateRegAvailable = MainTourneyDetails.lateRegAvailable
  const lateRegValue = lateRegAvailable ? MainTourneyDetails.lateRegEndTime + 'm' : 'Closed'
  let timeHeading = 'Finished since'

  if (MainTourneyDetails.tourneyStatus === 1 || MainTourneyDetails.tourneyStatus === 2) {
    // lateRegValue = MainTourneyDetails.lateRegEndTime > 0 ? MainTourneyDetails.lateRegEndTime + 'm' : 'Not available'
    // lateRegAvailable = MainTourneyDetails.lateRegEndTime > 0
    timeHeading = 'Starting in'
  } else if (MainTourneyDetails.tourneyStatus === 4 || MainTourneyDetails.tourneyStatus === 8 || MainTourneyDetails.tourneyStatus === 9 || MainTourneyDetails.tourneyStatus === 11 || MainTourneyDetails.tourneyStatus === 5 || MainTourneyDetails.tourneyStatus === 6) {
    // lateRegValue = 'Closed'
    // lateRegAvailable = false
    timeHeading = 'Running since'
  }
  // else if (MainTourneyDetails.tourneyStatus === 8 || MainTourneyDetails.tourneyStatus === 5 || MainTourneyDetails.tourneyStatus === 6) {
  //   // lateRegValue = MainTourneyDetails.lateRegEndTime > 0 ? MainTourneyDetails.lateRegEndTime + 'm' : '-'
  //   // lateRegAvailable = MainTourneyDetails.lateRegEndTime > 0
  //   timeHeading = 'Running since'
  // }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setMount(true)
    })

    return () => task.cancel()
  }, [])
  const renderTime = () => (
    <CardView style={styles.TimeContainer}>
      <View style={styles.TimeContentContainer}>
        <Text style={styles.TimeTitle}>{timeHeading}</Text>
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
            <Text style={styles.TimeMinutesText}>{getInFormat(remainsMins)}</Text>
            <Text style={styles.TimeName}>MINUTES</Text>
          </View>
        </View>
        <View style={styles.TimeBottomContainer}>
          {lateRegAvailable && (
            <>
              <View style={styles.TimeCircleRed} />
              <Text style={styles.TimeTitle}>
                {lateRegEndTime > 0 ? `Late reg ends in ${lateRegEndTime} min` : 'Late reg closed'}
              </Text>
            </>
          )}
        </View>
      </View>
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
  return (
    <View style={styles.Container}>
      {(isLoading || !isMount) && <LoadProgress />}
      {!isLoading && isMount && (
        <ScrollView>
          <View style={styles.ContentContainer}>
            {renderTime()}
            <CardView style={styles.FirstCardContainer}>
              <View style={styles.ContainerItemsFlexStart}>
                <View style={styles.RowContainerCentered}>
                  <Image source={moneyIcon} style={styles.IconStyle} />
                  <Text style={styles.TextHeadline}>
                    {convertNumberToCommasKLC(Number(MainTourneyDetails.buyIn), true, false, true)}
                  </Text>
                </View>
                <Text style={styles.TextMinion}>Buy in</Text>
              </View>
              <View style={styles.ContainerItemsCenter}>
                <View style={styles.RowContainerCentered}>
                  <Image source={gobletIcon} style={styles.IconStyle} />
                  <Text style={styles.TextHeadline}>
                    {convertNumberToCommasKLC(MainTourneyDetails.prizeAmount, true, false, true)}
                  </Text>
                </View>
                <Text style={styles.TextMinion}>Prize</Text>
              </View>
              <View style={styles.ContainerItemsFlexEnd}>
                <View style={styles.RowContainerCentered}>
                  <Image source={userIcon} style={styles.IconStyle} />
                  <Text style={styles.TextHeadline}>{MainTourneyDetails.entrants}</Text>
                </View>
                <Text style={styles.TextMinion}>{MainTourneyDetails.reEntries} Re-entries</Text>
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
                  <Text style={styles.TextParagraph}>
                    {convertNumberToCommasKLC(MainTourneyDetails.startingStake, true, false, true)}
                  </Text>
                </View>
                <View style={styles.InsertView} />
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextParagraph}>
                    {convertNumberToCommasKLC(MainTourneyDetails.averageStake, true, false, true) || '-'}
                  </Text>
                </View>
              </View>
              <View style={styles.BreakInContainer}>
                <Text style={styles.TextMinion}>Break in</Text>
                <View style={styles.RowContainerCentered}>
                  <Image source={alarmClockIcon} style={styles.IconStyle} />
                  <Text style={styles.TextParagraph}>{MainTourneyDetails.breakIn || '-'} min</Text>
                </View>
              </View>
              <View style={styles.RowContainer}>
                <View style={styles.ContainerItemsFlexEnd}>
                  {MainTourneyDetails.rebuyInCount > 0 ? (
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
                    {reBuyInCount} until level {MainTourneyDetails.rebuyEndLevel}
                  </Text>
                </View>
                <View style={styles.InsertView} />
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextParagraph}>{MainTourneyDetails.addonAvailable ? 'Yes' : 'No'}</Text>
                </View>
              </View>
            </CardView>
            {MainTourneyDetails.parentTourneyDetails.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('HomeTourneyDetails', {
                    item: {
                      status: MainTourneyDetails.parentTourneyDetails[0].tourneyStatus,
                      tournamentId: MainTourneyDetails.parentTourneyDetails[0].tourneyId,
                      serverId: MainTourneyDetails.parentTourneyDetails[0].serverId,
                      serverURL: MainTourneyDetails.parentTourneyDetails[0].serverURL,
                      name: MainTourneyDetails.parentTourneyDetails[0].tourneyName,
                    },
                  })
                }}
                activeOpacity={buttonActiveOpacity}
                style={styles.FirstBottomButton}
              >
                <View style={styles.FirstBottomButtonContentContainer}>
                  <Text style={styles.LinkText}>
                    Satellite to {MainTourneyDetails.parentTourneyDetails[0].tourneyName}
                  </Text>
                  <Icon name={'ios-arrow-forward'} style={styles.ArrowForwardIconStyle} />
                </View>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              activeOpacity={buttonActiveOpacity}
              onPress={() => navigation.navigate('HomeTourneyBlindsModal')}
            >
              <View style={styles.SecondBottomButtonContentContainer}>
                <Text style={styles.LinkText}> Blind Structure </Text>
                <Icon name={'healp'} size={19} color={colors.palette.lightblue} />
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  )
})
