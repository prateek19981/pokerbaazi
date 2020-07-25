import * as React from 'react'
import { ParamListBase } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/native-stack'
import { ScrollView, StatusBar, SafeAreaView} from 'react-native'
import { BranchService } from './services/branch'
import { NotificationsService } from './services/notifications'
import { FCMService } from './services/fcm-service'
import { UpdaterService } from './services/updater'
import { LottieService } from './services/lottie'
import { styles } from './services-screen.styles'
import testID from '../../utils/test-id'

export interface ServiceScreenProps {
  navigation: NativeStackNavigationProp<ParamListBase>
}

export const ServicesScreen: React.FunctionComponent<ServiceScreenProps> = (() => {
  return (
    <SafeAreaView style={styles.conteiner} {...testID('ServicesScreen')} >
      <StatusBar barStyle="dark-content" translucent={true} backgroundColor={'transparent'} />
      <ScrollView >
        <BranchService/>
        <FCMService/>
        <NotificationsService/>
        <UpdaterService/>
        <LottieService/>
      </ScrollView>
    </SafeAreaView>
    
  )
})
