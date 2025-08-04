import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About DataBricks</Text>
      <Text style={styles.description}>
        DataBricks is a diagnostic tool that helps capture and analyze hardware damage on devices like laptops and phones. Built with React Native using Expo.
      </Text>
    </View>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
});