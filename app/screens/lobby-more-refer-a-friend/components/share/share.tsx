import { useStores } from '@models'
import { Sentry } from '@services'
import { translate } from '@translate'
import { generateBranchObjectLink, trackCustomEventFB } from '@utils'
import { StoreProps } from 'app/screens/lobby-rewards/components'
import Share from 'react-native-share'

export const onShare = async (store: any, trackEvent = false) => {
  const { referralCode, shareTextInHindi } = store.ReferralStore

  const referShareTitle = translate(`accountApi.referShareTitle`)
  const referShareMessage = translate(
    shareTextInHindi ? 'accountApi.referShareMessageHindiMoreOption' : `accountApi.referShareMessageMoreOption`,
  )
    .replace('__REFERRAL_CODE__', referralCode.referralCode)
    .replace('__REFERRER_NAME__', store.AuthStore.userNickname)

  const referLinkTitle = translate(`accountApi.referLinkTitle`)
  const referLinkDescription = translate(`accountApi.referLinkDescription`).replace(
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
      translate(`accountApi.branchShareReferFeature`),
      translate(`accountApi.branchShareReferGenericChannel`),
      translate(`accountApi.branchShareReferCampaign`),
      translate(`accountApi.branchShareReferDesktopUrl`),
    )

    const shareOptions = {
      message: referShareMessage.replace('__LINK__', branchObjectLink.url),
      title: referShareTitle,
    }

    Share.open(shareOptions)
      .then((res) => {
        // TODO
        console.log(res)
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
