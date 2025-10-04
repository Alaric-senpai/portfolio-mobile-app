import { View, Pressable } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";

type Props = {
  title: string;
  subtitle?: string;
  hasShowMore?: boolean;
  showMoreLink?: string;
  showMoreAction?: () => void;
  showMoreText?: string;
};

export default function SectionHeader({
  title,
  subtitle,
  hasShowMore = false,
  showMoreLink,
  showMoreAction,
  showMoreText = "See All",
}: Props) {
  return (
    <View className="flex-row justify-between items-center mb-4">
      <View className="flex-1">
        <Text variant="h4" className="text-foreground">{title}</Text>
        {subtitle && (
          <Text variant="muted" className="mt-1">{subtitle}</Text>
        )}
      </View>

      {hasShowMore &&
        (showMoreLink ? (
          <Link href={showMoreLink as any} asChild>
            <Pressable className="flex-row items-center">
              <Text variant="small" className="text-teal-400 mr-1">
                {showMoreText}
              </Text>
              <Icon as={ChevronRight} className="text-teal-400 h-4 w-4" />
            </Pressable>
          </Link>
        ) : showMoreAction ? (
          <Pressable onPress={showMoreAction} className="flex-row items-center">
            <Text variant="small" className="text-primary mr-1">
              {showMoreText}
            </Text>
            <Icon as={ChevronRight} className="text-primary h-4 w-4" />
          </Pressable>
        ) : null)}
    </View>
  );
}
