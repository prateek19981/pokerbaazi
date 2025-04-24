import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './confirm-modal-body-component.styles'
import { useStores } from '@models'

interface ConfirmModalBodyComponentProps {
  title: string
  onModalHide: FunctionType
  onConfirmPressButton: FunctionType
  RefundInfoComponent: React.ReactNode
  isLoading: boolean
}
export const ConfirmModalBodyComponent: React.FC<ConfirmModalBodyComponentProps> = (
  props: ConfirmModalBodyComponentProps
) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onModalHide, RefundInfoComponent, onConfirmPressButton, title, isLoading } = props
  const store = useStores()
  const { AppStaticConfigStore: { ticketRefundConfig } } = store
  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.HeadingContainer}>
        <CustomImage source={getImage('warning')} style={styles.WarningImage} />
        <CustomText style={styles.Heading}>{title}</CustomText>
      </CustomView>
      {RefundInfoComponent}
      <CustomView style={styles.WarningMsgContainer}>
        <Icon name={'info-icon-cashier'} size={15} color={colors.palette.greyA6A} style={styles.MoreIcon} />
        <CustomText style={styles.WarningText}>{ticketRefundConfig.confirmModal.infoText}</CustomText>
      </CustomView>
      <CustomView style={styles.ModalCancelConfirmButton}>
        <CustomButton
          onPress={onModalHide}
          title={'Cancel'}
          type="solid"
          style={styles.CancelButton}
          titleStyle={styles.CancelButtonText}
        />
        <CustomButton
          onPress={onConfirmPressButton}
          title={'Confirm'}
          type="solid"
          style={styles.ConfirmButton}
          titleStyle={styles.ConfirmButtonText}
          isLoading={isLoading}
        />
      </CustomView>
    </CustomView>
  )
}
