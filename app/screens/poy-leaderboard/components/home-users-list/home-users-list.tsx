import { CustomButton, CustomView } from '@components'
import { useNavigation } from '@react-navigation/native'
import { PoyLeaderboardInfo } from '@screens'
import { useTheme } from '@theme'
import React from 'react'
import { PoyLeaderboardUserData } from '../user-list/user-list.props.ts'
import { makeStyles } from './home-users-list.styles'

interface HomeUsersListProps {
  userList: PoyLeaderboardUserData[]
  onTimerEnd: () => void
  eventFunction: (eventName: string) => void
}
export const HomeUsersList: React.FC<HomeUsersListProps> = ({ userList, onTimerEnd, eventFunction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()

  return (
    <CustomView style={styles.HomeUserListContainer}>
      <PoyLeaderboardInfo calledFromPoyHomeScreen onTimerEnd={onTimerEnd} />
      {!!userList.length && (
        <>
          <CustomButton
            onPress={() => {
              eventFunction('view_rankings')
              navigation.navigate('PoyLeaderboardInfo', {})
            }}
            title={'View Rankings'}
            type="solid"
            style={styles.ViewButton}
            titleStyle={styles.ViewButtonText}
          />
        </>
      )}
    </CustomView>
  )
}
