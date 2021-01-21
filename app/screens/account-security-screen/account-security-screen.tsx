import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Switch, Image, TouchableOpacity, Vibration } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from "../../models"
import { styles } from './account-security-screen.styles'
import { Icon, colors } from '@theme'
import { ScreenHeader, CardView, OtpModal, LoadProgress } from '@components'
import TwoFA from './assets/TwoFA.svg'
import { useStores } from '@models'

export interface AccountSecurityProps {}

export const AccountSecurityScreen: React.FunctionComponent<AccountSecurityProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()

  // Pull in navigation via hook
  const navigation = useNavigation()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(false)
  const { getPasswordStatus, passwordStatus, isStatusLoading } = rootStore.ChangePasswordStore

  const VIBRATIONDURATION = [1000]

  const toggleSwitch = value => {
    Vibration.vibrate(VIBRATIONDURATION)
    setIsDialogOpen(true)
  }

  const onSubmit = (value) => {
    setIsActive(prevState => value && !prevState)
    setIsDialogOpen(false)
  }

  useEffect(() => {
    setIsLoadingProfileDetails(true)
    const timeoutValue = setTimeout(() => {
      setIsLoadingProfileDetails(false)
    }, 1000)

    return () => {
      clearTimeout(timeoutValue)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Account Security'} />
      {(isLoadingProfileDetails) && <View style={styles.Loader}><LoadProgress visible={true} /></View>}
      <View style={styles.CardContainer}>
        {passwordStatus === 1 ? <CardView
          isTouchable={true}
          style={[styles.PasswordCard, styles.Card]}
          onPress={() => navigation.navigate('AccountChangePassword')}
        >
          <View style={styles.ContentsPassword}>
            <Image source={require('./assets/Password.png')} />
            <Text style={styles.TextPassword}>Change Password</Text>
          </View>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </CardView> : null}
        <CardView style={styles.Card} isTouchable={true}>
          <View style={styles.ContentsPassword}>
            <TwoFA />
            <Text style={styles.TextPassword}>Two Factor Authentication</Text>
          </View>
          <Switch onValueChange={toggleSwitch} value={isActive} />
        </CardView>
      </View>
      <OtpModal
        enabled={isDialogOpen}
        phoneNo={'99XXXXXX18'}
        email={'raxxxxxx@gmail.com'}
        onOTPSubmit={(value) => onSubmit(value)}
        onResend={() => {}}
        onClose={() => setIsDialogOpen(false)}
      />
    </View>
  )
})
