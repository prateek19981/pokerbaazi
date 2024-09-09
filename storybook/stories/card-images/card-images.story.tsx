import React, { JSX, useCallback, useState } from 'react'
import { FlatList, View, ViewStyle } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { CustomFastText, IconCard, Switch } from '@components'
import { makeTopTabBarScreenOptions } from '@navigation'
import { colors, darkColors } from '@theme'
import { Device } from '@utils'

import { AllCards, CardType, DeckType } from '../../../app/assets/images/images-poker-cards'
import { makeStyles } from './card-images.styles'

const CardImagesTabs = createMaterialTopTabNavigator()

interface ICardImagesTab {
  name: string
  deckType: DeckType
}

const tabs: ICardImagesTab[] = [
  { name: 'Classic', deckType: 'classic' },
  { name: 'Big Foot', deckType: 'bigFoot' },
  { name: 'Four Color', deckType: 'fourColor' },
  { name: 'Full Color', deckType: 'fullColor' },
  { name: 'Tab Icons', deckType: 'tabIcons' }
]

interface ICardTabScreen {
  deckType: DeckType
}

interface ICard {
  deckType: DeckType
  cardType: CardType
  styles: { [key: string]: ViewStyle }
}
const Card = (props: ICard): JSX.Element => {
  const { cardType, deckType, styles } = props
  return (
    <View style={styles.CardContainer}>
      <IconCard cardType={cardType} deckType={deckType} style={styles.Card} />
      <CustomFastText style={styles.CardName}>{`${deckType}-${cardType}`}</CustomFastText>
    </View>
  )
}

const CardTabScreen = (props: ICardTabScreen): JSX.Element => {
  const { deckType } = props

  const [isDark, setIsDark] = useState(false)
  const styles = makeStyles(isDark ? darkColors : colors)

  const onToggleDarkMode = useCallback((value: boolean) => {
    setIsDark(value)
  }, [])

  const renderItem = useCallback(({ item }) => <Card deckType={deckType} cardType={item} styles={styles} />, [deckType, styles])

  return (
    <View style={styles.TabContainer}>
      <View style={styles.SwitchContainer}>
        <CustomFastText style={styles.DarkModeText}>Dark Mode</CustomFastText>
        <Switch value={isDark} onValueChange={onToggleDarkMode} />
      </View>
      <FlatList
        data={[...AllCards]}
        keyExtractor={(cardType: CardType) => `${deckType}-${cardType}`}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContainer}
        numColumns={2}
        extraData={isDark}
      />
    </View>
  )
}

export const CardImagesStory = (): JSX.Element => {

  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, false, true, 5)

  const styles = makeStyles(colors)

  return (
    <View style={styles.ScreenContainer}>
      <CardImagesTabs.Navigator
        screenOptions={topTabBarScreenOptions}
        initialLayout={{ width: Device.screenWidth, height: 100 }}
        sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
      >
        {tabs.map(({ name, deckType }) => {
          const Component = (): JSX.Element => <CardTabScreen deckType={deckType} />
          return <CardImagesTabs.Screen name={name} key={name} component={Component} />
        })}
      </CardImagesTabs.Navigator>

    </View>
  )
}
