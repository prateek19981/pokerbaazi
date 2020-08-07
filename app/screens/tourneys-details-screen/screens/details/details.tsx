import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import styles from './details.styles'

import ArrowForwardIcon from '../../assets/Icon/ios-arrow-forward.svg'
import HealpIcon from '../../assets/Icon/healp.svg'

const moneyIcon = require('../../assets/money.png')
const gobletIcon = require('../../assets/goblet.png')
const userIcon = require('../../assets/user.png')
const alarmClockIcon = require('../../assets/alarm_clock.png')

const buttonActiveOpacity = 0.6

export interface DetailsScreenProps {}

export const DetailsScreen: React.FunctionComponent<DetailsScreenProps> = (props: DetailsScreenProps) => {
  const navigation = useNavigation()

  const renderTime = () => (
    <View style={styles.TimeContainer}>
      <View style={styles.TimeContentContainer}>
        <Text style={styles.TimeTitle}>Running since</Text>
        <View style={styles.rowContainer}>
          <View style={styles.TimeItem}>
            <Text style={styles.TimeDaysText}>00</Text>
            <Text style={styles.TimeName}>DAYS</Text>
          </View>
          <View style={styles.TimeItem}>
            <Text style={styles.TimeHourText}>02</Text>
            <Text style={styles.TimeName}>HOURS</Text>
          </View>
          <View style={styles.TimeItem}>
            <Text style={styles.TimeMinutesText}>15</Text>
            <Text style={styles.TimeName}>MINUTES</Text>
          </View>
        </View>
        <View style={styles.TimeBottomContainer}>
          <View style={styles.TimeCircleRed}/>
          <Text style={styles.TimeTitle}>Late reg ends in 45 min</Text>
        </View>
      </View>
      <View style={styles.rowContainer}>
        <View style={styles.TimeSecondItem}>
          <Text style={styles.TextMinion}>Current Level</Text>
          <Text style={styles.TextParagraph}>10</Text>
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
                <Text style={styles.TextHeadline}>5,500</Text>
              </View>
              <Text style={styles.TextMinion}>Buy in</Text>
            </View>
            <View style={styles.ContainerItemsCenter}>
              <View style={styles.rowContainerCentered}>
                <Image
                  source={gobletIcon}
                  style={styles.IconStyle}
                />
                <Text style={styles.TextHeadline}>5.46L</Text>
              </View>
              <Text style={styles.TextMinion}>Prize</Text>
            </View>
            <View style={styles.ContainerItemsFlexEnd}>
              <View style={styles.rowContainerCentered}>
                <Image
                  source={userIcon}
                  style={styles.IconStyle}
                />
                <Text style={styles.TextHeadline}>546</Text>
              </View>
              <Text style={styles.TextMinion}>457 Re-entries</Text>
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
                <Text style={styles.TextParagraph}>7,000</Text>
              </View>
              <View style={styles.InsertView}/>
              <View style={styles.ContainerItemsFlexStart}>
                <Text style={styles.TextParagraph}>4,833</Text>
              </View>
            </View>
            <View style={styles.BreakInContainer}>
              <Text style={styles.TextMinion}>Break in</Text>
              <View style={styles.rowContainerCentered}>
                <Image
                  source={alarmClockIcon}
                  style={styles.IconStyle}
                />
                <Text style={styles.TextParagraph}>35 min</Text>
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
                <Text style={styles.TextParagraph}>2 until level 9</Text>
              </View>
              <View style={styles.InsertView}/>
              <View style={styles.ContainerItemsFlexStart}>
                <Text style={styles.TextParagraph}>Yes</Text>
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
    </View>
  )
}
