import * as React from 'react'
import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ScrollView, StatusBar, SafeAreaView} from 'react-native'
import { CodePushScreen } from './services/code-push'
import { BranchScreen } from './services/branch'
import { NotificationsService } from './services/notifications'
import { FCMService } from './services/fcm-service'
import { UpdaterService } from './services/updater'
import { LottieService } from './services/lottie'
import { styles } from './services-screen.styles'

export interface ServiceScreenProps {
  navigation: NativeStackNavigationProp<ParamListBase>
}

export const ServicesScreen: React.FunctionComponent<ServiceScreenProps> = (() => {
  return (
    <SafeAreaView style={styles.conteiner}>
      <StatusBar barStyle="dark-content" translucent={true} backgroundColor={'transparent'} />
      <ScrollView >
        <CodePushScreen/>
        <BranchScreen/>
        <FCMService/>
        <NotificationsService/>
        <UpdaterService/>
        <LottieService/>
      </ScrollView>
    </SafeAreaView>
    
  )
})
