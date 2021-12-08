import { Sentry } from '@services'
import { translate } from '@translate'
import { generateBranchObjectLink, trackCustomEventFB } from '@utils'
import Share from 'react-native-share'

export const onShare = async (store: any, trackEvent = false) => {
  const { referralCode, shareTextInHindi } = store.ReferralStore

  const referShareTitle = translate(`inviteAndEarn.referShareTitle`)
  const referShareMessage = translate(
    shareTextInHindi ? 'inviteAndEarn.referShareMessageHindiMoreOption' : `inviteAndEarn.referShareMessageMoreOption`,
  )
    .replace('__REFERRAL_CODE__', referralCode.referralCode)
    .replace('__REFERRER_NAME__', store.AuthStore.userNickname)

  const referLinkTitle = translate(`inviteAndEarn.referLinkTitle`)
  const referLinkDescription = translate(`inviteAndEarn.referLinkDescription`).replace(
    '__REFERRAL_CODE__',
    referralCode.referralCode,
  )
  const referShareCustomMetadata = {
    redirection_type: 'SCREEN',
    redirection_url: 'GuestRegisterInvite',
    sign_up_code: referralCode.referralCode,
  }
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
          trackCustomEventFB(translate('rafWhatsapp'), store.AuthStore.userNickname, store.AuthStore.userId)
        }
      })
      .catch((error) => {
        Sentry.log(`Share my app using refer and earn button: ${error}`)
      })
  } catch (error) {
    Sentry.log(`Share my app using refer and earn button: ${error}`)
  }
}
