import React, { FunctionComponent, memo } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './home-screen-section-header.styles'
import { Animated, Text, View } from 'react-native'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import SectionRedirection from '../../common-assets/section-redirection.svg'
import { LangToggle } from '../../lang-toggle'

export interface HomeScreenSectionHeaderProps {
  section: any
  customMainTitleStyle: any
  customSubTitleStyle: any
  customRedirectionContainerStyle: any
  customRedirectionTextStyle: any
  customRedirectionIconStyle: any
  navigateTo: FunctionType
}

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

  const animatedButtonScale = new Animated.Value(1)

  const customHeaderMainTitleStyle = section.mainTitleStyle
    ? { ...customMainTitleStyle, ...section.mainTitleStyle }
    : customMainTitleStyle
  const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

  const customHeaderSubTitleStyle = section.subTitleStyle
    ? { ...customSubTitleStyle, ...section.subTitleStyle }
    : customSubTitleStyle
  const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

  const onPressIn = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 0.95,
      useNativeDriver: true,
      duration: 150,
    }).start()
  }

  const onPressOut = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 1,
      useNativeDriver: true,
      duration: 100,
    }).start()
  }

  const animatedScaleStyle = {
    transform: [{ scale: animatedButtonScale }],
  }

  return (
    <>
      <View style={styles.SectionHeader}>
        <View style={styles.SectionHeaderTextContainer}>
          {!(section.mainTitle === '') && <Text style={headerMainTitleStyle}>{section.mainTitle}</Text>}
          {!(section.subTitle === '') && <Text style={headerSubTitleStyle}>{section.subTitle}</Text>}
        </View>
        {section.sectionRedirection?.redirectionAvailable ? (
          <CustomTouchableOpacity
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={() => { navigateTo(section.sectionRedirection.deeplinkParams, section.key) }}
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
                <Text
                  style={[
                    styles.SectionRedirectionText,
                    section.sectionRedirection.redirectionTextStyle
                      ? section.sectionRedirection.redirectionTextStyle
                      : customRedirectionTextStyle,
                  ]}
                >
                  {section.sectionRedirection?.redirectionText}
                </Text>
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
