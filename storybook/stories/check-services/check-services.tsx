import * as React from 'react'
import { SafeAreaView, ScrollView, StatusBar } from 'react-native'
import { BranchService } from './services/branch'
import { UpdaterService } from './services/updater'
import { styles } from './check-services.styles'

export const CheckServices: React.FunctionComponent = () => {
  return (
    <SafeAreaView style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} backgroundColor={'transparent'} />
      <ScrollView>
        <BranchService/>
        <UpdaterService/>
      </ScrollView>
    </SafeAreaView>
  )
}
