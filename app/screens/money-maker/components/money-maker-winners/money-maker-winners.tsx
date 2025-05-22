import { CustomFlatList, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { styles, WIDTH_SCALE } from './money-maker-winners.styles'
import React from 'react'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/core'
import WinnerCard from './money-maker-winner-card/money-maker-winner-card'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface winner {
  image
  username
  state
  years
  user_id?
  active_avatar?
  avatar_external_image?
}

interface MMWinnerProps {
  winners: Array<winner>
}

const MoneyMakerWinner: React.FunctionComponent<MMWinnerProps> = (props)  => {

  const navigation = useNavigation()
  const store = useStores()

  const onHeaderPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_PLAYER_CABINET_CLICKED, store.AuthStore)
    navigation.navigate('MoneyMakerWinnersGallery')
  }

  return (
    <CustomView style={styles.Container}>
      <CustomTouchable
        style={styles.HeaderContainer}
        onPress={onHeaderPress}
      >
        <CustomView style={styles.Header}>
          <CustomText style={styles.Title}>Bracelet Winners Gallery</CustomText>
          <CustomView style={styles.HeaderArrow}>
            <Icon name={'more-arrow'} size={14} color={colors.palette.white} />
          </CustomView>
        </CustomView>
      </CustomTouchable>
      <CustomFlatList
        horizontal
        data={props.winners}
        renderItem={({ item }) => (
          <WinnerCard
            avatarId={item.image}
            username={item.username}
            state={item.state}
            years={item.years}
            activeAvatar={item.active_avatar}
            avatarExternalImage={item.avatar_external_image}
            userId={item.user_id}
            width={122 * WIDTH_SCALE}/>
        )}
        keyExtractor={(_, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel} />
    </CustomView>
  )
}

export default MoneyMakerWinner