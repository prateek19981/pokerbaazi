import React, { FunctionComponent } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { convertNumberToCommasKLC, Device } from '@utils'
import { CustomSafeAreaView, CustomTouchableOpacity, Header } from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './home-tourney-blinds-modal.styles'

export interface MainTourneyBlindsModalProps {
  route: any
}

export const HomeTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = observer(() => {
  const store = useStores()
  const stakeDetails = store.HomeTourneysDetails.stakeDetails || []
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getLeftComponent = () => (
    <CustomTouchableOpacity style={styles.H55} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white}/>
    </CustomTouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={styles.H45}>
      <Text style={styles.TitleText}>Blind Structure</Text>
    </View>
  )

  const renderTableItem = ({ item }) => (
    <View style={styles.TableItemContainer}>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {item.level}</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {convertNumberToCommasKLC(item.ante, true, false, true)}</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Paragraph}> {item.levelPeriod}m</Text>
      </View>
    </View>
  )

  const renderTableHeader = () => (
    <View style={styles.HeaderBlind}>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Level</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Blinds </Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Ante</Text>
      </View>
      <View style={styles.Column}>
        <Text style={styles.Minion}> Blinds Up</Text>
      </View>
    </View>
  )
  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={styles.HeaderContainer}
      />
      <View style={styles.ModalContainer}>

        <View style={styles.ListContainer}>
          <FlatList
            data={stakeDetails}
            bounces={true}
            style={styles.FlatListStyle}
            scrollEnabled={true}
            overScrollMode={'always'}
            renderItem={item => renderTableItem(item)}
            stickyHeaderIndices={[0]}
            keyExtractor={(item, index) => `blind-${index}`}
            ListHeaderComponent={renderTableHeader}
            ListEmptyComponent={() => (
              <View style={styles.Empty}>
                <Text>Error in loading data!</Text>
              </View>
            )}
          />
        </View>
      </View>
    </CustomSafeAreaView>
  )
})
