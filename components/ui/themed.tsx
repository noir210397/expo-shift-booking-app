import {
  Image,
  ImageProps,
  Text,
  TextInput,
  TextInputProps,
  TextProps,
  useColorScheme,
  View,
  ViewProps,
} from "react-native";
import { twMerge } from "tailwind-merge";

export function ThemedView({ children, className, ...rest }: ViewProps) {
  const scheme = useColorScheme();
  const style = scheme === "dark" ? "bg-black" : "bg-white";
  return <View className={twMerge(style, className)}>{children}</View>;
}
export function ThemedText({ children, className, ...rest }: TextProps) {
  const scheme = useColorScheme();
  const style = scheme === "dark" ? "text-white" : "text-black";
  return <Text className={twMerge(style, className)}>{children}</Text>;
}

export function ThemedLogo({ className, width, height, ...rest }: ImageProps) {
  const scheme = useColorScheme();
  const src =
    scheme === "dark"
      ? require("../../assets/images/logo-dark.png")
      : require("../../assets/images/logo-light.png");
  const style = "w-[200px] h-[80px]";
  return (
    <Image
      source={src}
      //   width={100}
      //   height={80}
      //   resizeMode="contain"
      {...rest}
      className={twMerge(style, className)}
    />
  );
}
export function ThemedInput({ className, ...rest }: TextInputProps) {
  const scheme = useColorScheme();
  const style =
    scheme === "dark"
      ? "  border-white text-white placeholder:text-white"
      : " border-black text-black placeholder:text-black";
  return (
    <TextInput
      //   width={100}
      //   height={80}
      //   resizeMode="contain"
      {...rest}
      className={twMerge(
        "focus:border bg-subtle my-5 rounded-lg px-2 py-3 w-[90%] ",
        style,
        className
      )}
    />
  );
}
