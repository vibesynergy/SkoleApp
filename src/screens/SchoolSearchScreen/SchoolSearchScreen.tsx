import React from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useSchoolSearch } from './SchoolSearchScreen.hooks';
import { styles } from './SchoolSearchScreen.styles';
import SearchIcon from '../../components/SearchIcon';

const SchoolSearchScreen: React.FC = () => {
  const {
    searchQuery,
    schools,
    loading,
    hasSearched,
    selectedSchool,
    handleSearchChange,
    handleSchoolSelect,
    handleContinue,
    clearSearch,
  } = useSchoolSearch();

  const renderSchoolItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.schoolItem}
      onPress={() => handleSchoolSelect(item)}
    >
      <Text style={styles.schoolName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a school you want to log in to</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <SearchIcon />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for school..."
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholderTextColor="#666"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={clearSearch}>
              <Text style={styles.clearButtonText}>×</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Text style={styles.subtitle}>
        You can always add more schools later.
      </Text>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ffffff" />
        </View>
      )}

      {!loading && schools.length > 0 && (
        <View style={styles.resultsContainer}>
          <FlatList
            data={schools}
            renderItem={renderSchoolItem}
            keyExtractor={(item) => item.id}
            style={styles.schoolList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}

      {!loading && hasSearched && searchQuery.length > 0 && schools.length === 0 && (
        <Text style={styles.noResultsText}>
          Sorry, but we couldn't find any sites with that name
        </Text>
      )}

      {selectedSchool && (
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue with {selectedSchool.name}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SchoolSearchScreen;
