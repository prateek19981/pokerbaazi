import React from 'react'
import { ImageBackground, Linking, View } from 'react-native'
import { ShareDialog } from 'react-native-fbsdk-next'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { DATE_FORMAT, formatDate, generateBranchObjectLink, images, REDIRECTION_TYPE } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

import Facebook from '../../assets/facebook.svg'
import Twitter from '../../assets/twitter.svg'
import Whatsapp from '../../assets/whatsapp.svg'

import { styles } from './member-ship-status-card.styles'
import { cardColorStyles } from '../../constants'

export interface MemberShipStatusCardProps {
  membershipInfo: ObjectType
}

export const MemberShipStatusCard: React.FunctionComponent<MemberShipStatusCardProps> = (props: any) => {

  const { membershipInfo } = props

  const store = useStores()
  const { referralCode } = store.ReferralStore

  const referShareMessage = translate(`inviteAndEarn.referShareMessageMoreOption`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referShareCustomMetadata = {
    'redirection_type': REDIRECTION_TYPE.SCREEN,
    'redirection_url': 'GuestLoginMobileNumber',
    'sign_up_code': referralCode.referralCode,
  }
  const whatsAppShareUrl = translate(`inviteAndEarn.whatsAppShareUrl`)
  const twitterShareUrl = translate(`inviteAndEarn.twitterShareUrl`)

  const onFacebookShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate(`inviteAndEarn.branchShareReferFeature`),
      translate(`inviteAndEarn.branchShareReferGenericChannel`),
      translate(`inviteAndEarn.branchShareReferCampaign`),
      translate(`inviteAndEarn.branchShareReferDesktopUrl`)
    )
    const shareLinkContent: any = {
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
    const branchObjectLink = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`inviteAndEarn.branchShareReferFeature`), translate(`inviteAndEarn.branchShareReferGenericChannel`), translate(`inviteAndEarn.branchShareReferCampaign`), translate(`inviteAndEarn.branchShareReferDesktopUrl`))
    const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', branchObjectLink.url)
    Linking.canOpenURL(finalWhatsAppUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalWhatsAppUrl)
      }
    })
  }

  const onTwitterShare = async () => {
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate(`inviteAndEarn.branchShareReferFeature`),
      translate(`inviteAndEarn.branchShareReferGenericChannel`),
      translate(`inviteAndEarn.branchShareReferCampaign`),
      translate(`inviteAndEarn.branchShareReferDesktopUrl`)
    )
    const twitterParameters = []
    twitterParameters.push('text=' + encodeURI(referShareMessage.replace('__LINK__', branchObjectLink.url)))
    const finalTwitterUrl = twitterShareUrl + twitterParameters.join('&')
    Linking.canOpenURL(finalTwitterUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalTwitterUrl)
      }
    })
  }

  return (<View style={styles.Container}>
    <CustomText style={styles.MemberShipStatus}>MEMBERSHIP STATUS</CustomText>
    <CustomText style={styles.MemberShipStatusInfo}>You earn benefits as per current status.</CustomText>
    <View style={styles.MemberShipStatusCardContainer}>
      <ImageBackground
        source={
          membershipInfo && membershipInfo.currentLevel
            ? { uri: membershipInfo.currentLevel.levelImage2x }
            : require('../../assets/base-card.png')}
        style={styles.MemberShipStatusBGImage}
      >
        <View style={styles.MemberShipStatusCard}>
          <View>
            <View style={styles.MemberShipStatusValidity}>
              <CustomText
                style={[
                  styles.UserMemberShipStatusText,
                  membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                    ? cardColorStyles[membershipInfo.currentLevel.levelName]
                    : {}
                ]}>
                {membershipInfo?.currentLevel?.levelName}
              </CustomText>
              <CustomText
                style={[
                  styles.MemberShipValidity,
                  membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                    ? cardColorStyles[membershipInfo.currentLevel.levelName]
                    : {}
                ]}>
                {`Valid till ${membershipInfo && membershipInfo.currentLevel && membershipInfo.currentLevel.levelExpiry ? formatDate(membershipInfo.currentLevel.levelExpiry, DATE_FORMAT.MMM_DD_YYYY) : formatDate(null, DATE_FORMAT.MMM_DD_YYYY)}`}
              </CustomText>
            </View>
            <View style={[
              styles.MemberShipSeparator,
              membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                ? { backgroundColor: cardColorStyles[membershipInfo.currentLevel.levelName].color }
                : {}
            ]} />
            <CustomText style={[
              styles.MemberName,
              membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                ? cardColorStyles[membershipInfo.currentLevel.levelName]
                : {}
            ]}>
              {membershipInfo?.name}
            </CustomText>
          </View>
          <View style={styles.MemberShipShareContainer}>
            <View style={styles.ShareTextContainer}>
              <CustomText style={[
                styles.ShareText1,
                membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                  ? cardColorStyles[membershipInfo.currentLevel.levelName]
                  : {}
              ]}>
                Share w
              </CustomText>
              <CustomText style={[
                styles.ShareText2,
                membershipInfo && membershipInfo.currentLevel && cardColorStyles[membershipInfo.currentLevel.levelName]
                  ? cardColorStyles[membershipInfo.currentLevel.levelName]
                  : {}
              ]}>
                ith Your Friends
              </CustomText>
            </View>
            <View style={styles.SocialIconContainer}>
              <View style={styles.SocialIcons}>
                <CustomTouchableOpacity onPress={onFacebookShare}>
                  <Facebook/>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity style={styles.MH5} onPress={onWhatsAppShare}>
                  <Whatsapp/>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={onTwitterShare}>
                  <Twitter/>
                </CustomTouchableOpacity>
              </View>
              <View style={styles.InvertedDiamondIconRotate}>
                <CustomImage
                  source={ membershipInfo && membershipInfo.currentLevel
                    ? { uri: membershipInfo.currentLevel.levelDiamond3x }
                    : images['image_inverted_diamond_reward_icon']}
                  style={styles.InvertedDiamondIcon}
                />
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  </View>
  )
}
