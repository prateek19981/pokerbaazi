import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './otp-success.styles'

interface OtpSuccessProps {
  onModalHide: FunctionType
  placeHolders?: {
    heading: string
    subHeading?: string
  }
}
export const RgOtpSuccess: React.FC<OtpSuccessProps> = (props: OtpSuccessProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onModalHide, placeHolders } = props

  const renderSuccessContent: React.FC = () => (
    <>
      <CustomText style={styles.Heading}>{placeHolders?.heading}</CustomText>
      {!!placeHolders?.subHeading && <CustomText style={[styles.SubHeading, styles.textAlignCenter]}>
        {placeHolders?.subHeading}
      </CustomText>}
      <CustomButton
        onPress={() => {
          onModalHide()
        }}
        title={'Okay'}
        type="solid"
        style={styles.OkayButton}
        titleStyle={styles.OkayButtonText}
      />
    </>
  )

  return (
    <CustomView style={styles.successView}>
      <CustomImage source={getImage('image_rg_right_tick_icon')} style={styles.CircleTickIcon} />
      {renderSuccessContent()}
    </CustomView>
  )
}
