import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { styles } from '../lobby-more/lobby-more.styles'
import { CardView, ScreenHeader } from '@components'
import { URL } from '../static-screen-urls'

import { useStores } from '@models'
import { Hansel } from '@services'

export interface LobbyMore {}

export const LobbyMore: React.FunctionComponent<LobbyMore> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const authDetails = store.AuthDetails
  // Pull in navigation via hook

  const navigation = useNavigation()

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      console.log(store.NavigationState.currentRouteName)
      if (store.NavigationState.currentRouteName !== 'More') {
        Hansel.trackEvent('more_tab_press', { userId: store.AuthDetails.userId, username: store.AuthDetails.userNickname })
      }
    })
    return unsubscribe
  }, [navigation])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        showUserAvatar={true}
        avatarImage={authDetails.avatarImage}
      />

      <ScrollView>
        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => navigation.navigate('Referral')}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-invite'} size={20} />
            <Text style={styles.Label}>Invite Friends, Earn Money</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.HOW_TO_PLAY_POKER,
              title: 'How To Play Poker',
            })
          }}>
          <View style={styles.LabelContainer}>
            <Icon name={'table-hands'} size={20} color={colors.palette.black} />
            <Text style={styles.Label}>How To Play Poker</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => { navigation.navigate('ResponsibleGaming') }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-responsible'} size={20} />
            <Text style={styles.Label}>Responsible Gaming</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => { navigation.navigate('BrowserView', { uri: URL.HELP_DESK, title: 'Helpdesk' }) }}>
          <View style={styles.LabelContainer}>
            <Icon name={'lobby-drawer-help-desk'} size={20} />
            <Text style={styles.Label}>Helpdesk</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.POKERBAAZI_SCHOOL,
              title: 'PokerBaazi School',
            })
          }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-school'} size={20} />
            <Text style={styles.Label}>PokerBaazi School</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.SECURITY_PP,
              title: 'Security & Privacy Policy',
            })
          }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-security'} size={20} />
            <Text style={styles.Label}>Security & Privacy Policy</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.RNG_CERTIFICATIONS,
              title: 'RNG Certification',
            })
          }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-certification'} size={20} />
            <Text style={styles.Label}>RNG Certification</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => { navigation.navigate('BrowserView', { uri: URL.JOBS, title: 'Jobs' }) }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-jobs'} size={20} />
            <Text style={styles.Label}>Careers</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.ABOUT_US,
              title: 'About Us (Baazi Games)',
            })
          }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-about'} size={20} />
            <Text style={styles.Label}>About Us (Baazi Games)</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => { navigation.navigate('BrowserView', { uri: URL.TERMS_OF_USE, title: 'Terms of Use' }) }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-terms'} size={20} />
            <Text style={styles.Label}>Terms of Use</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.6}
          style={styles.Content}
          onPress={() => { navigation.navigate('BrowserView', { uri: URL.LEGALITY, title: 'Legality' }) }}>
          <View style={styles.LabelContainer}>
            <Icon name={'more-legal'} size={20} />
            <Text style={styles.Label}>Legality</Text>
          </View>
          <Icon name={'more-arrow'} size={10} />
        </TouchableOpacity>
      </ScrollView>

      <CardView style={styles.NeedHelpContainer}>
        <TouchableOpacity hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          style={styles.NeedHelp}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: URL.NEED_HELP,
              title: 'Need Help?',
            })
          }}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <Text style={styles.LabelNeedHelp}>Need Help?</Text>
        </TouchableOpacity>
      </CardView>
    </View>
  )
})
