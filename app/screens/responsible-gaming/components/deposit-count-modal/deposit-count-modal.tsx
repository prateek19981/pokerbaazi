import { CustomButton, CustomText, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './deposit-count-modal.styles.ts'

interface IDepositCountModal {
  isVisible: boolean
  onModalHide: FunctionType
  dalyTxnNumber: string
}
const DepositCountModal: React.FunctionComponent<IDepositCountModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, dalyTxnNumber } = props

  return (
    <SwipeModal
      tag={'DepositCountModal'}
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
          <CustomView style={styles.InfoIcon}>
            <CustomText style={styles.InfoIconText}>{dalyTxnNumber}</CustomText>
          </CustomView>
          <CustomText style={styles.InfoTitle}>Deposit Count per Day</CustomText>
        </CustomView>
        <CustomView style={styles.InfoBody}>
          <CustomText style={styles.InfoSubTitle}>What is Deposit Count per Day?</CustomText>

          <CustomText style={styles.InfoDescription}>This indicates the number of deposit transactions you can make daily.</CustomText>
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}

export default DepositCountModal
