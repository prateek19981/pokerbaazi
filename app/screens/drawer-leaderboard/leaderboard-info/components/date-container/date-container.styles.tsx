import { colors, fonts } from "@theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    Container:{ 
        flexDirection: 'row', 
        backgroundColor: 'black' 
    },
    timeContainer:{
        flex: 1, 
        backgroundColor: 'black',
        justifyContent:'center',
        paddingHorizontal:20,
        zIndex: -1 
    },
    title:{
        fontSize: 10,
        color: colors.dim,
        alignSelf:'flex-start'
    },
    values:{
        fontSize: 14,
        color: colors.text,
        fontFamily: fonts.semibold,
    }
});