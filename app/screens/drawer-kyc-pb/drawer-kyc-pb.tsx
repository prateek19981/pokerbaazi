import * as React from 'react'
import { View } from 'react-native'
import { ScreenHeader } from '@components'
import { styles } from './drawer-kyc-pb.styles'
import { DrawerKycPbTopNavigator } from '../../navigation/drawer-kyc-pb-navigator'

export interface DrawerKycPbProps {}

export const DrawerKycPb: React.FunctionComponent<DrawerKycPbProps> = props => {

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <DrawerKycPbTopNavigator/>
    </View>
  )
}
