import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";

import HomeScreen from "../screens/HomeScreen";
import HorariosScreen from "../screens/HorariosScreen";
import AjudaScreen from "../screens/AjudaScreen";

const Tab = createBottomTabNavigator();

export default function Navigation() {
  return (
  <NavigationContainer>
   <Tab.Navigator
     screenOptions={({ route }) => ({
       headerShown: false,
       tabBarShowLabel: false,
       tabBarStyle: {
       backgroundColor: "#005AA7",
       height: 65,
},
       tabBarActiveTintColor: "#FFFFFF",
      tabBarInactiveTintColor: "#D3D3D3",
       tabBarIcon: ({ color, size }) => {
       let icon;

        if (route.name === "Início") icon = "home";
       else if (route.name === "Horários") icon = "calendar";
        else icon = "help-circle";

        return <Ionicons name={icon} size={28} color={color} />;
},
})}
      >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Horários" component={HorariosScreen} />
       <Tab.Screen name="Ajuda" component={AjudaScreen} />
     </Tab.Navigator>
    </NavigationContainer> );
}