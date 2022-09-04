import React, { useCallback, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomImage, CardView, CustomTouchableOpacity, CustomFlashList, CustomText } from '@components'
import { convertNumberToCommasKLC, images, CustomSvg } from '@utils'
import { useStores } from '@models'
import { TourneyType } from '@constants'
import { useTheme } from '@theme'

import { ITEM_WIDTH } from '../prize/prize.styles'
import { makeStyles } from './entries.styles'

const ITEM_HEIGHT = 59
export interface EntriesScreenProps {
  tourney: TourneyType
}

export const Entries: React.FunctionComponent<EntriesScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { playerEntriesList } = store.HomeTourneysDetails
  const currentUser = playerEntriesList?.find(item => item.userId === store.AuthStore.userId)

  const onItemPress = useRef(item => {
    navigation.navigate('DrawerMyCareer', {
      userId: item.userId,
      userName: item.userName,
    })
  }).current

  const renderItem = useRef(({ item }) => {
    return (
      <View style={styles.ItemContainer}>
        <CardView isTouchable={!!item.userId} style={styles.CardContainer} onPress={() => onItemPress(item)}>
          <View style={styles.FistItemRowContent}>
            <CustomText style={styles.TextParagraph}>{item.rank || '-'}</CustomText>
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText style={styles.TextPrimary}>{item.userName || `${'User'} ${item.rank || '-'}`} </CustomText>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <CustomImage source={images['image_games_chip']} style={styles.GamesChipIconStyle} />
            <CustomText style={styles.TextPrimaryBlack}>
              {convertNumberToCommasKLC(item.walletAmount, false, false, true) || ' - '}
            </CustomText>
          </View>
        </CardView>
      </View>
    )
  }).current

  const RenderHeader = useRef(() => {
    return (
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderContentContainer}>
          <View style={styles.RankContainer}>
            <CustomText style={styles.TextCaption}>Rank</CustomText>
          </View>
          <View style={styles.ChipsContainer}>
            <CustomText style={styles.TextCaption}>Chips</CustomText>
          </View>
        </View>
      </View>
    )
  }).current

  const renderFooter = useCallback(() => (
    <CustomTouchableOpacity style={styles.ListFooterContainer} onPress={() => onItemPress(currentUser)}>
      <CustomSvg.Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
        <CustomSvg.Defs>
          <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
            <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
          </CustomSvg.LinearGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
      </CustomSvg.Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.FistItemRowContent}>
          <CustomText style={styles.LinearGradientText}>{currentUser.rank}</CustomText>
        </View>
        <View style={styles.SecondItemRowContent}>
          <CustomText style={styles.LinearGradientText}>{currentUser.userName}</CustomText>
        </View>
        <View style={styles.ThirdItemRowContent}>
          <CustomImage source={images['image_games_chip']} style={styles.GamesChipIconStyle} />
          <CustomText style={styles.LinearGradientText}>
            {convertNumberToCommasKLC(currentUser.walletAmount, false, false, true) || ' - '}
          </CustomText>
        </View>
      </View>
    </CustomTouchableOpacity>
  ), [currentUser])

  return (
    <View style={styles.Container}>
      <RenderHeader />
      <CustomFlashList
        data={playerEntriesList}
        renderItem={renderItem}
        ListEmptyComponent={() => (
          <View style={styles.EmptyList}>
            <CustomText style={styles.TextPrimaryBlack}>No participants yet</CustomText>
          </View>
        )}
        contentContainerStyle={styles.FlatListContentContainer}
      />
      {currentUser && renderFooter()}
    </View>
  )
})
