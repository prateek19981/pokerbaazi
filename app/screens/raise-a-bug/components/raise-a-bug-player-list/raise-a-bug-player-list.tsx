import React from 'react'
import { CustomFastText, CustomPressable, CustomText, CustomView, IconAvatar } from '@components'
import { FlatList } from 'react-native-gesture-handler'
import { getAvatarIcon } from '@assets'
import { translate } from '@translate'
import { styles } from './raise-a-bug-player-list.styles'

export const RaiseABugPlayerList: React.FC<RaiseABugPlayerListProps> = React.memo((props) => {
  const {
    selectedPlayers,
    setSelectedPlayers,
    playerDetails,
  } = props

  const renderUserList = ({ item }: { item: Player, index: number }) => {
    const isSelected = selectedPlayers.some(player => player.username === item.username)
    const onPlayerCardPress = () => {
      if (isSelected) {
        const newSelectedPlayers = selectedPlayers.filter(player => player.username !== item.username)
        setSelectedPlayers(newSelectedPlayers)
      } else {
        const newSelectedPlayers = [...selectedPlayers, item]
        setSelectedPlayers(newSelectedPlayers)
      }
    }
    return (
        <CustomPressable animated onPress={onPlayerCardPress} style={isSelected ? styles.ShadowCardSelected : styles.ShadowCard}>
          <CustomView style={styles.PlayerIconContainer}>
            <IconAvatar showRing icon={getAvatarIcon(1)} style={styles.PlayerIcon} />
          </CustomView>
          <CustomView style={[styles.PlayerNameContainer, isSelected && styles.SelectedPlayerContainerColor]}>
            <CustomText numberOfLines={1} style={[styles.PlayerName, isSelected && styles.PlayerNameSelectedColor]}>
              {item.username}
            </CustomText>
          </CustomView>
        </CustomPressable>
    )
  }

  return (
    <CustomView style={styles.PlayerListContainer}>
      <CustomFastText style={styles.SelectPlayerText}>
        {translate(`raiseABug.selectPlayers`)}
        <CustomFastText style={styles.RedAsterisk}>{translate(`raiseABug.asterisk`)}</CustomFastText>
      </CustomFastText>
      <FlatList
        bounces={false}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.ListContentContainer}
        data={playerDetails}
        renderItem={renderUserList}
        keyExtractor={item => item.username}
      />
    </CustomView>
  )
}
)

interface RaiseABugPlayerListProps {
  playerDetails: Array<Player>
  selectedPlayers: Array<Player>
  setSelectedPlayers: React.Dispatch<React.SetStateAction<Array<Player>>>
}
interface Player {
  username: string
  userid?: string
  avatarId?: string
}
