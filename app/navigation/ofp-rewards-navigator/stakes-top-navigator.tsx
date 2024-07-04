import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect } from 'react'

import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { StakeListView } from '../../screens/ofc-rewards/components/stake-list-view'
import { makeTopTabBarScreenOptions, makeStyles } from './stakes-top-navigator.styles'
import { CustomTabBarLabel } from './components/tab-screen-option'
import { DailyMissionsShimmer } from '../../screens/ofc-rewards/components/daily-missions-shimmer'
import { TABS_VISIBLE_IN_SCREEN, getSlabsValue, addRupeeSymbolToStack, OFC_REWARD_TAB_BAR_HEIGHT } from '@constants'

const Tab = createMaterialTopTabNavigator()
interface StakesTopNavigatorProps {
  selectedCategory?: string
}
export const StakesTopNavigator: React.FunctionComponent<StakesTopNavigatorProps> = observer((props: StakesTopNavigatorProps) => {
  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors)

  const {
    fetchPromotionsDetail,
    updateLoaderValue,
    updatePromotionData,
    updateSelectedRedeemCategory,
    showLoader,
    selectedRedeemCategory,
    selectedPromotionData,
  } = store.OfcRewardsStore
  const lazyPlaceholder = () => <DailyMissionsShimmer containerStyle={styles.ShimmerContainer} />
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, TABS_VISIBLE_IN_SCREEN, OFC_REWARD_TAB_BAR_HEIGHT, { lazyPlaceholder })
  const { selectedCategory } = props
  const { categoriesList } = selectedPromotionData
  const initialRoute = categoriesList.length > 0 && categoriesList.findIndex((item) => item.ofcPromotionCategory === selectedCategory)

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
    <>
      {categoriesList.length > 0 ? (
        <>
          <Tab.Navigator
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
              backgroundColor: colors.screenBackgroundColorHigh,
            }}
          >
            {categoriesList.map((item, index) => {
              const name = item.ofcPromotionCategory
              const stack: string = addRupeeSymbolToStack(item.blinds)
              return (
                <Tab.Screen
                  key={name}
                  name={`OFC_STAKE_${index}`}
                  options={{
                    tabBarLabel: ({ focused }) => <CustomTabBarLabel options={{ tabName: name, tabNumber: stack, focused }} />,
                  }}
                >
                  {() => <StakeListView fetchOfcDetailData={() => fetchData(name)} selectedCategory={name} selectedStack={item.blinds} />}
                </Tab.Screen>
              )
            })}
          </Tab.Navigator>
          {showLoader && <DailyMissionsShimmer />}
        </>
      ) : (
        <DailyMissionsShimmer isFullScreen />
      )}
    </>
  )
})
