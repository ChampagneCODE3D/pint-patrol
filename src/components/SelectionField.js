import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export function SelectionField({
  label,
  value,
  options,
  onSelect,
  disabled = false,
  loading = false,
}) {
  const [visible, setVisible] = useState(false);
  const sortedOptions = useMemo(
    () => [...options].sort((a, b) => a.localeCompare(b)),
    [options]
  );

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || 'Not selected'}`}
        disabled={disabled}
        onPress={() => setVisible(true)}
        style={({ pressed }) => [
          styles.field,
          disabled && styles.disabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <View>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value} numberOfLines={1}>
            {loading ? 'Loading...' : value || 'Select'}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={20} color="#5C686B" />
      </Pressable>

      <Modal
        animationType="slide"
        transparent
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          <Pressable style={styles.sheet} onPress={(event) => event.stopPropagation()}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>{label}</Text>
            <ScrollView style={styles.optionList}>
              {sortedOptions.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    onSelect(option);
                    setVisible(false);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    option === value && styles.selectedOption,
                    pressed && styles.optionPressed,
                  ]}
                >
                  <Text style={[styles.optionText, option === value && styles.selectedText]}>
                    {option}
                  </Text>
                  {option === value && (
                    <Ionicons name="checkmark-circle" size={20} color="#147B7F" />
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 68,
    borderWidth: 1,
    borderColor: '#C8D1D2',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  disabled: {
    backgroundColor: '#F1F4F4',
    opacity: 0.7,
  },
  pressed: {
    borderColor: '#147B7F',
  },
  label: {
    color: '#147B7F',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 3,
  },
  value: {
    color: '#202A2E',
    fontSize: 16,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 31, 34, 0.42)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '72%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#CDD6D7',
    marginTop: 10,
    marginBottom: 10,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#202A2E',
    marginBottom: 10,
  },
  optionList: {
    flexGrow: 0,
  },
  option: {
    minHeight: 52,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedOption: {
    backgroundColor: '#F1F8F8',
  },
  optionPressed: {
    backgroundColor: '#EAF4F3',
  },
  optionText: {
    color: '#273336',
    fontSize: 16,
  },
  selectedText: {
    color: '#147B7F',
    fontWeight: '700',
  },
});
