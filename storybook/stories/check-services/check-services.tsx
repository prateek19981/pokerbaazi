import * as React from 'react'
import { SafeAreaView, ScrollView, StatusBar } from 'react-native'
import { BranchService } from './services/branch'
import { UpdaterService } from './services/updater'
import { styles } from './check-services.styles'
import { KeychainService } from './services/keychain'

export const CheckServices: React.FunctionComponent = () => {
  return (
    <SafeAreaView style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} backgroundColor={'transparent'} />
      <ScrollView contentContainerStyle={{ flex: 1 }}>
        <BranchService/>
        <UpdaterService/>
        <KeychainService/>
      </ScrollView>
    </SafeAreaView>
  )
}
