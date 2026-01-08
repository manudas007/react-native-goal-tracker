import { useState } from "react";
import {
  StyleSheet,
  View,
  Keyboard,
  TouchableWithoutFeedback,
  Button,
  Pressable,
  Text,
  Image,
} from "react-native";
import GoalInput from "./components/GoalInput";
import GoalItem from "./components/GoalItem";

export default function App() {
  const [goal, setgoal] = useState("");
  const [goalList, setGoalList] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const goalSubmitHandler = () => {
    if (goal.trim().length === 0) {
      return;
    }
    setGoalList((prev) => {
      return [
        ...prev,
        {
          goal,
          key: Math.random().toString(),
        },
      ];
    });
    setgoal("");
    setOpenModal((prev) => !prev);
  };
  const deleteGoal = (id) => {
    setGoalList((prev) => {
      return prev.filter((goal) => goal.key !== id);
    });
  };
  const openGoalCreationForm = () => {
    setOpenModal((prev) => !prev);
  };
  const closeModal = () => {
    setOpenModal((prev) => !prev);
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.appContainer}>
        <Image source={require('./assets/images/goal.png')} style={styles.image}/>
        <Pressable style={styles.addGoalButton} onPress={openGoalCreationForm}>
          <Text style={styles.addGoalButtonText}>Add New Goal</Text>
        </Pressable>
        <GoalInput
          openModal={openModal}
          setgoal={setgoal}
          goal={goal}
          goalSubmitHandler={goalSubmitHandler}
          closeModal={closeModal}
        />
        <GoalItem goalList={goalList} deleteGoal={deleteGoal} />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  image:{
    width:100,
    height:100,
  },
  appContainer: {
    backgroundColor: "white",
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 16,
    alignItems: "center",
    backgroundColor:'#12545fff'
  },
  addGoalButton: {
    backgroundColor: "#018d81ff",
    color: "white",
    width: 'auto',
    height: 40,
    alignItems: "center",
    justifyContent: "center", 
    padding:6
  },
  addGoalButtonText: {
    color: "#fff",
  },
});
