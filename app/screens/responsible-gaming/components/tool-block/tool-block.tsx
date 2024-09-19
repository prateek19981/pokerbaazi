import { observer } from 'mobx-react-lite'
import React from 'react'

import { CustomImage, CustomView, CustomShadowedView, CustomTouchable, CustomTouchableOpacity, CustomFastText, Icon } from '@components'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './tool-block.style'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'
import { StoreRef } from '@models'
interface OfcBlockProps {
  imageName: string
  name: string
  detail: string
  route: string
}
const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

export const ToolBlock: React.FunctionComponent<OfcBlockProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const { imageName, name, detail, route } = props
  const handlePress = (): void => {
    if (route === 'DepositLimits') {
      trackEventCleverTap(TRACK_EVENTS.RG_DEPOSIT_LIMIT_CLICKED, StoreRef.store.AuthStore)
    } else if (route === 'RgGameLimits') {
      trackEventCleverTap(TRACK_EVENTS.RG_CASH_TABLE_LIMIT_CLICKED, StoreRef.store.AuthStore)
    } else if (route === 'PokerBreak') {
      trackEventCleverTap(TRACK_EVENTS.RG_POKER_BREAK_CLICKED, StoreRef.store.AuthStore)
    }
    navigation.navigate(route)
  }

  return (
    <Container onPress={handlePress}>
      <CustomShadowedView style={styles.SmallCardView}>
        <CustomImage source={getImage(imageName)} style={styles.CardIconOffset} />
        <CustomView style={styles.ButtonTextContainer}>
          <CustomFastText style={styles.NameText}>{name}</CustomFastText>
          <CustomFastText style={styles.DetailText}>{detail}</CustomFastText>
        </CustomView>
        <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
      </CustomShadowedView>
    </Container>
  )
})
