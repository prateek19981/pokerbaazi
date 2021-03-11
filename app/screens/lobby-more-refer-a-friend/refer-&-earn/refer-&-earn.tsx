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
import { ShareDialog } from 'react-native-fbsdk'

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
      console.error(error.message)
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
