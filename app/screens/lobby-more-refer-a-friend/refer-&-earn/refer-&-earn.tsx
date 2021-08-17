import React, { useEffect, useState } from 'react'
import { Clipboard, Linking, ScrollView, Share, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImageBackground, LoadProgress, Button, CustomImage } from '@components'
import { convertNumberToCommasKLC, Device, generateBranchObjectLink, images, RNFbsdk } from '@utils'
import { Sentry } from '@services'
import { useStores } from '@models'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { config } from '@config'

import Facebook from './assets/facebook-icon.svg'
import Whatsapp from './assets/whatsapp-icon.svg'
import Twitter from './assets/twitter-icon.svg'
import Friends from './assets/friends-icon.svg'

import { styles } from './refer-&-earn.styles'

const IMAGE_MAX_WIDTH = 500

export interface ReferAndEarnProps {
  navigation: any
}

export const ReferAndEarn: React.FunctionComponent<ReferAndEarnProps> = observer(() => {
  const store = useStores()
  const referFriendBanner = store?.AppConfigStore?.referFriendBanner
  const IMAGE_ASPECT_RATIO = (referFriendBanner?.width || Device.screenWidth) / (referFriendBanner?.height || (Device.screenWidth / 2.5))
  const IMAGE_WIDTH = Device.screenWidth < IMAGE_MAX_WIDTH ? Device.screenWidth : IMAGE_MAX_WIDTH
  const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_ASPECT_RATIO
  const navigation = useNavigation()

  const { fetchReferralCode, referralCode } = store.ReferralStore
  const [isLoading, setIsLoading] = useState(true)
  const [isCopy, setIsCopy] = useState(false)
  const referShareTitle = translate(`accountApi.referShareTitle`)
  const referShareMessage = translate(`accountApi.referShareMessage`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referLinkTitle = translate(`accountApi.referLinkTitle`)
  const referLinkDescription = translate(`accountApi.referLinkDescription`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referShareCustomMetadata = {
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referralCode,
  }
  const whatsAppShareUrl = translate(`accountApi.whatsAppShareUrl`)
  const twitterShareUrl = translate(`accountApi.twitterShareUrl`)
  const onShare = async () => {
    try {
      const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDesktopUrl`))
      await Share.share({
        message: referShareMessage.replace('__LINK__', branchObjectLink.url),
        title: referShareTitle
      })
    } catch (error) {
      Sentry.log(`Share my app using refer and earn button: ${error}`)
    }
  }
  const onFacebookShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDesktopUrl`))
    const shareLinkContent = {
      contentType: 'link',
      contentUrl: branchObjectLink.url,
      quote: referShareMessage.replace('__LINK__', branchObjectLink.url),
    }
    RNFbsdk.ShareDialog.canShow(shareLinkContent).then((canShow) => {
      if (canShow) {
        RNFbsdk.ShareDialog.show(shareLinkContent)
      }
    })
  }
  const onWhatsAppShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDesktopUrl`))
    const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', branchObjectLink.url)
    Linking.canOpenURL(finalWhatsAppUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalWhatsAppUrl)
      }
    })
  }
  const onTwitterShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`accountApi.branchShareReferFeature`), translate(`accountApi.branchShareReferGenericChannel`), translate(`accountApi.branchShareReferCampaign`), translate(`accountApi.branchShareReferDesktopUrl`))
    const twitterParameters = []
    twitterParameters.push('text=' + encodeURI(referShareMessage.replace('__LINK__', branchObjectLink.url)))
    const finalTwitterUrl = twitterShareUrl + twitterParameters.join('&')
    Linking.canOpenURL(finalTwitterUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalTwitterUrl)
      }
    })
  }
  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchReferralCode('ReferAndEarn')
      setIsLoading(false)
    })()
  }, [])

  return (
    <>
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          <ScrollView style={styles.Container}>
            {referFriendBanner?.imageUri &&
              <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => navigation.navigate('How It Works?')} >
                <CustomImageBackground
                  style={{
                    width: IMAGE_WIDTH,
                    height: IMAGE_HEIGHT,
                    justifyContent: 'flex-end',
                  }}
                  resizeMode={'contain'}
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
                  await Clipboard.setString(referralCode.referralCode)
                  setIsCopy(true)
                }}
              >
                <Text style={styles.ReferCode}>{referralCode.referralCode}</Text>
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
                  <CustomImage source={images['image_total_winnings']} style={styles.RakeBack} />
                  <Text style={styles.FriendInvitedText}>
                    {convertNumberToCommasKLC(referralCode.rackBackEarned, true, false)}
                  </Text>
                  <Text style={styles.DetailText}>
                      Bonus Earned</Text>
                </CardView>
                <CardView style={styles.FriendInvitedCard}
                  isTouchable={true}
                  onPress={() => navigation.navigate('Friends Invited')}>
                  <CustomImage source={images['image_total_winnings']} style={styles.RakeBack} />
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
