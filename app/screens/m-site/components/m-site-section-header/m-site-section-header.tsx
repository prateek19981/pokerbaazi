import React, { FunctionComponent, JSX, memo } from 'react'
import { View, ViewStyle } from 'react-native'
import { CustomFastText, CustomImage, CustomImageSource, CustomPressable } from '@components'
import { styles } from './m-site-section-header.styles'
import { getImage } from '@assets'

export interface MSiteSectionHeaderProps {
  header: ObjectType
  navigateTo: FunctionType
}

const MainTitle = ({ headerText, headerSubText, headerTextContainerStyle, headerTextStyle, headerSubTextStyle }): JSX.Element | null => {
  if (headerText) {
    return (
      <View style={[styles.HeaderTextContainer, headerTextContainerStyle]}>
        <CustomFastText style={[styles.HeaderText, headerTextStyle]}>{headerText}</CustomFastText>
        <CustomFastText style={[styles.HeaderSubText, headerSubTextStyle]}>{headerSubText}</CustomFastText>
      </View>
    )
  }
  return null
}

const MSiteHeaderLeftComponent = ({ headerLeftComponent }): JSX.Element | null => {
  if (headerLeftComponent?.imageSection?.imageSource) {
    const { imageSection } = headerLeftComponent
    const customImageSource: CustomImageSource = imageSection.imageUri ? { uri: imageSection.imageSource } : getImage(imageSection.imageSource)
    if (customImageSource) {
      return (
        <View style={[styles.LeftImageContainer, imageSection.imageContainerStyle]}>
          <CustomImage source={customImageSource} style={[styles.LeftImage, imageSection.imageStyle]} />
        </View>
      )
    }
  }
  return null
}

const MSiteHeaderRightComponent = ({ headerRightComponent }): JSX.Element | null => {
  if (headerRightComponent?.imageSection?.imageSource) {
    const { imageSection } = headerRightComponent
    const customImageSource: CustomImageSource = imageSection.imageUri ? { uri: imageSection.imageSource } : getImage(imageSection.imageSource)
    if (customImageSource) {
      return (
        <View style={[styles.RightImageContainer, imageSection.imageContainerStyle]}>
          <CustomImage source={customImageSource} style={[styles.RightImage, imageSection.imageStyle]} />
        </View>
      )
    }
  }
  return null
}

const MSiteSectionHeaderComponent: FunctionComponent<MSiteSectionHeaderProps> = (props) => {
  const { header, navigateTo } = props

  return (
    <CustomPressable disabled={!header?.sectionRedirection} onPress={() => navigateTo(header?.sectionRedirection)}>
      <View style={[styles.Container, header?.headerContainer as ViewStyle]}>
        <MSiteHeaderLeftComponent headerLeftComponent={header?.headerLeftComponent} />
        <MainTitle
          headerText={header?.headerText}
          headerSubText={header?.headerSubText}
          headerTextContainerStyle={header?.headerTextContainerStyle}
          headerTextStyle={header?.headerTextStyle}
          headerSubTextStyle={header?.headerSubTextStyle}
        />
        <MSiteHeaderRightComponent headerRightComponent={header?.headerRightComponent} />
      </View>
    </CustomPressable>
  )
}

export const MSiteSectionHeader = memo(MSiteSectionHeaderComponent)
