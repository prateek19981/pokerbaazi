import * as React from 'react'
import { styles } from './empty-leaderboard.styles'
import { GenericErrorLottie } from '@components'
import { translate } from '@translate'
import EmptyLottie from '../../assets/lottie/leaderboard-not-started.json'
import { useNavigation } from '@react-navigation/native'
import { LeaderboardGameType } from '@constants'
import { config } from '@config'
interface LeaderboardEmptyComponentProps {
  type: string
}
const LeaderboardEmptyComponent = (props: LeaderboardEmptyComponentProps) => {
  const navigation = useNavigation()
  return <GenericErrorLottie
    title={translate(`emptyStateMessages.noLeaderboardAvailableHeading`)}
    detail={translate(`emptyStateMessages.noLeaderboardAvailable`)}
    lottieSource={EmptyLottie}
    isLottie={true}
    actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
    onPress={() => {
      navigation.navigate('BrowserView', {
        uri: props.type === LeaderboardGameType.CashLeaderboard ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
        title: 'Promotions',
      })
    }}
    containerStyle={styles.EmptyContainer}
  />
}
export default LeaderboardEmptyComponent
