import React, { FunctionComponent, useEffect, useState } from 'react'
import { Text, TouchableOpacity, Vibration, View } from 'react-native'
import { CardView, CustomImage, OverlapCardHolder, ScreenHeader, useToaster } from '@components'
import { colors, Icon } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Tabs } from './components/tabs/tabs'
import { styles } from './drawer-hand-history-item-modal.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Summary } from './components/summary/summary'
import { Detail } from './components/detail/detail'
import { convertNumberToCommasKLC, images } from '@utils'

const Tab = createMaterialTopTabNavigator()
const ScreenId = 'HandHistoryModal'
const upArrow = images['image_up_arrow']
const downArrow = images['image_down_arrow']

interface DrawerHandHistoryItemModalProps {}

export const DrawerHandHistoryItemModal: FunctionComponent<DrawerHandHistoryItemModalProps> = observer((props) => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { selectedHandIndex, getHandHistoryDetail, handsHistory } = rootStore.GamingHistoryStore
  const {
    handId,
    startDateTime,
    playerCards,
    tableCards,
    tableRitCards,
    winLoss,
    tableRit,
  } = handsHistory.hands[selectedHandIndex]

  useToaster(ScreenId, rootStore.GamingHistoryStore)
  useEffect(() => { getHandHistoryDetail(ScreenId) }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={`Hand ID: ${handId}`}
        leftComponent={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name={'header-cross'} size={28} color={colors.palette.white} />
          </TouchableOpacity>
        }
      />
      <View style={styles.ItemConatiner}>
        <View style={styles.ItemHeader}>
          <Text style={styles.ItemLeftText}>Hand ID: <Text style={styles.HandIdText}>{handId}</Text></Text>
          <View style={styles.TimeContainer}>
            <Icon size={14} name={'watch'} color={colors.palette.black00} />
            <Text style={styles.ItemRightText}>{startDateTime}</Text>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[playerCards]}/>
            <Text style={styles.CardInfoDescText}>My Cards</Text>
          </View>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[tableCards, tableRitCards]}/>
            <Text style={styles.CardInfoDescText}>Board Cards</Text>
          </View>
          <View style={styles.TextInfoWrapper}>
            <View style={styles.RowCenter}>
              <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
              <CustomImage source={+winLoss > 0 ? upArrow : downArrow} style={styles.ArrowIcon}/>
            </View>
            <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
          </View>
        </View>
      </View>
      <Tab.Navigator
        screenOptions={{
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarActiveTintColor: colors.palette.blue04,
          tabBarInactiveTintColor: colors.palette.grey9E,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarPressColor: colors.palette.transparent,
          tabBarBounces: true,
          tabBarScrollEnabled: true,
          tabBarItemStyle: styles.TabBarContentContainerStyle
        }}
      >
        <Tab.Screen name={'SUMMARY'} component={Summary}/>
        <Tab.Screen name={'DETAILS'} component={Detail}/>
      </Tab.Navigator>
    </View>
  )
})
