import { Linking } from 'react-native'
import Share from 'react-native-share'
import { Logger } from '@services'
import { Device, REDIRECTION_TYPE, TRACK_EVENTS, generateBranchObjectLink, trackCustomEventFB, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { SHARE_FROM, WHATSAPP_INSTALLED_STATUS } from '@constants'

import { translate } from '@translate'
import { useEffect } from 'react'

/**
 * @param store - root store reference.
 * @param shareMessage - message to share.
 * @param trackEvent - should log fb event if whatsapp selected on share.
 * @param shareFrom - data point for firebase event share.
 */
const onShareRAF = async (store: any, shareMessage: string, trackEvent = false, shareFrom = SHARE_FROM.FOOTER_BUTTONS ) => {
  const { referralCode } = store.ReferralStore
  const referShareMessage = shareMessage
  const referShareTitle =  translate('inviteAndEarn.referShareTitle')
  const referLinkTitle =  translate('inviteAndEarn.referLinkTitle')
  const referLinkDescription =  translate('inviteAndEarn.referLinkDescription')

  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'GuestLoginMobileNumber',
    sign_up_code: referralCode.referralCode
  }

  try {
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate('inviteAndEarn.branchShareReferFeature'),
      translate('inviteAndEarn.branchShareReferGenericChannel'),
      translate('inviteAndEarn.branchShareReferCampaign'),
      translate('inviteAndEarn.branchShareReferDesktopUrl')
    )

    const shareOptions = {
      message: referShareMessage.replace('__LINK__', branchObjectLink.url),
      title: referShareTitle
    }

    trackCustomEventFirebase(TRACK_EVENTS.SHARE, store.AuthStore,
      {
        clicked_item_text: shareFrom,
        clicked_item_section: 'Refer a Friend',
        referral_code: referralCode.referralCode
      }
    )

    Share.open(shareOptions)
      .then((res) => {
        if (trackEvent && res.success && res.message.toLowerCase().includes('whatsapp')) {
          trackCustomEventFB(TRACK_EVENTS.RAF_WHATSAPP, store.AuthStore)
        }
      })
      .catch((error) => {
        Logger.error(`Share my app using refer and earn button: ${error}`, error)
      })
  } catch (error) {
    Logger.error(`Share my app using refer and earn button: ${error}`, error)
  }
}

/**
 * @param store - root store reference
 * @param shareMessage - message to share
 * @param rafShareImage - **base64** of image to share to whatsapp (works on android only)
 * @param contactNumber - registered whatsapp number ( international format without +,(,),-  )
 */
const onWhatsAppShareRAF = async (store: any, shareMessage: string, rafShareImage: string, contactNumber: string|null) => {
  try {
    const { referralCode } = store.ReferralStore
    const referShareMessage = shareMessage
    const referShareTitle = translate('inviteAndEarn.referShareTitle')
    const referLinkTitle =  translate('inviteAndEarn.referLinkTitle')
    const referLinkDescription = translate('inviteAndEarn.referLinkDescription')

    const referShareCustomMetadata = {
      redirection_type: REDIRECTION_TYPE.SCREEN,
      redirection_url: 'GuestLoginMobileNumber',
      sign_up_code: referralCode.referralCode
    }

    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate('inviteAndEarn.branchShareReferFeature'),
      translate('inviteAndEarn.branchShareReferGenericChannel'),
      translate('inviteAndEarn.branchShareReferCampaign'),
      translate('inviteAndEarn.branchShareReferDesktopUrl')
    )

    const shareOptions = {
      title: referShareTitle,
      message: referShareMessage.replace('__LINK__', branchObjectLink.url),
      url: rafShareImage,
      social: Share.Social.WHATSAPP
    }

    /** share on whatsapp android */
    const shareOnAndroidDevice = (shareOptions) => {
      if (contactNumber) shareOptions.whatsAppNumber = contactNumber
      Share.shareSingle(shareOptions)
        .then((res) => res)
        .catch((error) => {
          error && Logger.error(`Share my app using refer and earn button: ${error}`, error)
        })
    }

    /** share on whatsapp ios */
    const shareOnIOSDevice = (url) => {
      const whatsAppShareUrl = contactNumber
        ? translate('inviteAndEarn.whatsAppShareUrlForChat').replace('__NUMBER__', contactNumber)
        : translate('inviteAndEarn.whatsAppShareUrl')
      const finalWhatsAppUrl = whatsAppShareUrl + referShareMessage.replace('__LINK__', url)
      Linking.canOpenURL(finalWhatsAppUrl).then((supported) => {
        if (supported) {
          Linking.openURL(finalWhatsAppUrl)
        }
      })
    }

    if (Device.isAndroid) {
      shareOnAndroidDevice(shareOptions)
    } else {
      shareOnIOSDevice(branchObjectLink.url)
    }
  } catch (e) {
    console.log('error in sharing', JSON.stringify(e))
  }
}

export const useShare = () => {
  const store = useStores()
  const { referralCode, whatsappInstalledStatus } = store.ReferralStore
  const isWhatsappInstalled = whatsappInstalledStatus === WHATSAPP_INSTALLED_STATUS.INSTALLED

  const getReferralCode = async () => {
    await store.ReferralStore.fetchReferralCode()
  }

  useEffect(() => {
    !referralCode?.referralCode && getReferralCode()
  }, [referralCode?.referralCode])

  useEffect(() => {
    if (store.ReferralStore.whatsappInstalledStatus === WHATSAPP_INSTALLED_STATUS.NOT_CHECKED) {
      store.ReferralStore.checkIsWhatsappInstalled()
    }
  }, [whatsappInstalledStatus])

  return {
    isWhatsappInstalled,
    referralCode,
    onShare: onShareRAF,
    onWhatsAppShare: onWhatsAppShareRAF
  }
}
