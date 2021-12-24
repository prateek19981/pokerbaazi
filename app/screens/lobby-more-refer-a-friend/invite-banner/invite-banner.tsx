import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Linking, Text, TouchableOpacity, View } from 'react-native'
import { makeStyles } from './invite-banner.styles'
import { CustomImage, CustomTouchableButton, Switch } from '@components'
import { Device, generateBranchObjectLink, images, trackEventCleverTap } from '@utils'
import Clipboard from '@react-native-community/clipboard'
import { useStores } from '@models'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { config } from '@config'
import Share from 'react-native-share'
import { Sentry } from '@services'
import { base64WhatsappHindi, base64Whatsapp } from '../assets'
import { InviteBannerProps } from './invite-banner.props'
import { TRANSACTION_HIT_SLOP } from '@constants'
import { onShare } from '../components/share/share'
import { useTheme } from '@theme'

export const InviteBanner: React.FunctionComponent<InviteBannerProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { referralCode, updateShareTextInHindi, shareTextInHindi } = store.ReferralStore
  const [isCopy, setIsCopy] = useState(false)
  const referShareMessage = translate(
    shareTextInHindi ? 'inviteAndEarn.referShareMessageHindiWhatsApp' : `inviteAndEarn.referShareMessageWhatsApp`,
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
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referralCode,
  }

  const onMoreOptionShare = () => {
    trackEventCleverTap(
      translate('trackingEventNames.rafInviteAndEarn'),
      store.AuthStore.userNickname,
      store.AuthStore.userId,
    )
    onShare(store)
  }

  const shareOnAndroidDevice = shareOptions => {
    Share.shareSingle(shareOptions)
      .then(res => res)
      .catch(error => {
        error && Sentry.log(`Share my app using refer and earn button: ${error}`)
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
    trackEventCleverTap(
      translate('trackingEventNames.rafWhatsapp'),
      store.AuthStore.userNickname,
      store.AuthStore.userId,
    )
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate(`inviteAndEarn.branchShareReferFeature`),
      translate(`inviteAndEarn.branchShareReferGenericChannel`),
      translate(`inviteAndEarn.branchShareReferCampaign`),
      translate(`inviteAndEarn.branchShareReferDesktopUrl`),
    )

    const imageUrl = shareTextInHindi ? base64WhatsappHindi : base64Whatsapp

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
    trackEventCleverTap(
      translate('trackingEventNames.rafCodeCopy'),
      store.AuthStore.userNickname,
      store.AuthStore.userId,
    )
    await Clipboard.setString(referralCode.referralCode)
    setIsCopy(true)
  }

  const shineAnim = useRef(new Animated.Value(-150))

  const startShineAnim = () => {
    Animated.loop(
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
      ]),
    ).start()
  }

  useEffect(() => {
    startShineAnim()
  }, [])

  return (
    <View style={styles.Container}>
      <View style={styles.InnerContainer}>
        <CustomImage source={images['image_refer_invite_banner']} style={styles.InviteBanner} resizeMode={'contain'} />
        <View style={styles.InviteInfoBlock}>
          <Text style={styles.InviteBannerBoldText}>{translate('inviteAndEarn.inviteBanner.heading')}</Text>
          <Text style={styles.InviteBannerText}>{translate('inviteAndEarn.inviteBanner.subHeadingOne')}</Text>
          <Text style={styles.InviteBannerText}>{translate('inviteAndEarn.inviteBanner.subHeadingTwo')}</Text>
          <View style={styles.HindiTextBlock}>
            <Switch
              value={shareTextInHindi}
              onValueChange={(value) => updateShareTextInHindi(value)}
              inActiveTrackColor={'grey'}
              activeTrackColor={'#19bcd4'}
              style={styles.Switch}
              thumbStyle={styles.SwitchThumb}
              hitSlop={TRANSACTION_HIT_SLOP}
            />
            <Text style={styles.HindiText}> {translate('inviteAndEarn.inviteBanner.shareInHindiText')}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        style={styles.ReferCodeContainer}
        onPress={onCopyCode}
      >
        <Text style={styles.ReferCode}>{referralCode.referralCode}</Text>
        <View style={styles.RowCentered}>
          <CustomImage source={images['image_code_copy']} style={styles.CodeCopyImage} />
          <Text style={styles.CodeCopyText}>{isCopy ? 'COPIED' : 'COPY CODE'}</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.ButtonBlock}>
        <CustomTouchableButton viewStyle={styles.MoreOptionButton} onPress={onMoreOptionShare}>
          <CustomImage source={images['image_share_icon']} style={styles.ShareIcon} />
          <Text style={styles.ButtonText}>{translate('inviteAndEarn.inviteBanner.moreOptionsButton')}</Text>
        </CustomTouchableButton>

        <CustomTouchableButton viewStyle={styles.WhatsAppButton} onPress={onWhatsAppShare}>
          <CustomImage source={images['image_whatsapp_white']} style={styles.WhatsappIcon} />
          <Text style={styles.ButtonText}>{translate('inviteAndEarn.inviteBanner.whatsappButton')}</Text>
          <Animated.View
            style={[styles.ShineAnimation, { transform: [{ translateX: shineAnim.current }, { rotate: '20deg' }] }]}
          />
        </CustomTouchableButton>
      </View>
    </View>
  )
})

export default InviteBanner
