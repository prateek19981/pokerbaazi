import React from 'react'
import { View } from 'react-native'
import { CustomImage, Icon, CustomFastText, CustomPressable } from '@components'
import { styles } from './m-site-section-body-list.styles'

export interface MSiteSectionBodyListProps {
  section: any
  navigateTo: FunctionType
}

const MSiteBodyListItem = ({ bodyListItemStyle, item, itemTextContainerStyle, navigateTo }) => {
  const MSiteBodyListItemLeftComponent = ({ itemLeftComponent }) => {
    if (itemLeftComponent) {
      const { height, width } = itemLeftComponent.itemLeftComponentContainerStyle ?? {}
      const customImageSyles =
        height && width
          ? {
              height: height - 12,
              width: width - 12,
            }
          : {}

      return (
        <View style={[styles.ItemLeftComponentContainer, itemLeftComponent.itemLeftComponentContainerStyle]}>
          {itemLeftComponent.imageSection && (
            <CustomImage
              source={{ uri: itemLeftComponent.imageSection?.imageUrl || '' }}
              style={[styles.ItemLeftComponentImage, customImageSyles, itemLeftComponent.imageSection?.imageStyle]}
            />
          )}
        </View>
      )
    }
    return null
  }

  const MSiteBodyListItemRightComponent = ({ itemRightComponent }) => {
    return (
      itemRightComponent?.icon && (
        <Icon
          name={itemRightComponent.icon?.iconName || 'ios-arrow-forward'}
          style={[styles.ItemRightComponentIcon, itemRightComponent.icon?.iconStyle]}
        />
      )
    )
  }

  return (
    <CustomPressable disabled={!item.sectionRedirection} style={bodyListItemStyle} onPress={() => navigateTo(item?.sectionRedirection)}>
      <View style={styles.BodyListLeftAndTextContainer}>
        <MSiteBodyListItemLeftComponent itemLeftComponent={item?.itemLeftComponent} />
        {item?.itemText && <CustomFastText style={itemTextContainerStyle}>{item?.itemText}</CustomFastText>}
      </View>
      <MSiteBodyListItemRightComponent itemRightComponent={item?.itemRightComponent} />
    </CustomPressable>
  )
}

export const MSiteSectionBodyList = (props: MSiteSectionBodyListProps) => {
  const { section, navigateTo } = props

  if (section.body && section.items) {
    const { body, items } = section
    return (
      <View style={[styles.BodyListContainer, body.bodyListContainerStyle]}>
        {items.map((item, index) => {
          return (
            <MSiteBodyListItem
              key={index}
              bodyListItemStyle={[styles.BodyListItem, body.bodyListItemStyle]}
              item={item}
              itemTextContainerStyle={[styles.ItemTextContainer, section.itemTextContainerStyle]}
              navigateTo={navigateTo}
            />
          )
        })}
      </View>
    )
  }
}
