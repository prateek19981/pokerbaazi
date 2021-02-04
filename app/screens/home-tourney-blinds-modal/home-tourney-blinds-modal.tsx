import * as React from 'react'
import { FunctionComponent } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './home-tourney-blinds-modal.styles'
import { convertNumberToCommasKLC, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Header } from 'react-native-elements'
import { colors, Icon } from '@theme'

export interface MainTourneyBlindsModalProps {
  route: any
}

export const HomeTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = observer(() => {
  const store = useStores()
  const stakeDetails = store.HomeTourneysDetails.stakeDetails || []
  const navigation = useNavigation()

  const getLeftComponent = () => (
    <TouchableOpacity style={{ height: 55 }} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white}/>
    </TouchableOpacity>
  )

  const getCenterComponent = () => (
    <View style={{ height: 45 }}>
      <Text style={styles.TitleText}>Blind Structure</Text>
    </View>
  )

  const renderTableItem = ({ item }) => (
    <View style={[styles.Row, { height: 50 }]}>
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
      <View style={[styles.Column, { flexDirection: 'row' }]}>
        <Text style={styles.Minion}> Blinds Up</Text>
        {/* <ArrowAboveIcon /> */}
      </View>
    </View>
  )
  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        containerStyle={{
          backgroundColor: colors.palette.blue04,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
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
    </SafeAreaView>
  )
})
