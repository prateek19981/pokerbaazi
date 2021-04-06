import * as React from 'react'
import { View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { ScreenHeader } from '@components'

import { AddressProof, BankAccount, Pan, Tabs } from './components'
import { useStores } from '@models'
import { translate } from '../../i18n'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'

import { styles } from './drawer-kyc-pb.styles'
import { observer } from 'mobx-react-lite'

const Tab = createMaterialTopTabNavigator()

export interface DrawerKycPbProps {}

const ScreenID = 'DrawerKycPb'

export const DrawerKycPb: React.FunctionComponent<DrawerKycPbProps> = observer(props => {
  const width = Device.screenWidth
  const rootStore = useStores()

  const {
    kycRemainingSteps
  } = rootStore.UserStore

  const tabPressHandler = (tab, event) => {
    if (kycRemainingSteps.kycRemainingStep === 3) {
      rootStore.ToasterStore.addSnackbar(translate('accountApi.addressNotVerified'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      event.preventDefault()
    } else if (kycRemainingSteps.kycRemainingStep === 2 && tab === 'Account') {
      rootStore.ToasterStore.addSnackbar(translate('accountApi.panNotVerified'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      event.preventDefault()
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <Tab.Navigator swipeEnabled={kycRemainingSteps.kycRemainingStep < 2} screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />} >
        <Tab.Screen name="Address Proof" component={AddressProof} />
        <Tab.Screen name="PAN" component={Pan} listeners={{
          tabPress: tabPressHandler.bind(null, 'PAN')
        }}/>
        <Tab.Screen name="Bank Account" component={BankAccount} listeners={{
          tabPress: tabPressHandler.bind(null, 'Account'),
        }}/>
      </Tab.Navigator>
    </View>
  )
})
