import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, Switch } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { Icon, colors } from '@theme'
import { ScreenHeader, CardView, OtpModal, LoadProgress } from '@components'
import { styles } from './account-security-screen.styles'
import TwoFAIcon from './assets/two-fa.svg'

import { useStores } from '@models'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'

export interface AccountSecurityProps {
  route?: {
    params?: {
      passwordStatus: number
    }
  }
}

export const AccountSecurityScreen: React.FunctionComponent<AccountSecurityProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [isLoadingTwoFactorStatus, setIsLoadingTwoFactorStatus] = useState(true)
  const { passwordStatus } = props.route?.params

  const toggleSwitch = value => {
    setIsDialogOpen(true)
  }

  const onSubmit = (value) => {
    setIsActive(prevState => value && !prevState)
    setIsDialogOpen(false)
  }

  useEffect(() => {
    setIsLoadingTwoFactorStatus(true)
    const timeoutValue = setTimeout(() => {
      setIsLoadingTwoFactorStatus(false)
    }, 1000)

    return () => {
      clearTimeout(timeoutValue)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Account Security'} />
      {isLoadingTwoFactorStatus ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>) : null}
      <View style={styles.CardContainer}>
        {passwordStatus ? <CardView
          isTouchable={true}
          style={[styles.PasswordCard, styles.Card]}
          onPress={() => navigation.navigate('AccountChangePassword')}
        >
          <View style={styles.ContentsPassword}>
            <CustomImage source={images['image_password']} height={24} width={24}/>
            <Text style={styles.TextPassword}>Change Password</Text>
          </View>
          <Icon name={'ios-arrow-forward'} size={25} color={colors.palette.greyA2} />
        </CardView> : null}
        <CardView style={styles.Card} isTouchable={true}>
          <View style={styles.ContentsPassword}>
            <TwoFAIcon />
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
