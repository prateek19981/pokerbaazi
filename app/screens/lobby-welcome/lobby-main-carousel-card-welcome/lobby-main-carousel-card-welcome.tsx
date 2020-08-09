import * as React from 'react'
import { Text, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import { lobbyMainCarouselCardWelcomeStyles as styles } from './lobby-main-carousel-card-welcome.styles'
import { LobbyMainCarouselCardWelcomeProps } from './lobby-main-carousel-card-welcome.props'
import ArrowLeftCircleIcon from './assets/arrow-left-circle-icon.svg'

export const LobbyMainCarouselCardWelcome: React.FunctionComponent<LobbyMainCarouselCardWelcomeProps> = (props) => {
  const { userFirstName, userTipText } = props

  return useObserver(() => (
    <View style={styles.Wrapper}>
      <View style={styles.WelcomeTextContainer}>
        <Text style={styles.GreetingText}>hi {userFirstName},</Text>
        <Text style={styles.WelcomeText}>Welcome back</Text>
        <Text style={styles.TipText}>Tip of the day :</Text>
        <Text style={styles.TipDayText}>{userTipText}</Text>
        <View style={styles.ArrowIcon}>
          <ArrowLeftCircleIcon/>
        </View>
      </View>
    </View>
  ))
}
