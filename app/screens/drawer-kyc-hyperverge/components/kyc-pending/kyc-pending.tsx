import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import {
  DATE_FORMAT,
  deeplinkNavigate,
  getDateDifferenceWithInputFormat,
  REDIRECTION_TYPE,
  TIME_HANDS,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-pending.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { ADDRESS_TYPE_MAP, GAME_LIST_TYPE } from '@constants'
import { getImage } from '@assets'

interface KycPendingProps {
  kycLastAttemptTime: string
}

export const KycPending: React.FunctionComponent<KycPendingProps> = observer((props) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { kycLastAttemptTime } = props
  const navigation = useNavigation()
  const { kycDocDetails, reKycDocDetails, reKycStatus, reKycCount } = store.UserStore
  const isTakingLonger = getDateDifferenceWithInputFormat(kycLastAttemptTime, null, TIME_HANDS.HOURS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) < -24
  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails
  const activeAddressType = ADDRESS_TYPE_MAP[docDetails.address.type]

  return (
    <CustomScrollView contentContainerStyle={styles.KycPending}>
      <CustomImage source={getImage('image_kyc_new_pending_icon')} style={styles.ImageStyle} />
      <CustomText style={styles.KycPendingHeaderTitle}>{`${reKycStatus ? 'Re-KYC' : 'KYC'} Under Verification!`}</CustomText>
      <CustomText style={styles.KycPendingHeaderSubTitle}>
        {isTakingLonger
          ? 'Sit tight! It\'s taking a bit longer than usual..\nOur team is working on it and will get back to you soon with a status update on your\nregistered email ID.'
          : 'Sit back & relax! Our team is verifying your documents & will share a status update on your registered email ID within 24 hrs.'}
      </CustomText>

      <CustomView style={styles.KycPendingBoxContainer}>
        <CustomView style={[styles.KycPendingBox, styles.KycPendingBoxBorder]}>
          <CustomText style={styles.KycPendingTitle}>{`${activeAddressType} under review`}</CustomText>
          <CustomView style={styles.KycPendingStatus}>
            <CustomText style={styles.KycPendingSubtitle}>{'Processing'}</CustomText>
          </CustomView>
        </CustomView>

        <CustomView style={[styles.KycPendingBox, styles.KycPendingBoxBorder]}>
          <CustomText style={styles.KycPendingTitle}>{'PAN under review'}</CustomText>
          <CustomView style={styles.KycPendingStatus}>
            <CustomText style={styles.KycPendingSubtitle}>{'Processing'}</CustomText>
          </CustomView>
        </CustomView>

        <CustomView style={styles.KycPendingBox}>
          <CustomText style={styles.KycPendingTitle}>{'Selfie under review'}</CustomText>
          <CustomView style={styles.KycPendingStatus}>
            <CustomText style={styles.KycPendingSubtitle}>{'Processing'}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>

      <CustomTouchableOpacity
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.KYC_PLAY_CASH_GAME_CLICKED, store?.AuthStore, {
            kyc_type: reKycStatus ? 'rekyc' : 'new',
            rekyc_count: reKycCount
          })
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
        }}
        style={styles.ProceedButton}
      >
        <CustomText style={styles.ProceedButtonText}>{'Meanwhile, Go To Cash Games'}</CustomText>
        <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
      </CustomTouchableOpacity>
      <CustomTouchableOpacity onPress={() => deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })} style={styles.ContactButton}>
        <CustomText style={styles.ContactButtonText}>{'Contact Us'}</CustomText>
      </CustomTouchableOpacity>
    </CustomScrollView>
  )
})
