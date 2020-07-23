import * as React from 'react'
import {ParamListBase, useNavigation} from '@react-navigation/native'
import {NativeStackNavigationProp} from 'react-native-screens/native-stack'
import {Image, ScrollView, StatusBar, Text, TouchableOpacity, View} from 'react-native'
import styles from './start-screen.styles'
import ArrowIcon from './assets/arrow.svg'
import getVersion from '../../utils/version'

const startLinks = [{
  path: 'welcome',
  title: 'Main Application',
  Instructions: 'Open login screen or lobby',
}, {
  path: 'storybook',
  title: 'Storybook Prototypes',
  Instructions: 'Develop and prototype new components',
}, {
  path: 'services',
  title: 'Services Test Screen',
  Instructions: 'Test service integration and binding',
}]

export interface StartScreenProps {
  navigation: NativeStackNavigationProp<ParamListBase>
}

export const StartScreen: React.FunctionComponent<StartScreenProps> = () => {

  const version = getVersion()
  const navigation = useNavigation()

  return (
    <>
      <StatusBar barStyle="dark-content" translucent={true} backgroundColor={'transparent'}/>
      <ScrollView contentContainerStyle={styles.Wrapper} bounces={false}>
        <View style={styles.Header}>
          <View style={styles.Logo}>
            <Text style={styles.LogoText}>PokerBaazi.com</Text>
            <Text style={styles.LogoTextSuper}>TM</Text>
          </View>
          <View style={styles.Version}>
            <Image style={styles.VersionBug} source={require('./assets/bug.png')}/>
            <Text style={styles.VersionLabel}>Debug Version</Text>
            <Text style={styles.VersionValue}>{version}</Text>
          </View>
        </View>
        {
          startLinks.map((item, index) => (
            <TouchableOpacity key={index} style={styles.Card} onPress={() => navigation.navigate(item.path)}
              activeOpacity={0.60}>
              <Image style={styles.CardImage} source={require('./assets/door.png')}/>
              <View style={styles.CardContent}>
                <Text style={styles.CardContentTitle}>{item.title}</Text>
                <Text style={styles.CardContentDescription}>{item.Instructions}</Text>
              </View>
              <ArrowIcon style={styles.CardContentArrow}/>
            </TouchableOpacity>
          ))
        }
      </ScrollView>
    </>
  )
}
