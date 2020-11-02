import * as React from 'react'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { Alert, Image, ScrollView, StatusBar, Text, View } from 'react-native'
import { styles } from './app-debug.styles'
import { CardView } from '../../components'
import { getVersion } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import AsyncStorage from '@react-native-community/async-storage'

interface AppDebugProps {
  route: any
}

const door = require('./assets/door.png')
const bug = require('./assets/bug.png')

const testID = 'StartScreen'
export const AppDebug: React.FunctionComponent<AppDebugProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const authDetails = store.AuthDetails

  const version = getVersion()

  const resetAsyncStorage = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys()
      await AsyncStorage.multiRemove(keys)
      Alert.alert('Async storage cleared!')
    } catch (err) {
      console.log(`Error while resetting async-storage `, err)
    }
  }

  const startLinks = [
    {
      enabled: true,
      path: authDetails.isLoggedIn ? 'LobbyNavigator' : 'GuestLoginUsername',
      title: 'Main Application',
      description: 'Open login screen or lobby',
    },
    {
      enabled: true,
      path: 'Storybook',
      title: 'Storybook prototypes',
      description: 'Components playground',
    },
    {
      enabled: false,
      path: 'Tests',
      title: 'Application Components',
      description: 'Basic application components tests',
    },
    {
      enabled: true,
      onPress: resetAsyncStorage,
      title: 'Clear Async Storage',
      description: 'Clean Async Storage',
    },
  ]

  return (
    <ScrollView
      contentContainerStyle={styles.Container}
      accessible={true}
      accessibilityLabel={testID}
      testID={testID}
    >
      <StatusBar translucent={true} barStyle={isFocused ? 'dark-content' : 'light-content'} backgroundColor={colors.palette.transparent} />
      <View style={styles.Header}>
        <View style={styles.Logo}>
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoTextSuper}>TM</Text>
        </View>
        <View style={styles.Version}>
          <Image style={styles.VersionBug} source={bug} />
          <Text style={styles.VersionLabel}>Debug Version</Text>
          <Text style={styles.VersionValue}>{version}</Text>
        </View>
      </View>
      {startLinks.map(
        (item, index) =>
          item.enabled && (
            <CardView
              key={index}
              isTouchable={true}
              style={styles.Card}
              onPress={item.path ? () => navigation.navigate(item.path) : item.onPress}
            >
              <Image style={styles.CardImage} source={door} />
              <View style={styles.CardContent}>
                <Text style={styles.CardContentTitle}>{item.title}</Text>
                <Text style={styles.CardContentDescription}>{item.description}</Text>
              </View>
              <Icon name={'ios-arrow-forward'} style={styles.CardContentArrow} size={24}/>
            </CardView>
          ),
      )}
    </ScrollView>
  )
})
