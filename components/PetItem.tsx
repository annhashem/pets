import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

export interface Pet {
  id: number;
  name: string;
  description: string;
  type: string;
  image: string;
  image2: string;
}

interface PetItemProps {
  pet: Pet;
  showAnimated?: boolean;
  onPetPress?: () => void;
}

export default function PetItem({
  pet,
  showAnimated = false,
  onPetPress,
}: PetItemProps) {
  const toggleImage = () => {
    onPetPress?.();
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity onPress={toggleImage} style={styles.imageContainer}>
        <Image
          source={{ uri: showAnimated ? pet.image2 : pet.image }}
          style={styles.image}
          contentFit="cover"
        />
      </TouchableOpacity>

      <ThemedView style={styles.infoContainer}>
        <ThemedText type="subtitle" style={styles.name}>
          {pet.name}
        </ThemedText>
        <ThemedText style={styles.description}>{pet.description}</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.type}>
          {pet.type}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    marginRight: 16,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    marginBottom: 4,
  },
  description: {
    marginBottom: 4,
    opacity: 0.8,
  },
  type: {
    fontSize: 12,
    opacity: 0.6,
  },
});
