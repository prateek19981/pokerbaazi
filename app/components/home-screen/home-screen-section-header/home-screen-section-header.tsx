import React, { FunctionComponent, memo, useRef } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../../custom-native-components'
import { LangToggle } from '../../lang-toggle'

import SectionRedirection from '../../common-assets/section-redirection.svg'

import { makeStyles } from './home-screen-section-header.styles'

export interface HomeScreenSectionHeaderProps {
  section: any
  customMainTitleStyle: any
  customSubTitleStyle: any
  customRedirectionContainerStyle: any
  customRedirectionTextStyle: any
  customRedirectionIconStyle: any
  navigateTo: FunctionType
}

const TimingInConfig = { duration: 100 }
const TimingOutConfig = { duration: 300 }

const HomeScreenSectionHeaderComponent: FunctionComponent<HomeScreenSectionHeaderProps> = (props) => {
  const {
    section,
    customMainTitleStyle,
    customSubTitleStyle,
    customRedirectionContainerStyle,
    customRedirectionTextStyle,
    customRedirectionIconStyle,
    navigateTo,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedButtonScale = useSharedValue(1)
  const onPressIn = useRef(() => { animatedButtonScale.value = withTiming(0.9, TimingInConfig) }).current
  const onPressOut = useRef(() => { animatedButtonScale.value = withTiming(1, TimingOutConfig) }).current
  const animatedScaleStyle = useAnimatedStyle(() => {
    const scale = animatedButtonScale.value
    return { transform: [{ scale }] }
  })

  const onItemPress = useRef(() => { navigateTo(section.sectionRedirection.deeplinkParams, section.key) }).current

  const customHeaderMainTitleStyle = section.mainTitleStyle
    ? { ...customMainTitleStyle, ...section.mainTitleStyle }
    : customMainTitleStyle
  const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

  const customHeaderSubTitleStyle = section.subTitleStyle
    ? { ...customSubTitleStyle, ...section.subTitleStyle }
    : customSubTitleStyle
  const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }
  return (
    <>
      <View style={styles.SectionHeader}>
        <View style={styles.SectionHeaderTextContainer}>
          {!(section.mainTitle === '') && <CustomText style={headerMainTitleStyle}>{section.mainTitle}</CustomText>}
          {!(section.subTitle === '') && <CustomText style={headerSubTitleStyle}>{section.subTitle}</CustomText>}
        </View>
        {section.sectionRedirection?.redirectionAvailable ? (
          <CustomTouchableOpacity
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={onItemPress}
          >
            <Animated.View
              style={[
                animatedScaleStyle,
                styles.SectionHeaderRedirectionContainer,
                section.sectionRedirection.redirectionContainerStyle
                  ? section.sectionRedirection.redirectionContainerStyle
                  : customRedirectionContainerStyle,
              ]}
            >
              {!(section.sectionRedirection?.redirectionText === '') && (
                <CustomText
                  style={[
                    styles.SectionRedirectionText,
                    section.sectionRedirection.redirectionTextStyle
                      ? section.sectionRedirection.redirectionTextStyle
                      : customRedirectionTextStyle,
                  ]}
                >
                  {section.sectionRedirection?.redirectionText}
                </CustomText>
              )}
              <SectionRedirection
                fill={customRedirectionIconStyle?.fill || '#000'}
                width={customRedirectionIconStyle?.width || 20}
              />
            </Animated.View>
          </CustomTouchableOpacity>
        ) : section.key === 'LEARN_VIDEOS' ? (
          <LangToggle />
        ) : null}
      </View>
    </>
  )
}

export const HomeScreenSectionHeader = memo(HomeScreenSectionHeaderComponent)
