import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScrollView, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, ScreenHeader } from '@components'
import { styles } from './leaderboard-details.style'

export interface SpecialSeriesLeaderboardDetailsProps {
  route: {
    params: {
      description: string;
      name: string;
    }
  }
}

export const SpecialSeriesLeaderboardDetails: React.FunctionComponent<SpecialSeriesLeaderboardDetailsProps> = observer((props) => {
  const { description, name } = props.route.params

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={'Leaderboard Details'} />
      <ScrollView>
        <CardView style={styles.CardView} >
          <Text style={styles.Title}>{name}</Text>
          <Text style={styles.Description}>{description}</Text>
        </CardView>
      </ScrollView>
    </SafeAreaView>
  )
})
