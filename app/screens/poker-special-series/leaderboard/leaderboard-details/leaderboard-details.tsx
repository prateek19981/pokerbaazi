import React from 'react'
import { Device } from '@utils'
import { ScrollView, Text } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomSafeAreaView, ScreenHeader } from '@components'
import { styles } from './leaderboard-details.style'

export interface SpecialSeriesLeaderboardDetailsProps {
  route: {
    params: {
      description: string;
      name: string;
      title?: string
    }
  }
}

export const SpecialSeriesLeaderboardDetails: React.FunctionComponent<SpecialSeriesLeaderboardDetailsProps> = observer((props) => {
  const { description, name, title = 'Leaderboard Details' } = props.route.params

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={title} />
      <ScrollView>
        <CardView style={styles.CardView} >
          <Text style={styles.Title}>{name}</Text>
          <Text style={styles.Description}>{description}</Text>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
