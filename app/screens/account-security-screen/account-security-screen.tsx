import React, { useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Switch, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from "../../models"
import { styles } from './account-security-screen.styles'
import { Icon, colors } from '@theme'
import { ScreenHeader, CardView, OtpModal } from '@components'
import TwoFA from './assets/TwoFA.svg'

export interface AccountSecurityProps {}

export const AccountSecurityScreen: React.FunctionComponent<AccountSecurityProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  const navigation = useNavigation()
  const [isEnabled, setIsEnabled] = useState(false)
  const toggleSwitch = value => setIsEnabled(value)

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Account Security'} />
      <CardView
        isTouchable={true}
        style={[styles.PasswordCard, styles.CardContainer]}
        onPress={() => navigation.navigate('AccountChangePassword')}
      >
        <View style={styles.ContentsPassword}>
          <Image source={require('./assets/Password.png')} />
          <Text style={styles.TextPassword}>Change Password</Text>
        </View>
        <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
      </CardView>
      <CardView style={[styles.TFACard, styles.CardContainer]}>
        <View style={styles.ContentsPassword}>
          <TwoFA />
          <Text style={styles.TextPassword}>Two Factor Authentication</Text>
        </View>
        <Switch onValueChange={toggleSwitch} value={isEnabled} />
      </CardView>
      <OtpModal enabled={isEnabled} phoneNo={'99XXXXXX18'} email={'raxxxxxx@gmail.com'} onOTPSubmit={() => {}} onResend={() => {}}/>
    </View>
  )
})
