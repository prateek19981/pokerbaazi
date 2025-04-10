import { ScreenHeaderScrollableOverflow } from '@components'
import { ITourneyDetailsV3Tabs, TOURNEY_DETAILS_IMAGE_CONTAINER_HEIGHT, TourneyDetailsTabName } from '@constants'
import { colors } from '@theme'
import React, { FC, forwardRef, JSX, Ref, useImperativeHandle, useRef } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'
import { TabBarScreenHeader } from './tab-bar-screen-header'
import { ITabBarTabsRef, TabBarTabs } from './tab-bar-tabs'
import { TournamentNameContainer } from './tournament-name-container'

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ScrollableHeaderOverflowStyle: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ImageHeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: TOURNEY_DETAILS_IMAGE_CONTAINER_HEIGHT,
    backgroundColor: colors.palette.blue04
  } as ViewStyle
})

interface IImageHeaderProps {
  scrollY: SharedValue<number>
}

const ImageHeader: FC<IImageHeaderProps> = (props) => {
  const { scrollY } = props

  const translateStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -scrollY.value }]
  }))

  return (
    <Reanimated.View pointerEvents={'none'} style={[styles.ImageHeaderContainer, translateStyle]} />
  )
}

export interface ITabBarRef {
  setSelectedIndex?: (index: number) => void
}

interface ITabBarProps {
  tourney: TourneyType
  tourneyDetails: TTourneyDetailsV2Type
  tourneyTabs: ITourneyDetailsV3Tabs[]
  onPress?: (routeName: TourneyDetailsTabName) => void
  scrollY: SharedValue<number>
  headerLeftComponent: JSX.Element
  initialTab: TourneyDetailsTabName
  showBubbleProtectionModal: () => void
}

export const TabBar = forwardRef((props: ITabBarProps, ref: Ref<ITabBarRef>) => {
  const { tourney, tourneyDetails, tourneyTabs, onPress, scrollY, headerLeftComponent, initialTab, showBubbleProtectionModal } = props

  const tabBarTabsRef = useRef<ITabBarTabsRef | null>(null)

  useImperativeHandle(ref, () => ({ setSelectedIndex: tabBarTabsRef.current?.setSelectedIndex  }))

  return (
    <View style={styles.Container}>
      <ImageHeader scrollY={scrollY} />
      <ScreenHeaderScrollableOverflow scrollableHeaderOverflowStyle={styles.ScrollableHeaderOverflowStyle} scrollY={scrollY} />
      <TabBarScreenHeader
        tourney={tourney}
        tourneyDetails={tourneyDetails}
        scrollY={scrollY}
        headerLeftComponent={headerLeftComponent}
      />
      <TournamentNameContainer tourney={tourney} tourneyDetails={tourneyDetails} scrollY={scrollY} showBubbleProtectionModal={showBubbleProtectionModal} />
      <TabBarTabs ref={tabBarTabsRef} tourneyTabs={tourneyTabs} initialTab={initialTab} onPress={onPress} scrollY={scrollY} />
    </View>
  )
})
