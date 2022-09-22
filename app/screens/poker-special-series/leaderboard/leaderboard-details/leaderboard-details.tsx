import React from 'react'
import { ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomSafeAreaView, CustomText, ScreenHeader } from '@components'
import { Device } from '@utils'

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
          <CustomText style={styles.Title}>{name}</CustomText>
          <CustomText style={styles.Description}>{description}</CustomText>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
