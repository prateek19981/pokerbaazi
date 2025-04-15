import { getImage } from '@assets'
import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomView
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import React from 'react'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { tabs } from '../../../../navigation/npc-navigator'
import { HeaderCarousel } from '../header-carousel/header-carousel.tsx'
import { makeStyles } from './npc-header.styles'

const HeaderCarouselContainer = Reanimated.View

interface IStateLbHeader {
  scrollOffset: SharedValue<number>
  route?: {
    params: {
      from: string
      goBackRoute: string
      goBackRouteParams: ObjectType
      gameListType: string
    }
  }
  updateVideoUrl?: FunctionType
  isFromAllStatesLeaderboard?: boolean
}
const NpcHeader = observer((props: IStateLbHeader) => {
  const { scrollOffset, updateVideoUrl, isFromAllStatesLeaderboard = false } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { npcBanner = [] } = store.AppConfigStore
  const { activeTab, selectedNpcState, stateLeaderboards } = store.NPCStore
  const selectedState: { name: string; medals: ObjectTypeNumber; icons: ObjectTypeString; isWinnerState?: boolean } =
    stateLeaderboards.find((el: { leaderboardId: number }) => selectedNpcState?.leaderboardId === el.leaderboardId) || {
      name: 'Andaman & Nicobar',
      medals: {},
      icons: {}
    }

  const isWinnerState = !!selectedState?.isWinnerState
  const carouselItem = npcBanner

  const heightWidthRatio = activeTab === tabs()[0].name ?  260 / 360 : isWinnerState ? 330 / 360 : 298 / 360
  const width = Device.screenWidth
  const height = width * heightWidthRatio

  const carouselContainerStyle = scrollOffset
    ? useAnimatedStyle(() => {
      const translateY = interpolate(scrollOffset.value, [-height, 0, height], [-height / 2, 0, height * 0.75], Extrapolation.CLAMP)
      const scale = interpolate(scrollOffset.value, [-height, 0, height], [2, 1, 1], Extrapolation.CLAMP)
      return { transform: [{ translateY }, { scale }], height }
    }, [height])
    : { height: height }

  if (activeTab === tabs()[0].name || isFromAllStatesLeaderboard) {
    return (
      <CustomView style={styles.Container}>
        <HeaderCarouselContainer style={carouselContainerStyle}>
          <HeaderCarousel items={carouselItem} updateVideoUrl={updateVideoUrl} isFromAllStatesLeaderboard={isFromAllStatesLeaderboard} />
        </HeaderCarouselContainer>
      </CustomView>
    )
  }

  return (
    <CustomImageBackground resizeMode={'stretch'} source={getImage('image_npc_header_bg')} style={[styles.StateContainer, isWinnerState && styles.WinnerStateContainer]}>
      <HeaderCarouselContainer style={carouselContainerStyle}>
        <CustomView style={styles.BodyStyle}>
          <CustomView style={styles.HeaderImageContainer}>
            <CustomImage source={{ uri: selectedState?.icons['2x'] }} style={styles.HeaderIconStyle} />
          </CustomView>
          <CustomView style={styles.BodyInfo}>
            <CustomView style={styles.TouchableRow}>
              <CustomText style={styles.MedalText}>{selectedState?.name}</CustomText>
            </CustomView>
            {!!selectedState?.isWinnerState && (
              <CustomView style={styles.WinnerState}>
                <CustomImage source={getImage('image_npc_winner_state')} style={styles.WinnerStateIcon}/>
              </CustomView>
            )}
            <CustomView style={styles.MedalRow}>
              <CustomImage source={getImage('image_npc_medal_gold')} style={[styles.MedalIcon, styles.MedalIconMarginNone]} />
              <CustomText style={styles.MedalText}>{selectedState?.medals?.gold}</CustomText>
              <CustomImage source={getImage('image_npc_medal_silver')} style={styles.MedalIcon} />
              <CustomText style={styles.MedalText}>{selectedState?.medals?.silver}</CustomText>
              <CustomImage source={getImage('image_npc_medal_bronze')} style={styles.MedalIcon} />
              <CustomText style={styles.MedalText}>{selectedState?.medals?.bronze}</CustomText>
            </CustomView>
            <CustomText style={styles.MedalsEarnedStyle}>{'Medals Earned'}</CustomText>
          </CustomView>
        </CustomView>
      </HeaderCarouselContainer>
    </CustomImageBackground>
  )
})

export default NpcHeader
