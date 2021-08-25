import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { HeaderProps } from './header.props'
import { useNavigation } from '@react-navigation/core'
import { styles } from './header.style'

const Header: React.FunctionComponent<HeaderProps> = (props) => {
  const { title, navigationScreen, style } = props
  const navigation = useNavigation()
  return (
    <View style={[style, styles.Container] }>
      <Text style={styles.HeaderTitle}>{title}</Text>
      <Text style={styles.ViewAll}
        onPress={() => navigation.navigate(`${navigationScreen}`)}>View all →</Text>
    </View>
  )
}

export const HeaderSection = memo(Header)
