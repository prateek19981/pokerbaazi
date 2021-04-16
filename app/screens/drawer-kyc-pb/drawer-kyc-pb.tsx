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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <Tab.Navigator screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />} >
        <Tab.Screen name="Address Proof" component={AddressProof} />
        <Tab.Screen name="PAN" component={Pan} />
        <Tab.Screen name="Bank Account" component={BankAccount} />
      </Tab.Navigator>
    </View>
  )
})
