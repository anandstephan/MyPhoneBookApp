import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainScreen from "../screens/MainScreen";
import AddScreen from "../screens/AddScreen";
import SearchScreen from "../screens/SearchScreen";


const Stack = createNativeStackNavigator();
const Navigator = () =>{
  return (
    <Stack.Navigator screenOptions={{
        headerShown:false
    }}>
      <Stack.Screen name="Home33" component={MainScreen} />
      <Stack.Screen name="Add" component={AddScreen}/>
      <Stack.Screen name="Search" component={SearchScreen}/>
    </Stack.Navigator>
  );
}

export default Navigator