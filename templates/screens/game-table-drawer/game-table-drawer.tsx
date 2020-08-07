import React, { useEffect, useState } from 'react'
import { Image, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'

import { CarouselScreen } from '../index'
import { GameTableDrawerProps } from './game-table-drawer.props'
import styles from './game-table-drawer.styles'

import LobbyIcon from './assets/lobby-icon.svg'
import StepAwayIcon from './assets/step-away.svg'
import TableSettingsIcon from './assets/table-settings.svg'
import TableThemesIcon from './assets/table-themes.svg'
import ExitIcon from './assets/exit-icon.svg'
import ReBuyIcon from './assets/re-buy-icon.svg'
import ArrowIcon from './assets/arrow.svg'
import DropDownArrow from './assets/dropdown-arrow.svg'
import { colors } from '../../../app/theme'
import images from '../lobby-drawer/assets'

const ITEMS = [
  {
    name: 'Auto Re-buy',
    isActive: false,
  },
  {
    name: 'Auto 2x Re-buy',
    isActive: false,
  },
  {
    name: 'Auto Add-on',
    isActive: false,
  },
]

function CustomDrawerContent(props) {
  const [isShowDropDown, triggerDropDown] = useState(false)
  const [itemsList, setActiveItems] = useState(ITEMS)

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

  return (
    <SafeAreaView
      edges={Platform.OS === 'ios' ? ['top', 'right', 'bottom', 'left'] : ['top', 'right', 'left']}
      style={styles.Wrapper}
    >
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.UserInfoContainer}>
          <Image
            style={styles.UserAvatar}
            source={getUserAvatarSource(1)}
          />
          <View style={styles.UserNickname}>
            <Text style={styles.UserLevelText}>{'username'}</Text>
            <View style={styles.UserLevelText}>
              <Image style={styles.UserLevelIcon} source={images.userLevel}/>
              <Text style={styles.UserLevelText}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </View>
        <View style={styles.Separator}/>
        <ScrollView>
          <View>
            <TouchableOpacity style={styles.FirstDrawerIconTextContainer}>
              <LobbyIcon/>
              <Text style={styles.MenuItemText}>Lobby</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => triggerDropDown(!isShowDropDown)}
              style={styles.DrawerRowContainer}
            >
              <View style={styles.RightRowContainer}>
                <StepAwayIcon/>
                <Text style={styles.MenuItemText}>Sit Out</Text>
              </View>
              <View style={styles.LeftRowContainer}>
                <DropDownArrow style={isShowDropDown ? styles.DropDownOpenIcon : styles.DropDownCloseIcon}/>
              </View>
            </TouchableOpacity>
            {
              isShowDropDown &&
              <View style={styles.DropDownContainer}>
                {
                  [1, 2, 3].map((value, index) => {
                    return (
                      <TouchableOpacity key={`item-${index}`} style={styles.MenuItem}>
                        <Text style={styles.MenuItemText}>- Item {index + 1}</Text>
                      </TouchableOpacity>
                    )
                  })
                }
              </View>
            }
            <TouchableOpacity style={styles.MenuItem}>
              <TableSettingsIcon/>
              <Text style={styles.MenuItemText}>Table Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <TableThemesIcon/>
              <Text style={styles.MenuItemText}>Table Themes</Text>
            </TouchableOpacity>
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
                      <Text style={styles.MenuItemText}>{item.name}</Text>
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
              <Text style={styles.MenuItemText}>Exit</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </DrawerContentScrollView>
    </SafeAreaView>
  )
}

const Drawer = createDrawerNavigator()

export const GameTableDrawer: React.FunctionComponent<GameTableDrawerProps> = () => {
  const [isInitRender, setInitRender] = useState(true)

  useEffect(() => {
    setInitRender(false)
  }, [])

  return (
    <Drawer.Navigator
      drawerStyle={{ opacity: isInitRender ? 0 : 1 }}
      drawerContentOptions={{
        activeTintColor: colors.palette.pinkE9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="game-table-drawer" component={CarouselScreen}/>
    </Drawer.Navigator>
  )
}
