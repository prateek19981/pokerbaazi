import { CustomImage, CustomText } from '@components'
import { NPS_LEADERBOARD_TAB_DATA } from '@constants'
import { images } from '@utils'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent } from 'react'
import { View } from 'react-native'
import { styles } from './nps-leaderboard-tab.styles'
import Money from '../../assets/money.svg'

interface NpsLeaderboardTabProps {}

const ListItem = ({ data }) => {
  return data.map((item) => {
    return (
      <View key={item.rank} style={styles.ListItem}>
        <View style={styles.Flex}>
          <View style={styles.RankContainer}>
            <CustomText style={styles.Rank}>{item.rank}</CustomText>
          </View>
          <View style={[styles.Flex, styles.AlignItems]}>
            <Money style={styles.Money} height={18} width={18} />
            <CustomText style={styles.Prize}>₹{item.prize}</CustomText>
          </View>
        </View>
      </View>
    )
  })
}

export const NpsLeaderboardTab: FunctionComponent<NpsLeaderboardTabProps> = observer((props) => {
  return (
    <View style={styles.Container}>
      <CustomImage style={styles.PodiumImage} source={images['image_nps_podium']} resizeMode={'cover'} />
      <View style={styles.ListContainer}>
        <ListItem data={NPS_LEADERBOARD_TAB_DATA} />
      </View>
    </View>
  )
})
