import { ErrorHandler } from '@services'
import { translate } from '@translate'
import { generateBranchObjectLink, REDIRECTION_TYPE, TRACK_EVENTS, trackCustomEventFB, trackCustomEventFirebase } from '@utils'
import Share from 'react-native-share'
import { AppLanguage } from '../../../../models/app-state'

export const onShare = async (store: any, trackEvent = false, text, section) => {
  const { referralCode } = store.ReferralStore

  const referShareTitle = translate(`inviteAndEarn.referShareTitle`)
  const referShareMessage = translate(
    store.AppStateStore.appLanguage === AppLanguage.HINDI ? 'inviteAndEarn.referShareMessageHindiMoreOption' : `inviteAndEarn.referShareMessageMoreOption`,
  )
    .replace('__REFERRAL_CODE__', referralCode.referralCode)
    .replace('__REFERRER_NAME__', store.AuthStore.userNickname)

  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace(
    '__REFERRAL_CODE__',
    referralCode.referralCode,
  )
  const referShareCustomMetadata = {
    redirection_type: REDIRECTION_TYPE.SCREEN,
    redirection_url: 'GuestLoginMobileNumber',
    sign_up_code: referralCode.referralCode,
  }
  trackCustomEventFirebase(TRACK_EVENTS.SHARE, store.AuthStore,
    {
      clicked_item_text: text,
      clicked_item_section: section,
      referral_code: referralCode.referralCode
    }
  )
  try {
    const branchObjectLink = await generateBranchObjectLink(
      referLinkTitle,
      referLinkDescription,
      referShareCustomMetadata,
      translate(`inviteAndEarn.branchShareReferFeature`),
      translate(`inviteAndEarn.branchShareReferGenericChannel`),
      translate(`inviteAndEarn.branchShareReferCampaign`),
      translate(`inviteAndEarn.branchShareReferDesktopUrl`),
    )

    const shareOptions = {
      message: referShareMessage.replace('__LINK__', branchObjectLink.url),
      title: referShareTitle,
    }

    Share.open(shareOptions)
      .then((res) => {
        if (trackEvent && res.success && res.message.toLowerCase().includes('whatsapp')) {
          trackCustomEventFB(TRACK_EVENTS.RAF_WHATSAPP, store.AuthStore)
        }
      })
      .catch((error) => {
        ErrorHandler.log(`Share my app using refer and earn button: ${error}`)
      })
  } catch (error) {
    ErrorHandler.log(`Share my app using refer and earn button: ${error}`)
  }
}
