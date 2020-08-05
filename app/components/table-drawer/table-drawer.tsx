import React, { useState } from 'react'
import { Image, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'

import { TableDrawerProps } from './table-drawer.props'
import styles from './table-drawer.styles'
import Presets from './table-drawer.presets'

import ExitIcon from './assets/exit-icon.svg'
import ReBuyIcon from './assets/re-buy-icon.svg'
import ArrowIcon from './assets/arrow.svg'
import DropDownArrow from './assets/dropdown-arrow.svg'
import images from '../lobby-drawer/assets'

export const TableDrawerContent: React.FunctionComponent<TableDrawerProps> = (props) => {
  const [isShowDropDown, triggerDropDown] = useState(false)
  const [itemsList, setActiveItems] = useState(Presets.type7.item6.items)

  const onPressLogout = () => {
    console.warn('on press logout')
  }

  const updateActiveItems = (index) => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const getUserAvatarSource = themeEngineObject => {
    let source = images.avatar1
    if (themeEngineObject) {
      const imageNumber = themeEngineObject.avatarImage
      const indexAvatar = imageNumber % 9
      source = images[`avatar${indexAvatar || 1}`]
    }
    return source
  }

  const contentData = Presets.type7

  return (
    <SafeAreaView
      edges={Platform.OS === 'ios' ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
      style={styles.Wrapper}
    >
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.ParentContainer}>
          <Image
            style={styles.UserAvatar}
            source={getUserAvatarSource(1)}
          />
          <View style={styles.UserNameContainer}>
            <Text style={styles.UserLevel}>{'username'}</Text>
            <View style={styles.UserLevelImageTextContainer}>
              <Image style={styles.UserLevelImage} source={images.userLevel}/>
              <Text style={styles.UserLevel}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </View>
        <View style={styles.Separator}/>
        <ScrollView>
          <View>
            {
              contentData.item1 &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item1.icon/>
                <Text style={styles.DrawerListText}>{contentData.item1.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item2 &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item2.icon/>
                <Text style={styles.DrawerListText}>{contentData.item2.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item2a &&
              <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
                <contentData.item2a.icon/>
                <Text style={styles.DrawerListText}>{contentData.item2a.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item3 &&
              <TouchableOpacity
                onPress={() => triggerDropDown(!isShowDropDown)}
                style={styles.DrawerRowContainer}
              >
                <View style={styles.RightRowContainer}>
                  <contentData.item3.icon/>
                  <Text style={styles.DrawerListText}>{contentData.item3.name}</Text>
                </View>
                <View style={styles.LeftRowContainer}>
                  <DropDownArrow style={isShowDropDown ? styles.DropDownOpenIcon : styles.DropDownCloseIcon}/>
                </View>
              </TouchableOpacity>
            }
            {
              isShowDropDown &&
              <View style={styles.DropDownContainer}>
                {
                  [1, 2, 3].map((value, index) => {
                    return (
                      <TouchableOpacity key={`item-${index}`} style={styles.DrawerIconTextContainer}>
                        <Text style={styles.DrawerListText}>- Item {index + 1}</Text>
                      </TouchableOpacity>
                    )
                  })
                }
              </View>
            }
            {
              contentData.item3 &&
              <TouchableOpacity style={styles.DrawerIconTextContainer}>
                <contentData.item4.icon/>
                <Text style={styles.DrawerListText}>{contentData.item4.name}</Text>
              </TouchableOpacity>
            }
            {
              contentData.item3 &&
              <TouchableOpacity style={styles.DrawerIconTextContainer}>
                <contentData.item5.icon/>
                <Text style={styles.DrawerListText}>{contentData.item4.name}</Text>
              </TouchableOpacity>
            }
            <View style={styles.Separator}/>
            {
              itemsList.map((item, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => updateActiveItems(index)}
                    key={`item-${index}`}
                    style={styles.DrawerRowContainer}
                  >
                    <View style={styles.RightRowContainer}>
                      <ReBuyIcon/>
                      <Text style={styles.DrawerListText}>{item.name}</Text>
                    </View>
                    <View style={styles.LeftRowContainer}>
                      <Image
                        style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                        source={require('./assets/checkbox-icon.png')}
                      />
                    </View>
                  </TouchableOpacity>
                )
              })
            }
            <View style={styles.Separator}/>
            <TouchableOpacity
              onPress={onPressLogout}
              style={styles.LastDrawerIconTextContainer}
            >
              <ExitIcon/>
              <Text style={styles.DrawerListText}>Exit</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </DrawerContentScrollView>
    </SafeAreaView>
  )
}
