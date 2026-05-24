import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, radii } from "@/styles/global";
import { TabBarButton } from "@/components/layout/TabBarButton";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          height: 72,
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 16,
          borderRadius: 999,
          paddingTop: 10,
          paddingBottom: 10,
          paddingHorizontal: 12,
          overflow: "hidden",
          shadowColor: "transparent",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0,
          shadowRadius: 0,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarButton: ({ ref, ...props }) => (
            <TabBarButton {...props} label="Home" routeName="/" />
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lobby"
        options={{
          title: "Lobby",
          tabBarButton: ({ ref, ...props }) => (
            <TabBarButton {...props} label="Lobby" routeName="/lobby" />
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="quiz"
        options={{
          title: "Quiz",
          tabBarButton: ({ ref, ...props }) => (
            <TabBarButton {...props} label="Quiz" routeName="/quiz" />
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="extension-puzzle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="rankings"
        options={{
          title: "Rankings",
          tabBarButton: ({ ref, ...props }) => (
            <TabBarButton {...props} label="Rankings" routeName="/rankings" />
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bar-chart" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
