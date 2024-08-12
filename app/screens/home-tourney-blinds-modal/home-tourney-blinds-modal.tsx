import React, { FunctionComponent } from 'react'
import { FlatList, View } from 'react-native'

import { convertNumberToCommasKLC, Device } from '@utils'
import { CustomFastText, CustomSafeAreaView, ScreenHeader } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './home-tourney-blinds-modal.styles'

export interface MainTourneyBlindsModalProps {
  route?: {
    params?: {
      stakeDetails: any
    }
  }
}

const TableHeader = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.HeaderBlind}>
      <View style={styles.Column}>
        <CustomFastText style={styles.Minion}> Level</CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Minion}> Blinds </CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Minion}> Ante</CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Minion}> Blinds Up</CustomFastText>
      </View>
    </View>
  )
}

export const HomeTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = (props) => {
  const { stakeDetails = [] } = props.route?.params || null

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderItem = ({ item }) => (
    <View style={styles.TableItemContainer}>
      <View style={styles.Column}>
        <CustomFastText style={styles.Paragraph}> {item.level}</CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Paragraph}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Paragraph}> {convertNumberToCommasKLC(item.ante, true, false, true)}</CustomFastText>
      </View>
      <View style={styles.Column}>
        <CustomFastText style={styles.Paragraph}> {item.levelPeriod}m</CustomFastText>
      </View>
    </View>
  )

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? [] : []}>
      <ScreenHeader
        title={'Blind Structure'}
        isModal={true}
      />
       <View style={styles.ModalContainer}>
        <FlatList
          data={stakeDetails}
          bounces={true}
          style={styles.FlatListStyle}
          scrollEnabled={true}
          overScrollMode={'always'}
          renderItem={renderItem}
          stickyHeaderIndices={[0]}
          keyExtractor={(item, index) => `blind-${index}`}
          ListHeaderComponent={<TableHeader styles={styles}/>}
          ListEmptyComponent={() => (<View style={styles.Empty}><CustomFastText>Blind Structure Not Found</CustomFastText></View>)}
        />
       </View>
    </CustomSafeAreaView>
  )
}
