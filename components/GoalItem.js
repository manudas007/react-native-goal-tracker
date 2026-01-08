import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const GoalItem = ({ goalList, deleteGoal }) => {
  return (
    <View style={styles.listGoalContainer}>
      <FlatList
        data={goalList}
        renderItem={(itemData) => {
          return (
            <Pressable
              onPress={() => deleteGoal(itemData.item.key)}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.goalItem}>{itemData.item.goal} </Text>
            </Pressable>
          );
        }}
        keyExtractor={(itemData) => itemData.key}
      ></FlatList>
    </View>
  );
};
const styles = StyleSheet.create({
  listGoalContainer: {
    marginTop:16,
    flex: 6,
    width:'100%'
  },
  goalItem: {
    backgroundColor: "#03a1a7ff",
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 5,
    color: "white",
    marginBottom: 8,
    
  },
  pressed: {
    opacity: 0.5,
  },
});
export default GoalItem;
