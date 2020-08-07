import React, { useState, useEffect } from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View, InteractionManager } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { LobbyLoader } from '../../../../components'

import { useStores } from '../../../../models'
import { getMoneyValue } from '../../../../utils/currency'
import { getDateDiff } from '../../../../utils/date'

import styles from './details.styles'

import ArrowForwardIcon from '../../assets/Icon/ios-arrow-forward.svg'
import HealpIcon from '../../assets/Icon/healp.svg'

const moneyIcon = require('../../assets/money.png')
const gobletIcon = require('../../assets/goblet.png')
const userIcon = require('../../assets/user.png')
const alarmClockIcon = require('../../assets/alarm_clock.png')

const buttonActiveOpacity = 0.6

export interface DetailsScreenProps {}

const getInFormat = (value) => [
  String(value).length === 1 ? `0${value}` : value
]

export const DetailsScreen: React.FunctionComponent<DetailsScreenProps> = observer((props: DetailsScreenProps) => {
  const store = useStores()
  const [isMount, setMount] = useState(false)
  const navigation = useNavigation()

  const tourneyDetails = store.TourneyStore.tourneyDetails
  const isLoading = store.TourneyStore.tourneyDetails.isLoading

  const regStartTime = store.TourneyStore.tourneyDetails.regStartTime

  const [remainsDays, remainsHours, remainsMins] = getDateDiff(regStartTime, Date.now())

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setMount(true)
    })

    return () => task.cancel()
  }, [])

  const renderTime = () => (
    <View style={styles.TimeContainer}>
      <View style={styles.TimeContentContainer}>
        <Text style={styles.TimeTitle}>Running since</Text>
        <View style={styles.rowContainer}>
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
          <View style={styles.TimeCircleRed}/>
          <Text style={styles.TimeTitle}>Late reg ends in {tourneyDetails.lateRegEndTime} min</Text>
        </View>
      </View>
      <View style={styles.rowContainer}>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Current Level</Text>
          <Text style={styles.TextParagraph}>{tourneyDetails.currentLevel || 0}</Text>
        </View>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Blinds Up</Text>
          <Text style={styles.TextParagraph}>3 min</Text>
        </View>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Late Registratio</Text>
          <Text style={styles.TextParagraph}>Level 21</Text>
        </View>
      </View>
    </View>
  )

  return (
    <View style={styles.MainContainer}>
      {(isLoading || !isMount) && (<LobbyLoader />)}
      {!isLoading && isMount && (
        <ScrollView>
          <View style={styles.ContentContainer}>
            {renderTime()}
            <View style={styles.FirstCardContainer}>
              <View style={styles.ContainerItemsFlexStart}>
                <View style={styles.rowContainerCentered}>
                  <Image
                    source={moneyIcon}
                    style={styles.IconStyle}
                  />
                  <Text style={styles.TextHeadline}>{tourneyDetails.buyIn}</Text>
                </View>
                <Text style={styles.TextMinion}>Buy in</Text>
              </View>
              <View style={styles.ContainerItemsCenter}>
                <View style={styles.rowContainerCentered}>
                  <Image
                    source={gobletIcon}
                    style={styles.IconStyle}
                  />
                  <Text style={styles.TextHeadline}>
                    {getMoneyValue(tourneyDetails.prizeAmount)}
                  </Text>
                </View>
                <Text style={styles.TextMinion}>Prize</Text>
              </View>
              <View style={styles.ContainerItemsFlexEnd}>
                <View style={styles.rowContainerCentered}>
                  <Image
                    source={userIcon}
                    style={styles.IconStyle}
                  />
                  <Text style={styles.TextHeadline}>{tourneyDetails.playerEntriesList.length}</Text>
                </View>
                <Text style={styles.TextMinion}>{tourneyDetails.reEntries} Re-entries</Text>
              </View>
            </View>
            <View style={styles.SecondCardContainer}>
              <View style={styles.rowContainer}>
                <View style={styles.ContainerItemsFlexEnd}>
                  <Text style={styles.TextMinion}>Starting Stack</Text>
                </View>
                <View style={styles.CircleContainer}>
                  <View style={styles.Circle}/>
                </View>
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextMinion}>Average Stack</Text>
                </View>
              </View>
              <View style={styles.rowContainer}>
                <View style={styles.ContainerItemsFlexEnd}>
                  <Text style={styles.TextParagraph}>{tourneyDetails.startingStake}</Text>
                </View>
                <View style={styles.InsertView}/>
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextParagraph}>{tourneyDetails.averageStake || '-'}</Text>
                </View>
              </View>
              <View style={styles.BreakInContainer}>
                <Text style={styles.TextMinion}>Break in</Text>
                <View style={styles.rowContainerCentered}>
                  <Image
                    source={alarmClockIcon}
                    style={styles.IconStyle}
                  />
                  <Text style={styles.TextParagraph}>{tourneyDetails.breakIn || 0} min</Text>
                </View>
              </View>
              <View style={styles.rowContainer}>
                <View style={styles.ContainerItemsFlexEnd}>
                  <Text style={styles.TextMinion}>Re-buys</Text>
                </View>
                <View style={styles.CircleContainer}>
                  <View style={styles.Circle}/>
                </View>
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextMinion}>Addons</Text>
                </View>
              </View>

              <View style={styles.rowContainer}>
                <View style={styles.ContainerItemsFlexEnd}>
                  <Text style={styles.TextParagraph}>{tourneyDetails.rebuyInCount} until level 9</Text>
                </View>
                <View style={styles.InsertView}/>
                <View style={styles.ContainerItemsFlexStart}>
                  <Text style={styles.TextParagraph}>
                    {tourneyDetails.addOns === 0 ? 'No' : 'Yes'}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.FirstBottomButton}>
              <View style={styles.FirstBottomButtonContentContainer}>
                <Text style={styles.LinkText}> Satellite to Flight 1D EndBoss 5 Cr GTD (RE) </Text>
                <ArrowForwardIcon style={styles.ArrowForwardIconStyle}/>
              </View>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={buttonActiveOpacity} onPress={() => navigation.navigate('BlindStructureModal')}>
              <View style={styles.SecondBottomButtonContentContainer}>
                <Text style={styles.LinkText}> Blind Structure </Text>
                <HealpIcon style={styles.LargeIcon}/>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

    </View>
  )
})
