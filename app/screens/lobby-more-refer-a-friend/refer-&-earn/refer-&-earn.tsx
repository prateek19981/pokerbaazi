import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Image, ImageBackground, Share, Text, TouchableOpacity, View, Clipboard } from 'react-native'

import { observer } from 'mobx-react-lite'
import { CardView, LoadProgress, ScreenHeader } from '@components'

import { styles } from './refer-&-earn.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { convertNumberToCommasKLC, Device } from '@utils'

import { useStores } from '@models'
import { useNavigation, useIsFocused } from '@react-navigation/native'
import { colors, fonts } from '@theme'
import { Button } from 'react-native-elements'
import Facebook from './assets/facebook-icon.svg'
import Whatsapp from './assets/whatsapp-icon.svg'
import Email from './assets/email-icon.svg'
import Twitter from './assets/twitter-icon.svg'
import Friends from './assets/friends-icon.svg'

const Rakeback = require('../../drawer-leaderboard-user-model/assets/total-winnings/total-winnings.png')

const Tab = createMaterialTopTabNavigator()

export interface ReferAndEarnProps {
  navigation: any
}

const customProps = {
  title: 'Referrals',
}

export const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()
  const [pullToRefresh, setPullToRefresh] = useState(false)
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const { fetchReferralCode, referralCode, isLoading } = store.ReferralStore
  const [isCopy, setIsCopy] = useState(false)
  const width = Device.screenWidth
  const Code = referralCode.referalCode
  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
            `I'm playing poker on PokerBaazi! Do you have what it takes to beat me? Join the game with my code ${referralCode.referalCode} at: I'll see you at the felts!`,
      })
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      console.error(error.message)
    }
  }
  useEffect(() => {

    // reset()
    if (isFocused) {
      fetchReferralCode('ReferAndEarn')
    }

  }, [isFocused])

  return (
    <>
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          <View style={styles.Container}>

            <View style={styles.TopInnerContainer}>
              <Text style={styles.MainHeading}>HERE’S
                  YOUR REFERRAL
                  CODE !</Text>
              <TouchableOpacity style={styles.ReferCodeContainer}
                onPress={async () => {
                  await Clipboard.setString(referralCode.referalCode)
                  setIsCopy(true)
                }}
              >
                <Text style={styles.ReferCode}>{referralCode.referalCode}</Text>
                <Text style={{
                  textAlign: 'right',
                  color: isCopy ? colors.palette.green22 : colors.palette.black4E,
                }}>{isCopy ? 'COPIED' : 'COPY'}</Text>
              </TouchableOpacity>

              <Text style={styles.ShareInfo}>Share <Text style={[styles.ShareInfo, { fontFamily: fonts.bold },
              ]}>Referral
                  Code </Text>
                  With Your
                  Friends and Earn More</Text>
              <View style={styles.SocialIcon}>
                <Facebook />
                <Twitter style={styles.MH10} />
                <Whatsapp />
                <Email style={styles.MH10} />
              </View>
              <Button title={'INVITE YOUR FRIENDS AND EARN!'}
                onPress={onShare}
                buttonStyle={styles.ShareButton}
                titleStyle={styles.ShareButtonText} />

              <View style={styles.InformCard}>
                <CardView style={styles.FriendInvitedCard}
                  isTouchable={true}
                  onPress={() => navigation.navigate('Friends Invited')}>
                  <Friends height={30} width={30} />
                  <Text style={styles.FriendInvitedText}>
                    {referralCode.friendsInvited}
                  </Text>
                  <Text style={styles.DetailText}>
                      Friends Invited</Text>
                </CardView>
                <CardView isTouchable={true}
                  style={styles.FriendInvitedCard}
                  onPress={() => navigation.navigate('Transactions')}>
                  <Image source={Rakeback} height={30} width={30} />
                  <Text style={styles.FriendInvitedText}>
                    {convertNumberToCommasKLC(referralCode.rackbackEarned, false, true)}
                  </Text>
                  <Text style={styles.DetailText}>
                      Rakeback Earned</Text>
                </CardView>

              </View>
            </View>
            <View style={styles.ImageContainer}>

              <ImageBackground source={require('./assets/RAF.png')}
                style={styles.Flex}
                imageStyle={{}}
                resizeMode='contain'
              >
                <View style={styles.MoreToEarnView}>
                  <Text style={styles.MoreToEarnAmount}>{'\u20B9'}{convertNumberToCommasKLC(referralCode.moreToEarn, false, true)}</Text>
                  <Text style={styles.MoreToEarnText}>More to
                      Earn</Text>
                </View>

              </ImageBackground>
            </View>

          </View>

        </>
      )}
    </>
  )
},
)
