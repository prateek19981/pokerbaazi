import { CustomButton, CustomFastText, CustomImage, CustomText, CustomView } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './email-step-3.styles'
import { translate } from '@translate'
import { EMAIL_SUCCESS_MODAL_TYPE } from '@constants'
import { getImage } from '@assets'

interface EmailStep3Props {
  onModalHide: FunctionType
  successModalType?: string
}
export const EmailStep3: React.FC<EmailStep3Props> = (props: EmailStep3Props) => {
  const rootStore = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onModalHide, successModalType } = props

  const renderSuccessContent = (): React.JSX.Element => {
    if (successModalType === EMAIL_SUCCESS_MODAL_TYPE) {
      return <CustomFastText style={styles.RABEmailVerified}>{translate('raiseABug.emailVerified')}</CustomFastText>
    } else if (successModalType === 'download-statement' || successModalType === 'download-statement-email') {
      return (
        <>
          {successModalType === 'download-statement-email' && (
            <CustomText style={[styles.EmailVerified, styles.textAlignCenter]}>{'Email ID verified!'}</CustomText>
          )}
          <CustomText style={[styles.FinancialStatementText, styles.textAlignCenter]}>{'Financial Statement - FY’24-25'}</CustomText>
          <CustomText style={[styles.SuccessfullySentText, styles.textAlignCenter]}>
            {'Successfully sent on registered email ID'}
          </CustomText>
        </>
      )
    } else {
      return (
        <>
          <CustomText style={styles.Heading}>{'Email ID Verified Successfully'}</CustomText>
          <CustomText style={[styles.SubHeading, styles.textAlignCenter]}>
            {'We will keep you updated with your KYC status on this email.'}
          </CustomText>
          <CustomButton
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_SUCCESS_BUTTON_CLICKED, rootStore?.AuthStore, {
                kyc_type: rootStore?.UserStore?.reKycStatus ? 'rekyc' : 'new',
                rekyc_count: rootStore?.UserStore?.reKycCount
              })
              onModalHide()
            }}
            title={'Okay'}
            type="solid"
            style={styles.OkayButton}
            titleStyle={styles.OkayButtonText}
          />
        </>
      )
    }
  }

  return (
    <CustomView style={styles.successView}>
      <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.CircleTickIcon} />
      {renderSuccessContent()}
    </CustomView>
  )
}
