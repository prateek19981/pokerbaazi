import React,{Dispatch, useEffect, useState} from 'react'
import {View, Text} from 'react-native'
import DropDownPicker from 'react-native-dropdown-picker';
import { observer } from 'mobx-react-lite';

import { styles } from './filters.styles';
import { CustomTouchableOpacity } from '@components';

type FilterItem = {
    value: string,
    label: string
}

type FilterProps = {
    blinds: Array<string>
    fromValue: string,
    setFromValue: Dispatch<SetStateCallback<null | any>> | any
    toValue: string
    setToValue: Dispatch<SetStateCallback<null | any>> | any
}

type SetStateCallback<S> = ((prevState: S) => S);


export const BlindsFilter = observer((props: FilterProps) => {
    const {blinds, fromValue, setFromValue, toValue, setToValue} = props
    const [fromPickerItems, setFromPickerItems] = useState([])
    const [toPickerItems, setToPickerItems] = useState([])
    const [fromStake, setFromStake] = useState<FilterItem>()
    const [isFromActive, setIsFromActive] = useState(false)
    const [toStake, setToStake] = useState<FilterItem>()
    const [isToActive, setIsToActive] = useState(false)

    const getPickerItems = (blindList: Array<string> = [], setPickerItems: (list: Array<FilterItem>) => void ) => {
        const tempPickerItems = blindList.map(item => {
            return {
                value: item,
                label: item
            }
        })
        setPickerItems(tempPickerItems)
    }

    const setBothPickerItems = () => {
        getPickerItems(blinds, setFromPickerItems)
        getPickerItems(blinds, setToPickerItems)
    }

    useEffect(() => {
        setBothPickerItems
    }, [blinds])

    useEffect(() => {
        if(!fromValue && !toValue) {
            setBothPickerItems()
        }
    }, [fromValue, toValue])


    useEffect(() => {
        if(fromValue) {
            filterToStakeBlindList()
        }
    }, [fromValue])

    useEffect(() => {
        if(toValue) {
            filterFromStakeBlindList()
        }
    }, [toValue])

    const filterToStakeBlindList = () => {
        const fromValueIndex = blinds.findIndex(item => item === fromValue)
        const filterdBlindList = [...blinds].slice(fromValueIndex)
        getPickerItems(filterdBlindList, setToPickerItems)
    }

    const filterFromStakeBlindList = () => {
        const toValueIndex = blinds.findIndex(item => item === toValue)
        const filterdBlindList = [...blinds].slice(0, toValueIndex + 1)
        getPickerItems(filterdBlindList, setFromPickerItems)
    }

    const handleBackgroundPress = () => {
        if(isToActive) {
            setOpenTo()
        }
        if(isFromActive) {
            setOpenFrom()
        }
    }

    const setOpenFrom = () => {
        if(isToActive) {
            setIsToActive(false);
        }
        setIsFromActive(!isFromActive)
    }
    const setOpenTo = () => setIsToActive(!isToActive)

    const RenderFromPicker = () => (
        <DropDownPicker
        open={isFromActive}
        value={fromValue}
        items={fromPickerItems}
        setOpen={setOpenFrom}
        setValue={setFromValue}
        onSelectItem={(item ) => setFromStake(item)}
        showTickIcon={false}
        closeOnBackPressed={true}
        dropDownContainerStyle={styles.DropDownContentContainer}
        style={styles.DropDownContainer}
        listItemContainerStyle={styles.ListItemContainer}
        labelStyle={styles.LabelText}
        />
    )

    const RenderToPicker = () => (
        <DropDownPicker
        open={isToActive}
        value={toValue}
        items={toPickerItems}
        setOpen={setOpenTo}
        setValue={setToValue}
        onSelectItem={(item ) => setToStake(item)}
        showTickIcon={false}
        closeOnBackPressed={true}
        dropDownContainerStyle={[styles.DropDownContentContainer]}
        style={styles.DropDownContainer}
        listItemContainerStyle={styles.ListItemContainer}
        labelStyle={styles.LabelText}
        />
    )

    return(
        <CustomTouchableOpacity activeOpacity={1} onPress={handleBackgroundPress} style={styles.BlindContainer}>
            {
                fromPickerItems?.length && toPickerItems?.length ?
                <>
                    <View>
                        <Text style={styles.BlindFromText}>
                            From
                        </Text>
                        <View style={styles.FromPickerContainer}>
                            <RenderFromPicker />
                        </View>
                    </View>
                    <View style={[styles.BlindToContainer, isFromActive ? styles.BlindToInactive: {}]}>
                        <Text style={styles.BlindFromText}>
                            To
                        </Text>
                        <View style={styles.FromPickerContainer}>
                            <RenderToPicker />
                        </View>
                    </View>
                </> : null
            }
        </CustomTouchableOpacity>
    )
});
