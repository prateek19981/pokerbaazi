import { CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React, { memo } from 'react'
import { ImageStyle, TextStyle, View, ViewStyle } from 'react-native'

interface UserListHeaderProps {
  styles: { [key: string]: ImageStyle | ViewStyle | TextStyle }
}
export const UserListHeader: React.FunctionComponent<UserListHeaderProps> = memo((props) => {
  const { styles } = props
  const { colors } = useTheme()
  const store = useStores()

  const { updateIsListInfoModal1Open, updateIsListInfoModal2Open } = store.TcocLeaderboardStore

  return (
    <View style={styles.HeaderContentContainer}>
      <View style={styles.RankContainer}>
        <CustomFastText style={styles.TextCaption}>Rank</CustomFastText>
      </View>
      <View style={styles.CoinsContainer}>
        <CustomFastText style={styles.TextCaption}>Points</CustomFastText>

        <CustomTouchableOpacity onPress={() => { updateIsListInfoModal1Open(true)}} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.text} size={14} />
        </CustomTouchableOpacity>
      </View>
      <View style={styles.CoinsContainer}>
        <CustomFastText style={[styles.TextCaption, styles.MR10]}>Winnings</CustomFastText>
        <CustomTouchableOpacity onPress={() => { updateIsListInfoModal2Open(true)}} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.text} size={14} />
        </CustomTouchableOpacity>
      </View>
    </View>
  )
})
