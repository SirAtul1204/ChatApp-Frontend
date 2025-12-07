import { authClient } from "@/utils/auth-client";
import { Link, Stack, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  const handleSignInWithGoogle = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/about",
    });
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Stack.Screen options={{ title: "Chat App" }} />
      <Text>Index Screen</Text>
      <Link href="/about" push>
        Go to about page
      </Link>
      <Button title="Sign in via Google" onPress={handleSignInWithGoogle} />
    </View>
  );
}
