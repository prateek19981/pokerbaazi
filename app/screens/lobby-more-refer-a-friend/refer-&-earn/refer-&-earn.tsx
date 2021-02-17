import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FlatList,
  Share,
  Text,
  TouchableOpacity,
  View,
  Clipboard,
  Linking,
  Alert,
} from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { styles } from './refer-&-earn.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import {
  convertNumberToCommasKLC,
  createBranchDeeplink,
  createBranchUniversalObject,
  generateBranchObjectLink,
  shareBranch,
  Device,
  images,
} from '@utils'
import { useStores } from '@models'
import { useNavigation, useIsFocused, Link } from '@react-navigation/native'
import { colors, fonts } from '@theme'
import { Button } from 'react-native-elements'
import Facebook from './assets/facebook-icon.svg'
import Whatsapp from './assets/whatsapp-icon.svg'
import Email from './assets/email-icon.svg'
import Twitter from './assets/twitter-icon.svg'
import Friends from './assets/friends-icon.svg'
import { CustomImage } from '../../../components/custom-image/custom-image'
import { translate } from '../../../i18n'

const Rakeback = images['image_total_winnings']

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
  const referShareTitle = translate(`accountApi.referShareTitle`)
  const referShareMessage = translate(`accountApi.referShareMessage`).replace('__REFERRALCODE__', referralCode.referalCode)
  const referLinkTitle = translate(`accountApi.referLinkTitle`)
  const referLinkDescription = translate(`accountApi.referLinkDescription`).replace('__REFERRALCODE__', referralCode.referalCode)
  const referShareCustomMetadata = {
    // eslint-disable-next-line @typescript-eslint/camelcase
    redirection_type: 'SCREEN',
    // eslint-disable-next-line @typescript-eslint/camelcase
    redirection_url: 'GuestRegisterInvite',
    // eslint-disable-next-line @typescript-eslint/camelcase
    sign_up_code: referralCode.referalCode,
  }
  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
      // const result = await shareBranch(branchObjectLink.branchUniversalObject, referShareTitle, referShareMessage.replace('__LINK__', branchObjectLink.url))
      // console.log(result.channel, result.completed, result.error)
      const result = await Share.share({
        message:
            `${referShareMessage.replace('__LINK__', branchObjectLink.url)}`,
      })
      const result1 = await Share.share({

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

  }, [])

  const FacebookURL = `https://www.facebook.com/sharer/sharer.php?q=${encodeURI(referShareMessage)}`
  const TwitterApp = `twitter://post?message=${referShareMessage}`
  const WhatsappURL = `whatsapp://send?text=${referShareMessage}`
  const FacebookApp = `fb://page/PAGE_ID`
  const TwitterURL = `https://twitter.com/?lang=en`
  // const downLink =

  const HandlePress = async (link) => {
    // Checking if the link is supported for links with custom URL scheme.
    const supported = await Linking.canOpenURL(link)

    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(link)
    } else {
      if (link === TwitterApp) {
        await Linking.openURL(TwitterURL)
      }

      // console.log(`Don't know how to open this URL: ${link}`)
    }
  }

  const [facebookShareURL, setFacebookShareURL] = useState(
    'https://www.pokerbaazi.com/',
  )
  const [postContent, setPostContent] = useState(
      `${referShareMessage}`,
  )

  const postOnFacebook = async () => {
    const facebookParameters = []
    if (facebookShareURL)
      facebookParameters.push('u=' + encodeURI(facebookShareURL))
    if (postContent)
      facebookParameters.push('quote=' + encodeURI(postContent))

    const supported = await Linking.canOpenURL(FacebookApp)
    if (supported) {
      const url = FacebookApp
      Linking.openURL(url)
        .then((data) => {
          // console.log('Facebook Opened')
        })
        .catch(() => {
          // console.log('Something went wrong')
        })
    } else {
      const url =
          'https://www.facebook.com/sharer/sharer.php?' +
          facebookParameters.join('&')

      Linking.openURL(url)
        .then((data) => {
          // console.log('Facebook Opened')
        })
        .catch(() => {
          // console.log('Something went wrong')
        })
    }

  }

  // const HandleFacebook = () => {
  //   Linking.canOpenURL('fb-messenger://').then(supported => {
  //     if (!supported) {
  //       console.log('Can\'t handle url: ' + "fb-messenger://user-thread/" + "facebook id")
  //     } else {
  //       Linking.openURL("fb-messenger://user-thread/" + "facebook id")
  //     }
  //   }).catch(err => console.log(err))
  //
  // }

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
                <TouchableOpacity onPress={postOnFacebook}>
                  <Facebook height={25} width={25} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.MH10} onPress={HandlePress.bind(null, TwitterURL)}>
                  <Twitter height={25} width={25} />
                </TouchableOpacity>
                <TouchableOpacity onPress={HandlePress.bind(null, WhatsappURL)}>
                  <Whatsapp height={25} width={25} />
                </TouchableOpacity>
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
                  <CustomImage source={Rakeback} style={styles.Rakeback} />
                  <Text style={styles.FriendInvitedText}>
                    {convertNumberToCommasKLC(referralCode.rackbackEarned, false, true)}
                  </Text>
                  <Text style={styles.DetailText}>
                      Rakeback Earned</Text>
                </CardView>

              </View>
            </View>
            <View style={styles.ImageContainer}>

              <CustomImageBackground
                source={images['image_raf']}
                style={styles.Flex}
                resizeMode={'contain'}
              >
                <View style={styles.MoreToEarnView}>
                  <Text style={styles.MoreToEarnAmount}>{'\u20B9'}{convertNumberToCommasKLC(referralCode.moreToEarn, false, true)}</Text>
                  <Text style={styles.MoreToEarnText}>More to
                      Earn</Text>
                </View>

              </CustomImageBackground>
            </View>

          </View>

        </>
      )}
    </>
  )
},
)
