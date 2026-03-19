import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { twMerge } from "tailwind-merge";

type BaseButtonProps = PressableProps & {
  title?: string;
  children?: React.ReactNode;
  className?: string;
  textClassName?: string;
  lightClassName?: string;
  darkClassName?: string;
  disabledClassName?: string;
};

export function Button({
  title,
  children,
  className,
  textClassName,
  lightClassName = "bg-black",
  darkClassName = "bg-primary",
  disabledClassName = "opacity-80",
  disabled,
  ...rest
}: BaseButtonProps) {
  const scheme = useColorScheme();

  const themeClass = scheme === "dark" ? darkClassName : lightClassName;

  const buttonClasses = twMerge(
    "px-4 py-3 rounded-xl items-center justify-center",
    themeClass,
    disabled && disabledClassName,
    className
  );

  const textClasses = twMerge(
    "text-white font-semibold text-base",
    textClassName
  );

  return (
    <Pressable className={buttonClasses} disabled={disabled} {...rest}>
      {children ? children : <Text className={textClasses}>{title}</Text>}
    </Pressable>
  );
}

type ButtonWithStateProps = BaseButtonProps & {
  loading?: boolean;
  indicatorColor?: string;
};

export function ButtonWithState({
  title,
  children,
  className,
  textClassName,
  lightClassName = "bg-black",
  darkClassName = "bg-primary",
  disabledClassName = "opacity-80",
  disabled,
  loading = false,
  indicatorColor = "white",
  ...rest
}: ButtonWithStateProps) {
  const scheme = useColorScheme();

  const themeClass = scheme === "dark" ? darkClassName : lightClassName;

  const isDisabled = disabled || loading;

  const buttonClasses = twMerge(
    "px-4 py-3 rounded-xl items-center justify-center",
    themeClass,
    isDisabled && disabledClassName,
    className
  );

  const textClasses = twMerge(
    "text-white font-semibold text-base",
    textClassName
  );

  return (
    <Pressable className={buttonClasses} disabled={isDisabled} {...rest}>
      {children ? (
        children
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          {loading && <ActivityIndicator size="small" color={indicatorColor} />}
          <Text className={textClasses}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}
