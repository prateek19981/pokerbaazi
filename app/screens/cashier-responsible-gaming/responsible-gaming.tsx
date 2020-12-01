import * as React from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { Device } from '@utils'
import { colors, Icon } from '@theme'
import { ScreenHeader } from '@components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
// import { styles } from './components/'
import { NavigationContainer } from '@react-navigation/native'
import { Tabs } from './components/tabs/tabs'
import { DepositLimit } from './components/deposit-limit/deposit-limit'
import { SelfExclusion } from './components/self-exclusion/self-exclusion'
import { CashLimit } from './components/cash-limit/cash-limit'
import { OFCLimit } from './components/ofc-limit/ofc-limit'
import { useEffect, useRef } from 'react'
import { Snackbar } from './components/snackbar/snackbar'
import { Modal } from './components/modal/modal'
import { useStores } from '@models'

const Tab = createMaterialTopTabNavigator()

export interface ResponsibleGamingProps {}

export const ResponsibleGaming: React.FunctionComponent<ResponsibleGamingProps> = observer(props => {
  const rootStore = useStores()
  const { getTableLimitData } = rootStore.ResponsibleGamingStore.tableLimitStore
  const { getPokerBreakData } = rootStore.ResponsibleGamingStore.pokerBreakStore
  useEffect(() => {
    getTableLimitData('getTableLimitData')
    getPokerBreakData('getTableLimitData')
  }, [])

  const SnackbarRef = useRef(null)
  const ModalRef = useRef(null)
  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <ScreenHeader
        title={'Responsible Gaming'}
        rightComponent={<Icon name={'info-icon-big'} color={colors.palette.white} size={18} />}
      />
      <Tab.Navigator initialLayout={{}} tabBar={ props => <Tabs {...props} />}>
        <Tab.Screen key={'DepositLimit'} name={'Deposit Limits'}>
          {props => <DepositLimit {...props} snackbarRef={SnackbarRef} modalRef={ModalRef}/>}
        </Tab.Screen>
        <Tab.Screen key={'SelfExclusion'} name={'Self Exclusion'}>
          {props => <SelfExclusion {...props}/>}
        </Tab.Screen>
        <Tab.Screen key={'CashLimits'} name={'Cash Limits'}>
          {props => <CashLimit {...props} modalRef={ModalRef}/>}
        </Tab.Screen>
        <Tab.Screen key={'OFCLimits'} name={'OFC Limits'}>
          {props => <OFCLimit {...props} modalRef={ModalRef}/>}
        </Tab.Screen>
      </Tab.Navigator>
      <Snackbar ref={SnackbarRef}/>
      <Modal ref={ModalRef}/>
    </SafeAreaView>
  )
})
