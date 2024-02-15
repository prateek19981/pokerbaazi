import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomText, CustomTouchableOpacity, GradientBorder, Icon } from '@components'
import { TRACK_EVENTS, convertNumberToCommasKLC, deeplinkNavigate, images, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { LEADERBOARD_TABS } from '@constants'

import { styles } from './leaderboard-dashboard-list-item.styles'

type PropsItemsType = {
  name: string
  label: string
  description: string
  image: string
  event: string
}
interface LeaderboardDashboardListingItemProps {
  data: PropsItemsType
  onPress?: () => void
}

export const LeaderboardDashboardListingItem = observer((props: LeaderboardDashboardListingItemProps) => {
  const store = useStores()
  const navigation = useNavigation()
  const { userEarningDetails } = store.LeaderboardStore
  const totalEarnings = userEarningDetails.totalEarnings || 0

  const { name, label, description, image } = props.data
  const shouldShowWinning = LEADERBOARD_TABS.myWinnings.name === name

  const onPress = () => {
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_DASHBOARD_CLICKED, store.AuthStore, { tab: props?.data?.event }, true)
    deeplinkNavigate(navigation, props.data, store)
  }

  return (
    <GradientBorder style={styles.Container}>
      <CustomTouchableOpacity onPress={props.onPress || onPress} style={styles.InnerContainer}>
        <CustomImage source={{ uri: image }} height={90} width={90}/>
        <View style={styles.TitleContainer}>
          <View>
            <CustomFastText style={styles.Title}>
              {label.toUpperCase()}
              <CustomFastText style={styles.SubTitle}>{`\n${description}`}</CustomFastText>
            </CustomFastText>
            {shouldShowWinning ? (
              <View style={styles.StatDataWrapper}>
                <CustomImage style={styles.StatIcon} source={images.image_cash} />
                <CustomText style={styles.StatText}>{convertNumberToCommasKLC(totalEarnings, false, true)}</CustomText>
              </View>
            ) : null}
          </View>

          <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={20} />
        </View>
      </CustomTouchableOpacity>
    </GradientBorder>
  )
})
