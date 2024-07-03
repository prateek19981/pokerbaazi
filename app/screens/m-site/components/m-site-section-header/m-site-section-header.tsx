import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomImage, CustomPressable } from '@components'
import { styles } from './m-site-section-header.styles'
import { getImage } from '@assets'

export interface MSiteSectionHeaderProps {
  header: any
  navigateTo: FunctionType
}

const MainTitle = ({ headerText, headerTextContainerStyle, headerTextStyle }) => {
  if (headerText) {
    return (
      <View style={[styles.HeaderTextContainer, headerTextContainerStyle]}>
        <CustomFastText style={[styles.HeaderText, headerTextStyle]}>{headerText}</CustomFastText>
      </View>
    )
  }
  return null
}

const MSiteHeaderLeftComponent = ({ headerLeftComponent }) => {
  if (headerLeftComponent?.imageSection?.imageSource) {
    const { imageSection } = headerLeftComponent
    const customImageSource: any = imageSection.imageUri ? { uri: imageSection.imageSource } : getImage(imageSection.imageSource)
    return (
      <View style={[styles.LeftImageContainer, imageSection.imageContainerStyle]}>
        <CustomImage source={customImageSource || ''} style={[styles.LeftImage, imageSection.imageStyle]} />
      </View>
    )
  }
  return null
}

const MSiteHeaderRightComponent = ({ headerRightComponent }) => {
  if (headerRightComponent?.imageSection?.imageSource) {
    const { imageSection } = headerRightComponent
    const customImageSource: any = imageSection.imageUri ? { uri: imageSection.imageSource } : getImage(imageSection.imageSource)
    return (
      <View style={[styles.RightImageContainer, imageSection.imageContainerStyle]}>
        <CustomImage source={customImageSource || ''} style={[styles.RightImage, imageSection.imageStyle]} />
      </View>
    )
  }
  return null
}

const MSiteSectionHeaderComponent: FunctionComponent<MSiteSectionHeaderProps> = (props) => {
  const { header, navigateTo } = props

  return (
    <CustomPressable disabled={!header?.sectionRedirection} onPress={() => navigateTo(header?.sectionRedirection)}>
      <View style={[styles.Container, header?.headerContainer]}>
        <MSiteHeaderLeftComponent headerLeftComponent={header?.headerLeftComponent} />
        <MainTitle
          headerText={header?.headerText}
          headerTextContainerStyle={header?.headerTextContainerStyle}
          headerTextStyle={header?.headerTextStyle}
        />
        <MSiteHeaderRightComponent headerRightComponent={header?.headerRightComponent} />
      </View>
    </CustomPressable>
  )
}

export const MSiteSectionHeader = memo(MSiteSectionHeaderComponent)
