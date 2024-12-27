import { CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React, { memo, useCallback, useRef } from 'react'
import { StyleProp, View } from 'react-native'
import { MSITE_PAGES } from '../../../m-site/m-site-pages.ts'

interface UserListHeaderProps {
  styles: StyleProp<any>
}
export const UserListHeader: React.FunctionComponent<UserListHeaderProps> = memo((props) => {
  const { styles } = props
  const { colors } = useTheme()

  const navigation = useNavigation()
  const store = useStores()
  const { currentRouteName } = store.NavigationState
  const { updateIsListInfoModal1Open } = store.PoyLeaderboardStore
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { userListScreen } = poyLeaderboardConfig

  const onSkillScoreHelperPress = useCallback(() => {
    navigation.navigate('MSite', {
      title: 'What Is Skill Score?',
      mSiteFileName: MSITE_PAGES.POY_POINTS_HTP,
      goBackRoute: currentRouteName
    })
  }, [currentRouteName])

  const setIsInfoModalOpen = useRef(() => {
    updateIsListInfoModal1Open(true)
  }).current

  return (
    <View style={styles.HeaderContentContainer}>
      <View style={styles.RankContainer}>
        <CustomFastText style={styles.TextCaption}>{userListScreen?.tableRankTitle}</CustomFastText>
      </View>
      <View style={styles.CoinsContainer}>
        <CustomFastText style={styles.TextCaption}>{userListScreen?.tablePointsTitle}</CustomFastText>

        <CustomTouchableOpacity onPress={onSkillScoreHelperPress} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.text} size={14} />
        </CustomTouchableOpacity>
      </View>
      <View style={styles.CoinsContainer}>
        <CustomFastText style={[styles.TextCaption, styles.MR10]}>{userListScreen?.tablePrizeTitle}</CustomFastText>

        <CustomTouchableOpacity onPress={setIsInfoModalOpen} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
          <Icon name="info-icon-big" color={colors.text} size={14} />
        </CustomTouchableOpacity>
      </View>
    </View>
  )
})
