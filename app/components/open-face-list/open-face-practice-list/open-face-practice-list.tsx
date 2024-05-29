import React, { FunctionComponent, memo, useCallback, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { GameLobbyUtils } from '@utils'

import { CustomHorizontalList } from '../../custom-horizontal-list'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '../../custom-native-components'

import { makeStyles } from './open-face-practice-list.styles'
import { countOFCOccurrences, IconHeader, OpenFaceItem } from '@components'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE } from '@constants'

interface IOpenFacePracticeListProps {
  label?: string
  listType: GAME_LIST_TYPE
}

const OpenFacePracticeListComponent: FunctionComponent<IOpenFacePracticeListProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { label = 'Practice your\nOpen Face Poker skills', listType = GAME_LIST_TYPE.PRACTICE_GAME } = props

  const { ofcGroupPracticeList } = store.HomeOpenFaceGroupsStore
  const { openTablesConfigIds } = store.PokerTables
  const isSingleItem = ofcGroupPracticeList?.length === 1

  const { practiceInCashConfig = {} } = store.AppStaticConfigStore.ofcGameConfig
  const { showOfc = true } = store.AppStaticConfigStore.practiceGamesConfig
  const { totalBalance, isBalanceInitiallyFetched } = store.CashierStore

  const isVisible = useMemo(() => {
    if (listType === GAME_LIST_TYPE.PRACTICE_GAME && showOfc && ofcGroupPracticeList?.length) {
      return true
    } else if (listType === GAME_LIST_TYPE.OPEN_FACE) {
      return (
        practiceInCashConfig?.enabled &&
        isBalanceInitiallyFetched &&
        totalBalance < practiceInCashConfig?.maxBalance &&
        ofcGroupPracticeList?.length
      )
    }
  }, [practiceInCashConfig, isBalanceInitiallyFetched, totalBalance, ofcGroupPracticeList, listType, showOfc])

  const onItemPress = useRef((item: OFCGameGroupType) => {
    GameLobbyUtils.onOFCGroupItemPress(item, navigation)
  }).current

  const renderItem = useCallback(({ item }) => {
    return (
      <OpenFaceItem item={item} onPress={onItemPress} activeTableCount={openTablesConfigIds ? countOFCOccurrences(openTablesConfigIds, item) : 0} containerStyle={isSingleItem ? {} : styles.OFCItemContainer} />
    )
  }, [ofcGroupPracticeList, isSingleItem])

  const onHTPPress = useRef(() => {
    navigation.navigate('HomeOpenFaceHtp')
  }).current

  if (!isVisible) {
    return null
  }

  const keyExtractor = (item: OFCGameGroupType) => `OFP-PRACTICE-P-${item.pointValue}-F-${item.fantasyGroupId}-Coin-${item.coinType}`

  return (
    <View style={[styles.SectionContainer, listType === GAME_LIST_TYPE.PRACTICE_GAME && styles.SectionContainerPractice]}>
      <View style={styles.DescriptionContainer}>
        <View style={styles.SectionMainTitleContainer}>
          <CustomImage source={getImage('ofc_pineapple_logo')} style={styles.RecommendedStyle} resizeMode={'contain'}/>
          <CustomFastText style={styles.SectionMainTitle}>{label}</CustomFastText>
        </View>
        <CustomTouchableOpacity style={styles.SectionMainTitleContainer} onPress={onHTPPress}>
          <CustomFastText style={styles.SectionSubTitle}>{'How To Play'}</CustomFastText>
          <IconHeader icon={'header-back'} color={colors.palette.blue04} size={11} style={styles.RedirectionIcon} />
        </CustomTouchableOpacity>
      </View>
      {!isSingleItem
        ? (
          <CustomHorizontalList
            keyExtractor={keyExtractor}
            containerStyle={styles.SectionBannerContainer}
            contentContainerStyle={styles.FlashScrollableView}
            scrollEnabled={true}
            data={ofcGroupPracticeList}
            renderItem={renderItem}
            showIndicator={true}
          />
          )
        : renderItem({ item: ofcGroupPracticeList[0] })
      }
    </View>
  )
})

export const OpenFacePracticeList = memo(OpenFacePracticeListComponent)
