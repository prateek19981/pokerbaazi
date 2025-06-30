import { CustomPressable, CustomText, Icon, ScreenHeaderScrollable } from '@components'
import { PSL_HOME_BANNER_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import React, { FC, forwardRef, Ref, useCallback, useImperativeHandle, useRef } from 'react'
import { Linking, StyleSheet, ViewStyle } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { ITabBarTabsRef, TabBarTabs } from './tab-bar-tabs'
import { ImageStyle } from 'react-native'
import { getImage, STATIC_IMAGE_CONFIG_BASE_URL } from '@assets'
import { RootNavigation } from '@utils'
import { IPSLTabBarProps } from '../psl-navigator'
import { TextStyle } from 'react-native'

const styles = StyleSheet.create({

  ImageHeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: PSL_HOME_BANNER_HEIGHT
  } as ImageStyle,

  HandBookWrap: {
    backgroundColor: colors.palette.blueEFF6,
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    gap: 4,
    position: 'absolute',
    right: 16,
    bottom: 16,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HandBookText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 12,
    color: colors.palette.blue06
  } as TextStyle,

  HeaderTitle: {
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle
})

interface IImageHeaderProps {
  scrollY: SharedValue<number>
}

const ImageHeader: FC<IImageHeaderProps> = (props) => {
  const { scrollY } = props

  const translateStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -scrollY.value }]
  }))

  const downloadPSLHandbook = useCallback(() => {
    Linking.openURL(`${STATIC_IMAGE_CONFIG_BASE_URL}/psl/psl-handbook.pdf`)
  }, [])

  return (
    <Reanimated.View style={styles.ImageHeaderContainer} pointerEvents={'box-none'}>
      <Reanimated.Image style={[styles.ImageHeaderContainer, translateStyle]} source={getImage('psl_main_banner')} />
      <CustomPressable onPress={downloadPSLHandbook} style={[styles.HandBookWrap, translateStyle]}>
        <CustomText style={styles.HandBookText}>Handbook</CustomText>
        <Icon name='icon-save' size={12} color={colors.palette.blue06} />
      </CustomPressable>
    </Reanimated.View>
  )
}

export interface ITabBarRef {
  setSelectedIndex?: (index: number) => void
}

interface TabBarProps extends IPSLTabBarProps {
  scrollY: SharedValue<number>
}

export const TabBar = forwardRef((props: TabBarProps, ref: Ref<ITabBarRef>) => {
  const { pslTabs, onPress, scrollY, initialTab } = props
  const tabBarTabsRef = useRef<ITabBarTabsRef | null>(null)

  useImperativeHandle(ref, () => ({ setSelectedIndex: tabBarTabsRef.current?.setSelectedIndex  }))
  return (
    <>
      <ImageHeader scrollY={scrollY} />
      <ScreenHeaderScrollable
        dividerOffset={60}
        scrollY={scrollY}
        scrollableHeaderBackgroundStyle={{ backgroundColor: colors.palette.blue04 }}
        backButtonColor={colors.palette.whiteFF}
        onBackButtonPress={() => RootNavigation.goBack()}
        title={'Poker Sports League'}
        containerBackgroundColor={colors.palette.blue04}
        fadeTitleOnScroll={true}
        hitSlop={{ bottom: 0, left: 0, right: 0, top: 0 }}
        titleStyle={styles.HeaderTitle}
      />
      <TabBarTabs ref={tabBarTabsRef} pslTabs={pslTabs} initialTab={initialTab} onPress={onPress} scrollY={scrollY} />
    </>
  )
})
