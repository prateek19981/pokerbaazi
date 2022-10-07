import React from 'react'
import { ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomSafeAreaView, CustomText, ScreenHeader } from '@components'
import { Device } from '@utils'

import { makeStyles } from './leaderboard-details.style'
import { useTheme } from '@theme'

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
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { description, name, title = 'Leaderboard Details' } = props.route.params

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader title={title} />
      <ScrollView>
        <CardView style={styles.CardView} >
          <CustomText style={styles.Title}>{name}</CustomText>
          <CustomText style={styles.Description}>{description}</CustomText>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
