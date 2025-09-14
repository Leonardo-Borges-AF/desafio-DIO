import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./src/pages/Home/Home";
import Skill from "./src/pages/Skill/Skill";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="MainScreen">
        <Stack.Screen
          name="MainScreen"
          component={Home}
          options={{ title: "Meu Perfil" }}
        />
        <Stack.Screen
          name="SkillScreen"
          component={Skill}
          options={{ title: "Habilidades" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
