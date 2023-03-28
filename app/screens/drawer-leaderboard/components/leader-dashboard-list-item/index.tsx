import * as React from 'react'
import { Text, View, Image } from 'react-native'
import { styles } from './leader-dashboard-list.styles'

import { colors } from '@theme'
import { CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import GradientBorder from '../../../../components/gradient-border'
import { useStores } from '@models'

import { LEADERBOARD_TABS } from '@constants'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { images } from '@utils'
import { observer } from 'mobx-react-lite'

type PropsItemsType = {
  name: string
  label: string
  description: string
  image: string
}
interface ItemPropsType {
  tab: PropsItemsType
  onPress: (type: string) => void
}

const BackgroundMask = () => {
  return (
    <View style={styles.OpacityMask}></View>
  )
}

const useWinning = () => {
  const store = useStores()
  const { userEarningDetails, cashLeaderboardData } = store.LeaderboardStore
  const {
    totalEarnings = 0,
  } = userEarningDetails

  return totalEarnings
}

export const LeaderboardDashboardListingItem = observer((props: ItemPropsType) => {
  const { name, label, description, image } = props.tab
  const shouldShowWinning = LEADERBOARD_TABS.myWinnings.name === name
  const totalEarnings = useWinning()
  const onPress = () => {
    props.onPress(name)
  }

  console.log(image)

  return (
    <GradientBorder style={styles.Container}>
      <CustomTouchableOpacity onPress={onPress} style={styles.innerContainer}>
        {/* <BackgroundMask/> */}
        {/* {image()} */}
        {/* <CustomImage source={{ uri: image }}/> */}
        <CustomImage source={images[image]} height={90} width={90}/>
        <View style={styles.titleContainer}>
          <View>
          <Text style={styles.Title}>
            {label.toUpperCase()}
            <Text style={styles.subTitle}>{`\n${description}`}</Text>
          </Text>
          {shouldShowWinning && <View style={styles.StatDataWrapper}>
                  <CustomImage style={styles.StatIcon} source={images['image_cash']} />
                  <CustomText style={styles.StatText}>{convertNumberToCommasKLC(totalEarnings, false, true)}</CustomText>
                </View>}
          </View>

          <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={20} />
        </View>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
})
