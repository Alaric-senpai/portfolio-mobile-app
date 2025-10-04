import { cn } from "@/lib/utils";
import React from "react";
import { View, ViewProps, StyleSheet } from "react-native";

interface BaseViewProps extends ViewProps {
  children?: React.ReactNode;
  className?: string;
}

export default function BaseView({ style, children, className, ...props }: BaseViewProps) {
  return (
    <View className={cn(
        "w-11/12 mx-auto my-2",
        className
    )} >
      {children}
    </View>
  );
}


