import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Linking, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import Share from 'react-native-share'
import Clipboard from '@react-native-community/clipboard'
import { useIsFocused } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableButton, CustomTouchableOpacity, Switch } from '@components'
import { Device, generateBranchObjectLink, images, TRACK_EVENTS, trackEventCleverTap, trackCustomEventFirebase, REDIRECTION_TYPE } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { ErrorHandler } from '@services'
import { TRANSACTION_HIT_SLOP } from '@constants'
import { useTheme } from '@theme'

import { base64WhatsappHindi, base64Whatsapp } from '../assets'
import { onShare } from '../components/share/share'

import { InviteBannerProps } from './invite-banner.props'
import { makeStyles } from './invite-banner.styles'
import { AppLanguage } from '../../../models/app-state'

export const InviteBanner: React.FunctionComponent<InviteBannerProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const isFocused = useIsFocused()
  const styles = makeStyles(colors, isDark)
  const { referralCode } = store.ReferralStore
  const [isCopy, setIsCopy] = useState(false)
  const referShareMessage = translate(
    store.AppStateStore.appLanguage === AppLanguage.HINDI ? 'inviteAndEarn.referShareMessageHindiWhatsApp' : `inviteAndEarn.referShareMessageWhatsApp`,
  )
    .replace('__REFERRAL_CODE__', referralCode.referralCode)
    .replace('__REFERRER_NAME__', store.AuthStore.userNickname)

  const referShareTitle = translate(`inviteAndEarn.referShareTitle`)
  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace(
    '__REFERRAL_CODE__',
    referralCode.referralCode,
  )
  const referShareCustomMetadata = {
    'redirection_type': REDIRECTION_TYPE.SCREEN,
    'redirection_url': 'GuestLoginMobileNumber',
    'sign_up_code': referralCode.referralCode,
  }

  const onMoreOptionShare = () => {
    trackEventCleverTap(TRACK_EVENTS.RAF_INVITE_AND_EARN, store.AuthStore)
    onShare(store, false, translate('inviteAndEarn.inviteBanner.moreOptionsButton'), 'Invite Banner')
  }

  const shareOnAndroidDevice = shareOptions => {
    Share.shareSingle(shareOptions)
      .then(res => res)
      .catch(error => {
        error && ErrorHandler.log(`Share my app using refer and earn button: ${error}`)
      })
  }

  const shareOnIOSDevice = url => {
    const whatsAppShareUrl = translate(`inviteAndEarn.whatsAppShareUrl`)
    const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', url)
    Linking.canOpenURL(finalWhatsAppUrl).then(supported => {
      if (supported) {
        Linking.openURL(finalWhatsAppUrl)
      }
    })
  }

  const onWhatsAppShare = async () => {
    trackCustomEventFirebase(TRACK_EVENTS.SHARE, store.AuthStore,
      {
        clicked_item_text: 'Whatsapp',
        clicked_item_section: 'Invite Banner',
        referral_code: referralCode.referralCode,
      },
    )
    trackEventCleverTap(TRACK_EVENTS.RAF_WHATSAPP, store.AuthStore)
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate(`inviteAndEarn.branchShareReferFeature`),
      translate(`inviteAndEarn.branchShareReferGenericChannel`),
      translate(`inviteAndEarn.branchShareReferCampaign`),
      translate(`inviteAndEarn.branchShareReferDesktopUrl`),
    )

    const imageUrl = store.AppStateStore.appLanguage === AppLanguage.HINDI ? base64WhatsappHindi : base64Whatsapp

    const shareOptions = {
      title: referShareTitle,
      message: referShareMessage.replace('__LINK__', branchObjectLink.url),
      url: imageUrl,
      social: Share.Social.WHATSAPP,
    }

    if (Device.isAndroid) {
      shareOnAndroidDevice(shareOptions)
    } else {
      shareOnIOSDevice(branchObjectLink.url)
    }
  }

  const onCopyCode = async () => {
    trackEventCleverTap(TRACK_EVENTS.RAF_CODE_COPY, store.AuthStore)
    await Clipboard.setString(referralCode.referralCode)
    setIsCopy(true)
  }

  const shineAnim = useRef(new Animated.Value(-150))

  const startShineAnim = () => {
    Animated.sequence([
      Animated.timing(shineAnim.current, {
        duration: 1000,
        toValue: Device.screenWidth / 2.25 + 50,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
      Animated.timing(shineAnim.current, {
        duration: 1000,
        toValue: -150,
        useNativeDriver: true,
        easing: Easing.ease,
      }),
    ]).start()
  }

  useEffect(() => {
    if (isFocused) {
      startShineAnim()
    }
  }, [isFocused])

  const onLanguageChange = () => {
    store.AppStateStore.toggleAppLanguage()
  }

  return (
    <View style={styles.Container}>
      <View style={styles.InnerContainer}>
        <CustomImage source={images['image_refer_invite_banner']} style={styles.InviteBanner} resizeMode={'contain'} />
        <View style={styles.InviteInfoBlock}>
          <CustomText style={styles.InviteBannerBoldText}>{translate('inviteAndEarn.inviteBanner.heading')}</CustomText>
          <CustomText style={styles.InviteBannerText}>{translate('inviteAndEarn.inviteBanner.subHeadingOne')}</CustomText>
          <CustomText style={styles.InviteBannerText}>{translate('inviteAndEarn.inviteBanner.subHeadingTwo')}</CustomText>
          <CustomTouchableOpacity style={styles.HindiTextBlock} onPress={onLanguageChange}>
            <Switch
              value={store.AppStateStore.appLanguage === AppLanguage.HINDI}
              inActiveTrackColor={'grey'}
              activeTrackColor={'#19bcd4'}
              style={styles.Switch}
              thumbStyle={styles.SwitchThumb}
              hitSlop={TRANSACTION_HIT_SLOP}
              onToggle={onLanguageChange}
            />
            <CustomText style={styles.HindiText}> {translate('inviteAndEarn.inviteBanner.shareInHindiText')}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
      <CustomTouchableOpacity style={styles.ReferCodeContainer} onPress={onCopyCode}>
        <CustomText style={styles.ReferCode}>{referralCode.referralCode}</CustomText>
        <View style={styles.RowCentered}>
          <CustomImage source={images['image_code_copy']} style={styles.CodeCopyImage} />
          <CustomText style={styles.CodeCopyText}>{isCopy ? 'COPIED' : 'COPY CODE'}</CustomText>
        </View>
      </CustomTouchableOpacity>
      <View style={styles.ButtonBlock}>
        <CustomTouchableButton viewStyle={styles.MoreOptionButton} onPress={onMoreOptionShare}>
          <CustomImage source={images['image_share_icon']} style={styles.ShareIcon} />
          <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.inviteBanner.moreOptionsButton')}</CustomText>
        </CustomTouchableButton>

        <CustomTouchableButton viewStyle={styles.WhatsAppButton} onPress={onWhatsAppShare}>
          <CustomImage source={images['image_whatsapp_white']} style={styles.WhatsappIcon} />
          <CustomText style={styles.ButtonText}>{translate('inviteAndEarn.inviteBanner.whatsappButton')}</CustomText>
          <Animated.View
            style={[styles.ShineAnimation, { transform: [{ translateX: shineAnim.current }, { rotate: '20deg' }] }]}
          />
        </CustomTouchableButton>
      </View>
    </View>
  )
})

export default InviteBanner
