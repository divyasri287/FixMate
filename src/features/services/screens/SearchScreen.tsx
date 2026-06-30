import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Text,
} from 'react-native';
import { SERVICES } from '../../../constants/mock/services';
import ServiceListCard from '../../../components/cards/ServiceListCard';
import SectionHeader from '../../../components/common/SectionHeader';
import EmptyState from '../../../components/common/EmptyState';
import styles from './styles';

const RECENT_SEARCHES = ['Electrician', 'Plumbing', 'AC Repair'];
const POPULAR_SEARCHES = ['Home Cleaning', 'Painting', 'Carpenter'];

interface SearchScreenProps {
  onServicePress: (serviceId: string) => void;
  onBackPress: () => void;
}

export default function SearchScreen({
  onServicePress,
  onBackPress,
}: SearchScreenProps) {
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState<typeof SERVICES>([]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text.trim().length > 0) {
      const results = SERVICES.filter(
        (service) =>
          service.name.toLowerCase().includes(text.toLowerCase()) ||
          service.description.toLowerCase().includes(text.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Header */}
        <View style={styles.searchHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchInputIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search services..."
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={searchText}
              onChangeText={handleSearch}
              autoFocus
            />
          </View>
        </View>

        {searchText.length === 0 ? (
          <>
            {/* Recent Searches */}
            <SectionHeader
              title="Recent Searches"
              actionLabel="Clear"
              onActionPress={() => console.log('Clear searches')}
            />
            <View style={styles.searchTagsContainer}>
              {RECENT_SEARCHES.map((search, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.searchTag}
                  onPress={() => handleSearch(search)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.searchTagText}>🕐 {search}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Popular Searches */}
            <SectionHeader title="Popular Searches" />
            <View style={styles.searchTagsContainer}>
              {POPULAR_SEARCHES.map((search, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.searchTag}
                  onPress={() => handleSearch(search)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.searchTagText}>🔥 {search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : searchResults.length > 0 ? (
          <>
            <SectionHeader title={`Search Results (${searchResults.length})`} />
            {searchResults.map((service) => (
              <ServiceListCard
                key={service.id}
                id={service.id}
                name={service.name}
                description={service.description}
                icon={service.icon}
                price={service.price}
                duration={service.duration}
                rating={service.rating}
                reviewCount={service.reviewCount}
                onPress={() => onServicePress(service.id)}
                onBook={() => console.log('Book:', service.name)}
              />
            ))}
          </>
        ) : (
          <EmptyState
            icon="🔍"
            title="No results found"
            description={`No services match "${searchText}". Try a different search.`}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
