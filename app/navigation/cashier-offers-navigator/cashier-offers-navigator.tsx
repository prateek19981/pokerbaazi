import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './cashier-offers-navigator.styles'
import { AllOffersList } from '../../screens/cashier-offers/offer-components/all-offer/all-offers'
import { MYOffersList } from '../../screens/cashier-offers/offer-components/my-offer/my-offer'
import { colors } from '@theme'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'ALL OFFERS', component: AllOffersList, },
  { name: 'MY OFFERS', component: MYOffersList, },
]

export interface CashierOffersTopNavigatorProps {
}

export const CashierOffersTopNavigator: React.FunctionComponent<CashierOffersTopNavigatorProps> = (props) => {

  return (
    <Tab.Navigator
      initialLayout={styles.InitialLayout}
      screenOptions={{
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.grey9E,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        lazy: true
      }}
    >
      {tabs.map(tab => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}
