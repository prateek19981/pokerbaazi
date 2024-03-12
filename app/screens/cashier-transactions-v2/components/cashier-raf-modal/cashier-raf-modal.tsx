import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from '../../cashier-transactions.styles'
import InviteIcon from '../../assets/invite.svg'

export interface CashierRafModalProps {
  visible: boolean
  onClose: any
}

export const CashierRafModal: React.FunctionComponent<CashierRafModalProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { visible, onClose } = props
  const navigation = useNavigation()

  const onModalClose = () => {
    onClose(false)
  }
  return (
    <SwipeModal
      tag={'CashierTransactionsRAFModal'}
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onModalClosing={onModalClose}
      onModalHide={onModalClose}
      onBackdropPress={onModalClose}
    >
      <View style={styles.ModalContainer}>
        <View style={styles.DragButton} />
        <View style={styles.ContentContainer}>
          <InviteIcon />
          <View style={styles.TextContainer}>
            <CustomText style={styles.ModalText1}>
              Refer.Reward.Repeat
            </CustomText>
            <CustomText style={styles.ModalText2}>Earn up to 1 LAC{'\n'}withdrawable cash{'\n'}per friend!</CustomText>
          </View>
        </View>
        <CustomTouchableOpacity style={styles.InviteButton} onPress={() => navigation.navigate('Referral')}>
          <CustomText style={styles.InviteText}>INVITE NOW</CustomText>
        </CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
}
