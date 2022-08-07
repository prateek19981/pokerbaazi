import React from 'react'
import { SafeAreaView, ScrollView, StatusBar } from 'react-native'

import { BranchService } from './services/branch'
import { UpdaterService } from './services/updater'
import { KeychainService } from './services/keychain'

import { styles } from './check-services.styles'

export const CheckServicesStory: React.FunctionComponent = () => {
  return (
    <SafeAreaView style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} backgroundColor={'transparent'} />
      <ScrollView contentContainerStyle={styles.SubContainer}>
        <BranchService/>
        <UpdaterService/>
        <KeychainService/>
      </ScrollView>
    </SafeAreaView>
  )
}
