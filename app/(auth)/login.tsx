import { ButtonWithState } from "@/components/ui/button";
import { ThemedInput, ThemedLogo, ThemedView } from "@/components/ui/themed";
import { useState } from "react";

export default function Login() {
  const [isLoggingIn, setisLoggingIn] = useState(false);
  const onPress = async () => {
    setisLoggingIn(true);
    setisLoggingIn(false);
  };
  return (
    <ThemedView className="justify-center flex-1 items-center">
      <ThemedLogo className="mb-5" />
      {/* <Image src="../../assets/images/android/android-dark.png" width={1000} /> */}
      {/* <ThemedText className="">LOGIN</ThemedText> */}
      <ThemedInput inputMode="email" placeholder="Enter Email Address" />
      <ThemedInput secureTextEntry placeholder="Password" />
      <ButtonWithState
        loading={isLoggingIn}
        title="Log In"
        className="w-[90%] my-5"
      />
    </ThemedView>
  );
}
