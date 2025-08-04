import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import colors from '../constants/colors';

const HomeScreen = () => {
  const [batchName, setBatchName] = useState(`Batch-${Math.random().toString(36).substring(2, 6)}`);
  const [batchId] = useState(`${batchName}_${new Date().toISOString()}`);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Batch Name</Text>
      <TextInput
        style={styles.input}
        value={batchName}
        onChangeText={setBatchName}
        placeholder="Enter Batch Name"
        placeholderTextColor={colors.textSecondary}
      />

      <Text style={styles.label}>Batch ID</Text>
      <Text style={styles.value}>{batchId}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ImageCapture' as never)}
      >
        <Text style={styles.buttonText}>Scan Serial Number</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: colors.white,
    color: colors.textPrimary,
  },
  value: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});