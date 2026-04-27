import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, StyleSheet, Text } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import AuthScreen from "./frontend/screens/AuthScreen";
import NotesScreen from "./frontend/screens/NotesScreen";
import MoviesScreen from "./frontend/screens/MoviesScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#13131f",
          borderTopColor: "#1f1f35",
          borderTopWidth: 1,
          height: 60,
        },

        tabBarActiveTintColor: "#6c63ff",
        tabBarInactiveTintColor: "#444",

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        tabBarIcon: ({ focused }) => {
          const icons = {
            Notes: "📝",
            Movies: "🎬",
          };

          return (
            <View style={focused ? styles.activeIcon : null}>
              <Text style={{ fontSize: 18 }}>
                {icons[route.name]}
              </Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Notes" component={NotesScreen} />
      <Tab.Screen name="Movies" component={MoviesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setChecking(false);
    });

    return unsubscribe;
  }, []);

  if (checking) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#6c63ff" />
        <Text style={{ color: "#555", marginTop: 10 }}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Auth" component={AuthScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: "#0b0b14",
    alignItems: "center",
    justifyContent: "center",
  },

  activeIcon: {
    backgroundColor: "#6c63ff22",
    borderRadius: 8,
    padding: 4,
  },
});