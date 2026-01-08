import {
  Button,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const GoalInput = ({ setgoal, goal, goalSubmitHandler, openModal , closeModal}) => {
    const date = new Date().getFullYear();
  return (
    <Modal visible={openModal} animationType="slide">
      <View style={styles.createGoalContainer}>
        <TextInput
          style={styles.textInput}
          placeholder={`your goal for ${date}`}
          value={goal}
          onChangeText={(text) => setgoal(text)}
          placeholderTextColor="white"
        />
        <View style={styles.goalActionWrapper}>
            <Pressable style={styles.addGoalButton} onPress={goalSubmitHandler}>
            <Text style={styles.addGoalButtonText}>Add Goal</Text>
            </Pressable>
            <Pressable style={styles.addGoalButton} onPress={closeModal}>
            <Text style={styles.addGoalButtonText}>Cancel</Text>
            </Pressable>
        </View>

      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
   addGoalButtonText: {
    color: "#fff",
  },
    goalActionWrapper :{
        flexDirection:'row',
        gap:'8',
        marginTop:16
    },
  createGoalContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#cccc",
    flex: 1,
    padding:16,
    backgroundColor:'#175d79ff'
  },
  textInput: {
    borderWidth: 2,
    borderColor: "#cccccc",
    width: "100%",
    padding: 10,
    marginRight: 8,
    placeholder:'red',
    color:'white'
  },
  addGoalButton: {
    backgroundColor: "#018d81ff",
    color: "white",
    width: 100,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default GoalInput;
