import * as React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomSafeAreaView, CustomText, CustomTouchableOpacity, GenericErrorLottie, ScreenHeader } from '@components'
import { Device } from '@utils'

import { styles } from './cashier-gift-card-status.styles'

enum Title {
  success = 'Success',
  failed = 'Failed to Redeem',
}

enum Heading {
  success = 'Congratulations',
  failed = 'Sorry',
}

enum ButtonText {
  success = 'CASHIER',
  failed = 'RETRY'
}

interface CashierGiftCardStatusInterface {
  route: {
    params: {
      msg: string
      status: 'success' | 'failed'
    }
  }
}
export const CashierGiftCardStatus: React.FunctionComponent<CashierGiftCardStatusInterface> = ({ route }) => {
  const { status, msg } = route.params || {}
  const navigation = useNavigation()
  const redirectTo = status === 'success' ? 'Cashier' : 'CashierGiftCard'
  return (
    <CustomSafeAreaView style={styles.SafeViewContainer} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader showBackButton={false} title={Title[status]} />
      <View style={styles.Container}>
        <GenericErrorLottie
          isLottie={true}
          lottieSource={
            status === 'success' ? require('./assets/success-lottie.json') : require('./assets/error-lottie.json')
          }
          containerStyle={styles.Lottie}
        />
        <View>
          <CustomText style={styles.Text}>{Heading[status]}</CustomText>
          <CustomText style={styles.SubText}>
            {msg}
          </CustomText>
          <CustomTouchableOpacity style={styles.Button} onPress={() => navigation.navigate(redirectTo)}>
            <CustomText style={styles.ButtonText}>{ButtonText[status]}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </CustomSafeAreaView>
  )
}
