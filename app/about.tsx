import { authClient } from "@/utils/auth-client";
import { Button, Text, View } from "react-native";
export default function About() {
  const { data } = authClient.useSession();

  const handleLogout = async () => {
    const data = await authClient.signOut();
    if (data.data) {
      console.log("Logged out");
    }
  };

  return (
    <View>
      <Text>About Page {data?.user.email}</Text>;
      {data?.session.id && <Button title="Logout" onPress={handleLogout} />}
    </View>
  );
}
