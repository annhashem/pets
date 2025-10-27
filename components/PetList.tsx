import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import PetItem, { Pet } from "./PetItem";

interface PetListProps {
  pets: Pet[];
}

type FilterType = "All" | "Cat" | "Dog" | "Rabbit";

export default function PetList({ pets }: PetListProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("All");
  const [petStates, setPetStates] = useState<{ [key: number]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState("");

  const filterOptions: FilterType[] = ["All", "Cat", "Dog", "Rabbit"];

  const filteredPets = pets.filter((pet) => {
    const matchesFilter =
      selectedFilter === "All" || pet.type === selectedFilter;
    const matchesSearch = pet.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handlePetPress = (petId: number) => {
    setPetStates((prev) => ({ ...prev, [petId]: true }));
  };

  const renderPet = ({ item }: { item: Pet }) => (
    <ThemedView style={styles.petItemWrapper}>
      <PetItem
        pet={item}
        showAnimated={petStates[item.id] || false}
        onPetPress={() => handlePetPress(item.id)}
      />
      <ThemedView style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.petButton}
          onPress={() => handlePetPress(item.id)}
        >
          <ThemedText style={styles.buttonText}>Pet</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.adoptButton}>
          <ThemedText style={styles.buttonText}>Adopt</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  );

  const renderFilterButton = (filter: FilterType) => (
    <TouchableOpacity
      key={filter}
      style={[
        styles.filterButton,
        selectedFilter === filter && styles.filterButtonActive,
      ]}
      onPress={() => setSelectedFilter(filter)}
    >
      <ThemedText
        style={[
          styles.filterButtonText,
          selectedFilter === filter && styles.filterButtonTextActive,
        ]}
      >
        {filter}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Our Pets
        </ThemedText>
        <TextInput
          style={styles.searchInput}
          placeholder="Search pets by name..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <ThemedView style={styles.filterContainer}>
          {filterOptions.map(renderFilterButton)}
        </ThemedView>
      </ThemedView>

      <FlatList
        data={filteredPets}
        renderItem={renderPet}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  filterButtonActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  filterButtonTextActive: {
    color: "#fff",
  },
  listContainer: {
    paddingBottom: 20,
  },
  petItemWrapper: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  petButton: {
    flex: 1,
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  adoptButton: {
    flex: 1,
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
