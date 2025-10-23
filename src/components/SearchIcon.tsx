import React from 'react';
import { View, StyleSheet } from 'react-native';

const SearchIcon: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.circle} />
      <View style={styles.handle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 16,
    height: 16,
    position: 'relative',
  },
  circle: {
    width: 12,
    height: 12,
    borderWidth: 2,
    borderColor: '#666',
    borderRadius: 6,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  handle: {
    width: 6,
    height: 2,
    backgroundColor: '#666',
    position: 'absolute',
    bottom: 1,
    right: 1,
    transform: [{ rotate: '45deg' }],
  },
});

export default SearchIcon;
