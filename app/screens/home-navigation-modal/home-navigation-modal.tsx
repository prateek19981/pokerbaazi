import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { styles } from './home-navigation-modal.styles'
import { BlurView } from 'expo-blur'
import { colors, Icon } from '@theme'

export interface ModalProps {
  activeRoute: string
}

export const HomeNavigationModal: React.FunctionComponent<ModalProps> = observer(props => {
  const navigation = useNavigation()
  const { activeRoute = 'GuestLoginPassword' } = props
  return (
    <BlurView tint={'dark'} intensity={80} style={styles.Container}>
      <View style={styles.ContentContainer}>
        <TouchableOpacity>
          <Text style={styles.Text}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={[styles.Text, activeRoute === 'GuestLoginPassword' && styles.ActiveText]}>Cash Games</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.Text}>Tournaments</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.Text}>OFC</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.Text}>Freerolls & Practice</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.Text}>Sit & Go</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.CrossIconStyle}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </TouchableOpacity>
    </BlurView>
  )
})
