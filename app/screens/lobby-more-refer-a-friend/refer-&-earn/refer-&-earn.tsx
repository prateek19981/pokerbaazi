import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  FlatList,
  Share,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Clipboard,
  Linking,
  Alert,
  ImageBackground,
} from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { styles } from './refer-&-earn.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import {
  convertNumberToCommasKLC,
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
import { ShareDialog } from 'react-native-fbsdk-next'
import { Sentry } from '@services'
import FastImage from 'react-native-fast-image'

const Rakeback = images['image_total_winnings']
const referralImage = images['image_raf']
const IMAGE_MAX_WIDTH = 500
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
  const referFriendBanner = store?.AppConfigStore?.referFriendBanner?.mastHead
  const IMAGE_ASPECT_RATIO = (referFriendBanner?.width || Device.screenWidth) / (referFriendBanner?.height || (Device.screenWidth / 2.5))
  const IMAGE_WIDTH = Device.screenWidth < IMAGE_MAX_WIDTH ? Device.screenWidth : IMAGE_MAX_WIDTH
  const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_ASPECT_RATIO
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
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referalCode,
  }
  const whatsAppShareUrl = translate(`accountApi.whatsAppShareUrl`)
  const twitterShareUrl = translate(`accountApi.twitterShareUrl`)
  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
      // const result = await shareBranch(branchObjectLink.branchUniversalObject, referShareTitle, referShareMessage.replace('__LINK__', branchObjectLink.url))
      const result = await Share.share({
        message: referShareMessage.replace('__LINK__', branchObjectLink.url),
        title: referShareTitle
      })
    } catch (error) {
      Sentry.log(JSON.stringify({ error }))
      // console.error(error.message)
    }
  }
  const onFacebookShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
    const shareLinkContent = {
      contentType: 'link',
      contentUrl: branchObjectLink.url,
      quote: referShareMessage.replace('__LINK__', branchObjectLink.url),
    }
    ShareDialog.canShow(shareLinkContent).then((canShow) => {
      if (canShow) {
        ShareDialog.show(shareLinkContent)
      }
    })
  }
  const onWhatsAppShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
    const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', branchObjectLink.url)
    Linking.canOpenURL(finalWhatsAppUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalWhatsAppUrl)
      }
    })
  }
  const onTwitterShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDeskptopUrl`))
    const twitterParameters = []
    // twitterParameters.push('url=' + encodeURI(branchObjectLink.url))
    twitterParameters.push('text=' + encodeURI(referShareMessage.replace('__LINK__', branchObjectLink.url)))
    const finalTwitterUrl = twitterShareUrl + twitterParameters.join('&')
    Linking.canOpenURL(finalTwitterUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalTwitterUrl)
      }
    })
  }
  useEffect(() => {
    if (isFocused) {
      fetchReferralCode('ReferAndEarn')
    }
  }, [])

  return (
    <>
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          <ScrollView style={styles.Container}>
            {referFriendBanner?.imageUri &&
              <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('How It Works?')} >
                <CustomImageBackground
                  style={{
                    width: IMAGE_WIDTH,
                    height: IMAGE_HEIGHT,
                    justifyContent: 'flex-end',
                  }}
                  resizeMode={FastImage.resizeMode.contain}
                  source={{ uri: referFriendBanner?.imageUri }}
                >
                  <Text style={styles.WorkingText}>*How it works ?</Text>
                </CustomImageBackground>
              </TouchableOpacity>
            }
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

              <Text style={styles.ShareInfo}>Share This <Text style={[styles.ShareInfo, { fontFamily: fonts.bold },
              ]}>Referral
                  Code </Text>
                  With Your
                  Friends and Earn More</Text>
              <View style={styles.SocialIcon}>
                <TouchableOpacity onPress={onFacebookShare}>
                  <Facebook height={25} width={25} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.MH10} onPress={onTwitterShare}>
                  <Twitter height={25} width={25} />
                </TouchableOpacity>
                <TouchableOpacity onPress={onWhatsAppShare}>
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
                  <Friends height={24} width={24} />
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
                    {convertNumberToCommasKLC(referralCode.rackbackEarned, true, false)}
                  </Text>
                  <Text style={styles.DetailText}>
                      Bonus Earned</Text>
                </CardView>
                <CardView style={styles.FriendInvitedCard}
                  isTouchable={true}
                  onPress={() => navigation.navigate('Friends Invited')}>
                  <CustomImage source={Rakeback} style={styles.Rakeback} />
                  <Text style={styles.FriendInvitedText}>
                    {convertNumberToCommasKLC(referralCode.moreToEarn, true, false)}
                  </Text>
                  <Text style={styles.DetailText}>
                    Bonus Left</Text>
                </CardView>
              </View>
            </View>
          </ScrollView>
        </>
      )}
    </>
  )
},
)
