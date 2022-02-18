import * as React from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomTouchableOpacity, SwipeModal } from '@components'

import { makeStyles } from '../../cashier-transactions.styles'
import InviteIcon from '../../assets/invite.svg'
import { useTheme } from '@theme'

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
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onModalClosing={onModalClose}
    >
      <View style={styles.ModalContainer}>
        <View style={styles.DragButton} />
        <View style={styles.ContentContainer}>
          <InviteIcon />
          <View style={styles.TextContainer}>
            <Text style={styles.ModalText1}>
              Refer.Reward.Repeat
            </Text>
            <Text style={styles.ModalText2}>Earn up to 1 LAC{'\n'}withdrawable cash{'\n'}per friend!</Text>
          </View>
        </View>
        <CustomTouchableOpacity style={styles.InviteButton} onPress={() => navigation.navigate('Referral')}>
          <Text style={styles.InviteText}>INVITE NOW</Text>
        </CustomTouchableOpacity>
      </View>
    </SwipeModal>
  )
}
