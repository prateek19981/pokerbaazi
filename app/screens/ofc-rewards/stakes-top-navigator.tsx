import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect, useState } from 'react'

import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { OfcPromotionsDetailDataResponse } from './ofc-promotion-screen'
import { StakeListView } from './stake-list-view'
import { makeTopTabBarScreenOptions, makeStyles, TAB_BAR_DEFAULT_HEIGHT } from './stakes-top-navigator.styles'
import { CustomTabBarLabel } from './tab-screen-options'
import { DailyMissionsShimmer } from './components/daily-missions-shimmer'

const Tab = createMaterialTopTabNavigator()
interface StakesTopNavigatorProps{
  selectedCategory?: string
}
const getSlabsValue = (slabList: Array<any>) => {
  return slabList
    .reduce((slabFirstValues, slabItem) => {
      return slabFirstValues + slabItem.slabStart.toString() + ','
    }, '')
    .slice(0, -1)
}
export const StakesTopNavigator: React.FunctionComponent<StakesTopNavigatorProps> = observer((props:StakesTopNavigatorProps) => {

  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors)

  const { fetchPromotionsDetail, updateLoaderValue, updatePromotionData, updateSelectedRedeemCategory, showLoader, selectedRedeemCategory, selectedPromotionData } = store.OfcRewardsStore
  const lazyPlaceholder = () => <DailyMissionsShimmer containerStyle={styles.ShimmerContainer} />
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2.9, TAB_BAR_DEFAULT_HEIGHT, { lazyPlaceholder })
  const { selectedCategory } = props
  const { categoriesList } = selectedPromotionData
  const initialRoute = categoriesList.length > 0 && categoriesList.findIndex(item => item.ofcPromotionCategory === selectedCategory)

  const fetchData = async (category) => {
    if (category) {
      updateLoaderValue(true)
      const promotionsResponse = await fetchPromotionsDetail(category)
      if (promotionsResponse?.msg) {
        updatePromotionData(promotionsResponse.msg)
        updateLoaderValue(false)
        const coins = promotionsResponse.msg.coinBalance
        const slab = getSlabsValue(promotionsResponse.msg.slabsList)
        const stakeCategory = category
        trackEventCleverTap(TRACK_EVENTS.OFCM_TAB_CLICKED, store.AuthStore, {
          coins,
          slabs: slab,
          stake_category: stakeCategory,
        })
      }
    }
  }

  useEffect(() => {
    updateSelectedRedeemCategory(selectedCategory)
  }, [])

  return (
    categoriesList.length > 0
      ? <><Tab.Navigator

      initialRouteName={`OFC_STAKE_${initialRoute}`}
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      screenListeners={({ route }) => ({
        tabPress: () => {
          const index = route.name.replace('OFC_STAKE_', '')
          updateSelectedRedeemCategory(categoriesList[index].ofcPromotionCategory)
          fetchData(categoriesList[index].ofcPromotionCategory)
        },
        swipeEnd: () => {
          const index = route.name.replace('OFC_STAKE_', '')
          if (selectedRedeemCategory !== categoriesList[index].ofcPromotionCategory) {
            updateSelectedRedeemCategory(categoriesList[index].ofcPromotionCategory)
            fetchData(categoriesList[index].ofcPromotionCategory)
          }
        },
      })}

      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorHigh
      }}
    >
      { categoriesList.map((item, index) => {
        const name = item.ofcPromotionCategory
        const stack: string = item.blinds
        return (
          <Tab.Screen
            key={name}
            name={`OFC_STAKE_${index}`}

            options={{
              tabBarLabel: ({ focused }) => <CustomTabBarLabel options={{ tabName: name, tabNumber: stack, focused }} />,
            }}
            >
              {
                () =>
                  (<StakeListView fetchOfcDetailData={() => fetchData(name)} selectedCategory={name} selectedStack={item.blinds} />)
              }
            </Tab.Screen>

        )
      })
      }
    </Tab.Navigator>
    {showLoader && <DailyMissionsShimmer />}

      </>
      : <DailyMissionsShimmer isFullScreen />
  )
}
)
