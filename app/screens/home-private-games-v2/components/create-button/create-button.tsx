import React, { memo, useRef } from 'react'
import { View } from 'react-native'
import { CustomReanimatedFastText, CustomShadowedView, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { makeStyles, MAX_WIDTH, MIN_WIDTH } from './create-button.styles'
import { useNavigation } from '@react-navigation/native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'

export interface CreateButtonProps {
  handleJoinPrivateTable: (inviteCode: string) => Promise<void>
  scrollY: SharedValue<number>
}

const CreateButtonComponent = (props: CreateButtonProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const { handleJoinPrivateTable, scrollY } = props

  const opacityStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scrollY.value, [0, 100], [1, 0], Extrapolation.CLAMP)
    const width = interpolate(scrollY.value, [0, 100], [MAX_WIDTH - MIN_WIDTH, 0], Extrapolation.CLAMP)
    return { opacity, width }
  })

  const positionStyle = useAnimatedStyle(() => {
    const width = interpolate(scrollY.value, [0, 100], [MAX_WIDTH, MIN_WIDTH], Extrapolation.CLAMP)
    return { width }
  })

  const handleNavigateToCreateTableModal = useRef(() => {
    navigation.navigate('HomePrivateGamesCreateTableModal', { onPress: handleJoinPrivateTable, duplicate: false })
  }).current

  return (
    <CustomShadowedView>
      <Reanimated.View style={[styles.Container, positionStyle]}>
        <CustomTouchableOpacity style={styles.PlusButton} onPress={handleNavigateToCreateTableModal} >
          <View style={styles.PlusIcon}>
            <Icon name={'addition'} color={colors.palette.black00} size={25} />
          </View>
          <CustomReanimatedFastText numberOfLines={1} style={[styles.Create, opacityStyle]}>Create</CustomReanimatedFastText>
        </CustomTouchableOpacity>
      </Reanimated.View>
    </CustomShadowedView>
  )
}

export const CreateButton = memo(CreateButtonComponent)
