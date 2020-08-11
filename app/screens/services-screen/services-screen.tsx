import * as React from 'react'
import { ScrollView, StatusBar, SafeAreaView } from 'react-native'
import { BranchService } from './services/branch'
import { NotificationsService } from './services/notifications'
import { FCMService } from './services/fcm-service'
import { UpdaterService } from './services/updater'
import { styles } from './services-screen.styles'

export const ServicesScreen: React.FunctionComponent = () => {
  return (
    <SafeAreaView style={styles.conteiner}>
      <StatusBar barStyle="dark-content" translucent={true} backgroundColor={'transparent'} />
        <ScrollView >
          <BranchService/>
          <FCMService/>
          <NotificationsService/>
          <UpdaterService/>
        </ScrollView>
    </SafeAreaView>
  )
}
 
