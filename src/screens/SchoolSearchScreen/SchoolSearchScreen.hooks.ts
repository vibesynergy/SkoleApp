import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { debounce } from 'lodash';
import { Alert } from 'react-native';
import { RootStackParamList, School } from '../../types';
import { useSchoolStore } from '../../store/useSchoolStore';
import { SchoolApiService } from '../../services/schoolApi';

type SchoolSearchScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'SchoolSearch'
>;

export const useSchoolSearch = () => {
  const navigation = useNavigation<SchoolSearchScreenNavigationProp>();
  const { setSelectedSchool, selectedSchool } = useSchoolStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchSchools = useCallback(async (query: string) => {
    setLoading(true);
    setHasSearched(false);
    try {
      const schoolList = await SchoolApiService.searchSchools(query);
      setSchools(schoolList);
      setHasSearched(true);
    } catch (error) {
      console.error('Error searching schools:', error);
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to search for schools. Please try again.');
      setSchools([]);
      setHasSearched(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedSearch = useMemo(
    () => debounce((query: string) => {
      searchSchools(query);
    }, 500),
    [searchSchools]
  );

  const handleSearchChange = useCallback((text: string) => {
    setSearchQuery(text);
    debouncedSearch(text);
  }, [debouncedSearch]);

  const handleSchoolSelect = useCallback((school: School) => {
    setSelectedSchool(school);
    setSearchQuery(school.name);
    setSchools([]); // Clear the results list
    setHasSearched(false); // Reset search state
  }, [setSelectedSchool]);

  const handleContinue = useCallback(() => {
    // Navigate to login screen with the selected school
    if (selectedSchool) {
      navigation.navigate('Login', { school: selectedSchool });
    }
  }, [navigation, selectedSchool]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setSchools([]);
    setHasSearched(false);
    setSelectedSchool(null);
    debouncedSearch.cancel();
  }, [debouncedSearch, setSelectedSchool]);

  return {
    // State
    searchQuery,
    schools,
    loading,
    hasSearched,
    selectedSchool,
    
    // Handlers
    handleSearchChange,
    handleSchoolSelect,
    handleContinue,
    clearSearch,
  };
};
