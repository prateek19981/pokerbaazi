import { CustomFastText, CustomTouchableOpacity } from '@components'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import React, { FC } from 'react'
import { makeStyles } from './powered-by.styles'

export const PoweredBy: FC = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const onPoweredByPress = (): void => {
    navigation.navigate('LobbyNavigator', { screen: 'PokerShots' })
  }

  return (
    <CustomTouchableOpacity style={styles.PoweredByContainer} onPress={onPoweredByPress}>
      <CustomFastText style={styles.PoweredByText}>{'Powered By PokerShots ->'}</CustomFastText>
    </CustomTouchableOpacity>
  )
}
