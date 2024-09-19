import { getImage } from '@assets'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './limit-approval-modal.style'

interface ILimitApprovalModal {
  isVisible: boolean
  onModalHide: FunctionType
}
const LimitApprovalModal: React.FunctionComponent<ILimitApprovalModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide } = props

  return (
    <SwipeModal
      tag={'DepositLimitApprovalModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage style={styles.DeclarationIcon} source={getImage('declaration_icon')} />
          <CustomText style={styles.InfoTitle}>Deposit Limit Approval</CustomText>
        </CustomView>
        <CustomView style={styles.InfoBody}>
          <CustomText style={styles.InfoSubTitle}>What is Deposit Limit Approval?</CustomText>

          <CustomText style={styles.InfoDescription}>Deposit limit approval is needed when you request for a deposit limit higher than what is auto approved for your account.</CustomText>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default LimitApprovalModal
