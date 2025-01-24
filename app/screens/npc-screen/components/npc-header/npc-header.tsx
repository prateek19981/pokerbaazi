import { getImage } from '@assets'
import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement } from 'react'
import { tabs } from '../../../../navigation/npc-navigator'
import { HeaderCarousel } from '../header-carousel/header-carousel.tsx'
import { makeStyles } from './npc-header.styles'

interface IStateLbHeader {
  route?: {
    params: {
      from: string
      goBackRoute: string
      goBackRouteParams: ObjectType
      gameListType: string
    }
  }
}
const NpcHeader = observer((props: IStateLbHeader) => {
  const { route } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()

  const { npcBanner = [] } = store.AppConfigStore
  const { activeTab, updateStateSelectModal, updateNpcRulesModal, selectedNpcState, stateLeaderboards } = store.NPCStore
  const selectedState: { name: string; medals: ObjectTypeNumber; icons: ObjectTypeString; isWinnerState?: boolean } =
    stateLeaderboards.find((el: { leaderboardId: number }) => selectedNpcState?.leaderboardId === el.leaderboardId) || {
      name: 'Andaman & Nicobar',
      medals: {},
      icons: {}
    }

  const carouselItem = npcBanner

  const { goBackRoute } = route?.params || {}
  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute)
    } else {
      navigation.goBack()
    }
  }

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity
      style={styles.SearchContainer}
      testID={'top-detailed-info-icon'}
      onPress={() => {
        updateNpcRulesModal(true)
        trackEventCleverTap(TRACK_EVENTS.NPC_QUESTION_MARK_CLICKED, store?.AuthStore, { screenName: activeTab })
      }}
    >
      <Icon name="header-question" color={colors.palette.white} size={20} />
    </CustomTouchableOpacity>
  )

  const renderHeader = (
    <ScreenHeader
      title={''}
      containerStyle={styles.HeaderContainerStyle}
      rightComponent={rightComponent()}
      onBackButtonPress={onBackButtonPress}
    />
  )
  if (activeTab === tabs[0].name) {
    return (
      <CustomView style={styles.Container}>
        <HeaderCarousel items={carouselItem} />
        {renderHeader}
      </CustomView>
    )
  }
  return (
    <CustomImageBackground resizeMode={'stretch'} source={getImage('image_npc_header_bg')} style={styles.Container}>
      {renderHeader}
      <CustomView style={styles.BodyStyle}>
        <CustomView style={styles.HeaderImageContainer}>
          <CustomImage source={{ uri: selectedState?.icons['2x'] }} style={styles.HeaderIconStyle} />
        </CustomView>
        <CustomView style={styles.BodyInfo}>
          <CustomText style={styles.MedalsEarnedStyle}>{'Medals Won'}</CustomText>
          <CustomView style={styles.MedalRow}>
            <CustomImage source={getImage('image_npc_medal_gold')} style={[styles.MedalIcon, styles.MedalIconMarginNone]} />
            <CustomText style={styles.MedalText}>{selectedState.medals.gold}</CustomText>
            <CustomImage source={getImage('image_npc_medal_silver')} style={styles.MedalIcon} />
            <CustomText style={styles.MedalText}>{selectedState.medals.silver}</CustomText>
            <CustomImage source={getImage('image_npc_medal_bronze')} style={styles.MedalIcon} />
            <CustomText style={styles.MedalText}>{selectedState.medals.bronze}</CustomText>
          </CustomView>
          <CustomTouchableOpacity
            style={styles.TouchableRow}
            onPress={() => {
              updateStateSelectModal(true)
            }}
          >
            <CustomText style={styles.MedalText}>{selectedState?.name}</CustomText>
            <CustomImage source={getImage('image_npc_arrow_down')} style={styles.ArrowIcon} resizeMode={'contain'} />
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
      {!!selectedState?.isWinnerState && (
        <CustomView style={styles.WinnerState}>
          <CustomLinearGradient
            colors={['rgba(182, 142, 74, 0.24)', 'rgba(0, 0, 0, 0.05)', 'rgba(182, 142, 74, 0.28)']}
            start={{ x: 0.86, y: 0.13 }} // Corresponds to 286 degrees
            end={{ x: 0.1, y: 0.9 }}
            style={styles.HeaderLineContainer}
          >
            <CustomImage source={getImage('image_npc_trophy_icon')} style={styles.WinnerStateIcon} />
            <CustomText style={styles.WinnerStateText}>WINNER STATE</CustomText>
            <CustomImage source={getImage('image_npc_trophy_icon')} style={styles.WinnerStateIcon} />
          </CustomLinearGradient>
        </CustomView>
      )}
    </CustomImageBackground>
  )
})

export default NpcHeader
