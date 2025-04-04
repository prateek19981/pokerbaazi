import React, { useMemo } from 'react'
import { Icon } from '@baazi-games/rn-icomoon'
import { AnimationType, CustomText, CustomTouchable, CustomView } from '@components'
import { colors } from '@theme'
import { Device } from '@utils'
import { styles } from './poker-tv-media-list-header.styles.ts'

interface PokerTvMediaListHeaderProps {
  title?: string
  navigateTo?: () => void
  removeArrow?: boolean
  testID?: string
}

export const PokerTvMediaListHeader: React.FunctionComponent<PokerTvMediaListHeaderProps> = (props) => {
  const { title, navigateTo, removeArrow = false, testID = '' } = props

  const onHeaderPress = (): void => {
    navigateTo?.()
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  return (
    <CustomTouchable
      style={styles.HeaderContainer}
      onPress={onHeaderPress}
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      activeOpacity={0.6}
    >
      <CustomView style={styles.Header} testID={testID}>
        <CustomText style={styles.Title}>{title}</CustomText>
        {!removeArrow  && <CustomView style={styles.HeaderArrow}>
          <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
        </CustomView>}
      </CustomView>
    </CustomTouchable>
  )
}
