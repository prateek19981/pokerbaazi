import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from './rg-confirm-limit-changes.styles'

interface RgConfirmLimitChangesProps {
  title: string
  onModalHide: FunctionType
  onConfirm: FunctionType
  limitChangesComponent: React.ReactNode
}
export const RgConfirmLimitChanges: React.FC<RgConfirmLimitChangesProps> = (props: RgConfirmLimitChangesProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onModalHide, limitChangesComponent, onConfirm, title } = props

  const [isLoading, setIsLoading] = useState(false)

  const onConfirmChanges = async (): Promise<void> => {
    setIsLoading(true)
    await onConfirm()
    setIsLoading(false)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.HeadingContainer}>
        <CustomImage source={getImage('warning')} style={styles.WarningImage} />
        <CustomText style={styles.Heading}>{title}</CustomText>
      </CustomView>
      {limitChangesComponent}
      <CustomButton
        onPress={onConfirmChanges}
        title={'Confirm via OTP'}
        type="solid"
        style={styles.ConfirmButton}
        titleStyle={styles.ConfirmButtonText}
        isLoading={isLoading}
      />
      <CustomButton onPress={onModalHide} title={'Cancel'} type="solid" style={styles.CancelButton} titleStyle={styles.CancelButtonText} />
    </CustomView>
  )
}
