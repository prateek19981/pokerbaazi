import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './email-step-3.styles'

interface EmailStep3Props {
  onModalHide: FunctionType
}
export const EmailStep3 = (props: EmailStep3Props) => {
  const rootStore = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onModalHide } = props

  return (
    <CustomView style={styles.successView}>
      <CustomImage source={images['image_kyc_circle_tick']} style={styles.CircleTickIcon} />
      <CustomText style={styles.Heading}>{'Email ID Verified Successfully'}</CustomText>
      <CustomText style={[styles.SubHeading, styles.textAlignCenter]}>
        {'We will keep you updated with your KYC status on this email.'}
      </CustomText>
      <CustomButton
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_SUCCESS_BUTTON_CLICKED, rootStore?.AuthStore, {})
          onModalHide()
        }}
        title={'Okay'}
        type="solid"
        style={styles.OkayButton}
        titleStyle={styles.OkayButtonText}
      />
    </CustomView>
  )
}
