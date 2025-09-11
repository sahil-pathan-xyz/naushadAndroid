import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/SplashScreen";

import { NavigationContainer } from "@react-navigation/native";

import Signin from "../screens/SignAuth/Signin";
import HomeScreen from "../screens/home/HomeScreen";
import SignUp from "../screens/SignAuth/SignUp";
import VerificationScreen from "../screens/SignAuth/VerificationScreen";
import CodeVerification from "../screens/SignAuth/CodeVerification";
import Services from "../screens/SignAuth/Services";
import OurProducts from "../screens/SignAuth/OurProducts";
import OurPackages from "../screens/SignAuth/OurPackages";
import Cart from "../screens/SignAuth/Cart";
import Notification from "../screens/SignAuth/Notification";
import AccountScreen from "../screens/SignAuth/AccountScreen";



export type RootStackParamList = {
  Splash: undefined;
  Enter: undefined;
  Login: undefined;
  Tabs: undefined;
  Signin:undefined;
  SignUp:undefined;
  HomeScreen:undefined;
  Services:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="main" component={HomeScreen} />
       
        <Stack.Screen name="Signin" component={Signin} />
         <Stack.Screen name="SignUp" component={SignUp} />
         <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="VerificationScreen" component={VerificationScreen} />
             <Stack.Screen name="CodeVerification" component={CodeVerification} />
             <Stack.Screen name="Services" component={Services} />
             <Stack.Screen name="OurProducts" component={OurProducts} />
             <Stack.Screen name="OurPackages" component={OurPackages}/>
             <Stack.Screen name="Cart" component={Cart}/>
             <Stack.Screen name="Notification" component={Notification}/>
             <Stack.Screen name="AcoountScreen" component={AccountScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
