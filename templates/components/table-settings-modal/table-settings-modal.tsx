import React, { useMemo, memo, useState, useRef, useCallback } from 'react'
import { TouchableOpacity, FlatList, Switch, View, Text, Image, Animated } from 'react-native'

import { colors } from '../../../app/theme'
import { RangeSlider } from '../../../app/components/range-slider/range-slider'
import { debounce } from 'lodash'

interface TableSettingsModalProps {
  onClose?: () => void;
}

const sliderThumb = require('../../assets/thumb-slilder-gameplay.png')
const imageUri = Image.resolveAssetSource(sliderThumb)
export const TableSettingsModal: React.FunctionComponent<TableSettingsModalProps> = memo(({ onClose }) => {
  const sliderRefs = useRef({
    preFlopSlider: null,
    postFlopSlider: null,
  }).current
  const setPostFlopSliderValue = (high: number, low: number) => {
    console.log('postflop: ', low)
  }
  const postFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPostFlopSliderValue(high, low), 200),
    [],
  )
  const setPreFlopSliderValue = (high: number, low: number) => {
    console.log('preflop: ', low)
  }
  const preFlopSliderValueHandler = useCallback(
    debounce((high: any, low: any) => setPreFlopSliderValue(high, low), 200),
    [],
  )
  const data = ['Show Hand Strength', 'Show Stack in BB', 'Show Rounded Chip Stack', 'Auto Table Switching', 'Muck Hand', 'Sounds', 'Vibration']
  const buttons = data.map(() => ({
    value: useState(false),
  }))
  const toggle = (id) => {
    buttons[id].value[1](!buttons[id].value[0])
  }

  const _renderListItem = ({ item, index }) => {
    // console.log(data.indexOf(item))
    console.log(index)
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 44 }}>
        <Text style={{ flex: 1, color: colors.palette.white }}>{item}</Text>
        <Switch value={buttons[index].value[0]}
          // onChange={() => toggle(index)}
        />
      </View>
    )
  }

  const preflops = [
    { label: '2BB', value: 2 },
    { label: '3BB', value: 3 },
    { label: '6BB', value: 6 },
  ]
  const [preflop, setPreflop] = useState(3)

  const postflops = [
    { label: '2BB', value: 2 },
    { label: '3BB', value: 3 },
    { label: '6BB', value: 6 },
  ]
  const [postflop, setPostflop] = useState(3)

  return (
    <View
      // onClose={onClose}
      style={{
      // backgroundColor: '#11242E',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
      }}>
      <View style={{
        // borderColor: '#13181A76',
        borderWidth: 2,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        paddingVertical: 20,
      }}>
        <Text style={{
          color: colors.palette.white,
          textAlign: 'center',
          fontFamily: 'FiraSans-Regular',
          fontSize: 14,
        }}>Table Settings</Text>
      </View>
      <View style={{
        borderBottomColor: colors.palette.white,
        borderBottomWidth: 1,
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 20,
        paddingRight: 20,
      }}>

        <FlatList
          data={data}
          renderItem={_renderListItem}
          keyExtractor={(item, index) => index.toString()}
        />

        <Text style={{ /* color: '#ADADAD', */ marginVertical: 10, fontSize: 14, fontFamily: 'FiraSans-Regular' }}>Customised
          Raise Actions</Text>

      </View>

      <View style={{
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 10,
        paddingRight: 10,
        alignItems: 'center',
        flexDirection: 'row'
      }}>
        <Text style={{
          flex: 1,
          fontFamily: 'FiraSans-Regular',
          fontSize: 14,
          paddingHorizontal: 0,
          paddingTop: 10,
          // color: '#fff',
        }}> Preflop </Text>

        <View style={{ flexDirection: 'row', paddingTop: 10 }}>
          {
            preflops.map((item, key) => (
              <View
                key={key}
                style={{
                  borderColor: item.value === preflop ? colors.palette.blue : colors.palette.grey,
                  borderWidth: 1,
                  borderRadius: 24 / 2,
                  alignItems: 'center',
                  paddingLeft: 10,
                  paddingRight: 10,
                  marginLeft: 5,
                  width: 69,
                  height: 24,
                }}
              >
                <TouchableOpacity onPress={() => item.value !== preflop && setPreflop(item.value)}>
                  <Text style={{
                    fontFamily: 'FiraSans-Regular',
                    fontSize: 14,
                    lineHeight: 17,
                    paddingHorizontal: 0,
                    paddingVertical: 2,
                    // color: '#fff',
                  }}>{item.label}</Text>
                </TouchableOpacity>
              </View>
            ))
          }

        </View>

      </View>
      <View style={{ justifyContent: 'center', marginTop: -10 }}>
        <RangeSlider
          ref={ref => (sliderRefs.preFlopSlider = ref)}
          // style={{ height: 60, width: '90%', alignSelf: 'center' }}
          lineWidth={6}
          min={2}
          max={10}
          initialLowValue={2}
          initialHighValue={10}
          step={2}
          selectionColor={'#EF9F42'}
          blankColor={'#272727'}
          // image={true}
          // imagePath={imageUri.uri}
          onValueChanged={(low: any, high: any, fromUser: any) => {
            preFlopSliderValueHandler(high, low)
          }}
        />
      </View>
      <View style={{
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 10,
        paddingRight: 10,
        alignItems: 'center',
        flexDirection: 'row'
      }}>
        <Text style={{
          flex: 1,
          fontFamily: 'FiraSans-Regular',
          fontSize: 14,
          paddingHorizontal: 0,
          paddingTop: 10,
          // color: '#fff',
        }}> Postflop </Text>

        <View style={{ flexDirection: 'row', paddingTop: 10 }}>
          {
            postflops.map((item, key) => (
              <View
                key={key}
                style={{
                  borderColor: item.value === postflop ? colors.palette.blue : colors.palette.grey,
                  borderWidth: 1,
                  borderRadius: 24 / 2,
                  alignItems: 'center',
                  paddingLeft: 10,
                  paddingRight: 10,
                  marginLeft: 5,
                  width: 69,
                  height: 24,
                }}
              >
                <TouchableOpacity onPress={() => item.value !== postflop && setPostflop(item.value)}>
                  <Text style={{
                    fontFamily: 'FiraSans-Regular',
                    fontSize: 14,
                    lineHeight: 17,
                    paddingHorizontal: 0,
                    paddingVertical: 2,
                    // color: '#fff',
                  }}>{item.label}</Text>
                </TouchableOpacity>
              </View>
            ))
          }

        </View>

      </View>
      <View style={{ justifyContent: 'center', marginTop: -10, marginBottom: 10 }}>
        <RangeSlider
          ref={ref => (sliderRefs.postFlopSlider = ref)}
          // style={{ height: 60, width: '90%', alignSelf: 'center' }}
          lineWidth={6}
          min={2}
          max={10}
          initialLowValue={2}
          initialHighValue={10}
          step={2}
          selectionColor={'#EF9F42'}
          blankColor={'#272727'}
          // image={true}
          // imagePath={imageUri.uri}
          onValueChanged={(low: any, high: any, fromUser: any) => {
            postFlopSliderValueHandler(high, low)
          }}
        />
      </View>
    </View>
  )
})
