import React from 'react'
import { Linking, Text, TouchableOpacity, View } from 'react-native'
import { ShareDialog } from 'react-native-fbsdk-next'

import { CustomSvg, Device, generateBranchObjectLink, images } from '@utils'
import { Button, CustomImage, ProgressBar } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors, Icon } from '@theme'
import { config } from '@config'

import Facebook from '../status-benefits/assets/facebook.svg'
import Whatsapp from '../status-benefits/assets/whatsapp.svg'
import Twitter from '../status-benefits/assets/twitter.svg'

import { styles } from './congratulations-screen.styles'

export const CongratulationsScreen: React.FunctionComponent = () => {

  const store = useStores()
  const { referralCode } = store.ReferralStore

  const referShareMessage = translate(`inviteAndEarn.referShareMessageMoreOption`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace('__REFERRAL_CODE__', referralCode.referralCode)
  const referShareCustomMetadata = {
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referralCode,
  }
  const whatsAppShareUrl = translate(`inviteAndEarn.whatsAppShareUrl`)
  const twitterShareUrl = translate(`inviteAndEarn.twitterShareUrl`)

  const onFacebookShare = async () => {
    const branchObjectLink: any = await generateBranchObjectLink(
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
    const branchObjectLink: any = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`inviteAndEarn.branchShareReferFeature`), translate(`inviteAndEarn.branchShareReferGenericChannel`), translate(`inviteAndEarn.branchShareReferCampaign`), translate(`inviteAndEarn.branchShareReferDesktopUrl`))
    const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', branchObjectLink.url)
    Linking.canOpenURL(finalWhatsAppUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalWhatsAppUrl)
      }
    })
  }

  const onTwitterShare = async () => {
    const branchObjectLink: any = await generateBranchObjectLink(referLinkTitle, referLinkDescription, referShareCustomMetadata, translate(`inviteAndEarn.branchShareReferFeature`), translate(`inviteAndEarn.branchShareReferGenericChannel`), translate(`inviteAndEarn.branchShareReferCampaign`), translate(`inviteAndEarn.branchShareReferDesktopUrl`))
    const twitterParameters = []
    twitterParameters.push('text=' + encodeURI(referShareMessage.replace('__LINK__', branchObjectLink.url)))
    const finalTwitterUrl = twitterShareUrl + twitterParameters.join('&')
    Linking.canOpenURL(finalTwitterUrl).then((supported) => {
      if (supported) {
        Linking.openURL(finalTwitterUrl)
      }
    })
  }

  return (
    <View style={styles.Container}>
      <CustomSvg.Svg height='100%' width='100%' style={styles.ContainerGradient}>
        <CustomSvg.Defs>
          <CustomSvg.RadialGradient
            id='grad'
            cx='50%'
            cy='50%'
            rx='130%'
            ry='130%'
            fx='50%'
            fy='50%'
            gradientUnits='userSpaceOnUse'
          >
            <CustomSvg.Stop offset='0%' stopColor='#041B67' stopOpacity='1' />
            <CustomSvg.Stop offset='100%' stopColor='#841143' stopOpacity='1' />
          </CustomSvg.RadialGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect
          x='0'
          y='0'
          width='100%'
          height='100%'
          fill='url(#grad)'
        />
      </CustomSvg.Svg>
      <View style={styles.ProgressBarContainer}>
        <ProgressBar style={styles.LevelProgress}
          width={Device.windowWidth * 0.85}
          progressStyle={styles.ProgressBar}
          progress={60} />
      </View>
      <View style={styles.CrossIconContainer}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => {}}>
          <Icon name={'header-cross'} size={22} color={colors.palette.gray62} />
        </TouchableOpacity>
      </View>
      <View style={styles.CongratulationsImageContainer}>
        <CustomImage source={images['image_congratulations_reward_image']} style={styles.CongratulationsImage} />
      </View>
      <View style={styles.CongratulationsDetailsContainer}>
        <Text style={styles.HeadingText1}>Weekly Target Achieved</Text>
        <Text style={styles.HeadingText2}>COMMISSION BALANCE EARNED THIS WEEK</Text>
        <View style={styles.RewardsPointsContainer}>
          <CustomImage source={images['image_commission_balance_reward_icon']}
            style={styles.DiamondIcon} />
          <Text style={styles.RewardsPointValue}>250</Text>
        </View>
        <View style={styles.ShareContainer}>
          <View style={styles.ShareTextContainer}>
            <Text style={styles.ShareText}>Share with Your Friends</Text>
          </View>
          <View style={styles.SocialIconContainer}>
            <View style={styles.SocialIcons}>
              <TouchableOpacity onPress={onFacebookShare}>
                <Facebook width={33} height={33}/>
              </TouchableOpacity>
              <TouchableOpacity style={styles.MH5} onPress={onWhatsAppShare}>
                <Whatsapp width={33} height={33}/>
              </TouchableOpacity>
              <TouchableOpacity onPress={onTwitterShare}>
                <Twitter width={33} height={33}/>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.ContinueButtonContainer}>
        <Button
          title={'Continue Earning'}
          titleStyle={styles.ContinueButtonTitle}
          buttonStyle={styles.ContinueButton}
          containerStyle={styles.ContinueButtonContentContainer}
          onPress={() => {}}
        />
      </View>
    </View>
  )
}
