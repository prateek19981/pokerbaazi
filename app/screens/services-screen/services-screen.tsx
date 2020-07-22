import * as React from 'react'
import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ScrollView } from 'react-native'
import { CodePushScreen } from './services/code-push'
import { BranchScreen } from './services/branch'
import { NotificationsService } from './services/notifications'
import { FCMService } from './services/fcm-service'
// import { UpdaterService } from './services/updater'
// import { FirebaseScreen } from './services/firebase'
import { LottieService } from './services/lottie'
import { styles } from './services-screen.styles'

export interface ServiceScreenProps {
  navigation: NativeStackNavigationProp<ParamListBase>
}

export const ServicesScreen: React.FunctionComponent<ServiceScreenProps> = (() => {
  return (
    <ScrollView style={styles.conteiner}>
      <CodePushScreen/>
      <BranchScreen/>
      <FCMService/>
      <NotificationsService/>
      {/* <UpdaterService/> */}
      <LottieService/>
    </ScrollView>
  )
})
