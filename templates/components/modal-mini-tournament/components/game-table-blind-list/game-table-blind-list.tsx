import React, { FunctionComponent as Component } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { styles } from "./game-table-blind-list.styles";

export interface GameTableBlindListProps {

}

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const GameTableBlindList: Component<GameTableBlindListProps> = () => {

  let listData;

  listData = [
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    }, {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    },
    {
      level: 1,
      blinds: "600/1200",
      ante: 75,
      mins: 5
    }

  ];


  return (
    <View>
      <View style={styles.ListHeader}>
        <View style={styles.LevelHeader}>
          <Text style={styles.HeaderText}>Level</Text>
        </View>
        <View style={styles.BlindsHeader}>
          <Text style={styles.HeaderText}>Blinds</Text>
        </View>
        <View style={[styles.AnteHeader]}>
          <Text style={styles.HeaderText}>Ante</Text>
        </View>
        <View style={styles.MinsHeader}>
          <Text style={styles.HeaderText}>Mins</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 35 }} style={styles.ListContainer}>
        <TouchableOpacity activeOpacity={1}>
          {listData.map((item, index) => (
            <View key={index.toString()} style={styles.SubContainer}>
              <View style={styles.LevelHeader}>
                <Text style={[styles.ListText, { textAlign: "center" }]}>{item.level}</Text>
              </View>
              <View style={styles.BlindsHeader}>
                <Text style={styles.ListText} key={index.toString()}>{item.blinds}</Text>
              </View>
              <View style={styles.AnteHeader}>
                <Text style={styles.ListText} key={index.toString()}>{item.ante}</Text>
              </View>
              <View style={styles.MinsHeader}>
                <Text style={styles.ListText} key={index.toString()}>{item.mins}</Text>
              </View>
            </View>
          ))}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
