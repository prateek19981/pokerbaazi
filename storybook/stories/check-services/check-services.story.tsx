import React from 'react'
import { SafeAreaView, ScrollView, StatusBar } from 'react-native'

import { BranchService } from './services/branch'
import { CodePushScreen } from './services/code-push.tsx'
import { UpdaterService } from './services/updater'

import { styles } from './check-services.styles'

export const CheckServicesStory: React.FunctionComponent = () => (
  <SafeAreaView style={styles.Container}>
    <StatusBar barStyle={'light-content'} translucent={true} backgroundColor={'transparent'} />
    <ScrollView contentContainerStyle={styles.SubContainer}>
      <BranchService/>
      <UpdaterService/>
      <CodePushScreen/>
    </ScrollView>
  </SafeAreaView>
)
