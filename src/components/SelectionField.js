import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { countryFlags, theme as defaultTheme } from '../theme';

export function SelectionField({
  label,
  value,
  options,
  onSelect,
  disabled = false,
  loading = false,
  theme = defaultTheme,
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
          {
            backgroundColor: theme.selectionSurface ?? theme.surface,
            borderColor: theme.border,
          },
          disabled && [
            styles.disabled,
            {
              backgroundColor: theme.disabledSurface ?? theme.surfaceAlt,
              borderColor: theme.border,
              opacity: theme.disabledOpacity ?? 0.7,
            },
          ],
          pressed && !disabled && [styles.pressed, { borderColor: theme.green }],
        ]}
      >
        <View>
          <Text style={[styles.label, { color: theme.greenLight }]}>{label}</Text>
          <View style={styles.valueRow}>
            {value && label === 'Country' && (
              <Image
                source={countryFlags[value]}
                style={styles.flag}
                resizeMode="contain"
              />
            )}
            <Text
              style={[styles.value, { color: theme.selectionColor ?? theme.text }]}
              numberOfLines={1}
            >
              {loading ? 'Loading...' : value || 'Select'}
            </Text>
          </View>
        </View>
        <Ionicons
          name="chevron-down"
          size={20}
          color={theme.selectionColor ?? theme.textMuted}
        />
      </Pressable>

      <Modal
        animationType="slide"
        transparent
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          <Pressable
            style={[styles.sheet, { backgroundColor: theme.surface, borderColor: theme.border }]}
            onPress={(event) => event.stopPropagation()}
          >
            <View style={[styles.sheetHandle, { backgroundColor: theme.border }]} />
            <Text style={[styles.sheetTitle, { color: theme.text }]}>{label}</Text>
            <ScrollView
              style={styles.optionList}
              showsVerticalScrollIndicator={false}
            >
              {sortedOptions.map((option) => (
                <Pressable
                  key={option}
                  onPress={() => {
                    onSelect(option);
                    setVisible(false);
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    { borderBottomColor: theme.border },
                    option === value && [
                      styles.selectedOption,
                      { backgroundColor: theme.surfaceAlt },
                    ],
                    pressed && [styles.optionPressed, { backgroundColor: theme.surfaceAlt }],
                  ]}
                >
                  <View style={styles.optionLabel}>
                    {label === 'Country' && (
                      <Image
                        source={countryFlags[option]}
                        style={styles.optionFlag}
                        resizeMode="contain"
                      />
                    )}
                    <Text
                      style={[
                        styles.optionText,
                        { color: theme.text },
                        option === value && [styles.selectedText, { color: theme.greenLight }],
                      ]}
                    >
                      {option}
                    </Text>
                  </View>
                  {option === value && (
                    <Ionicons name="checkmark-circle" size={20} color={theme.greenLight} />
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
    borderColor: defaultTheme.border,
    borderRadius: 10,
    backgroundColor: defaultTheme.surface,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  disabled: {
    opacity: 0.7,
  },
  pressed: {
    borderColor: defaultTheme.green,
  },
  label: {
    color: defaultTheme.greenLight,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 3,
  },
  value: {
    color: defaultTheme.text,
    fontSize: 16,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    width: 32,
    height: 22,
    marginRight: 8,
    borderRadius: 3,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 10, 12, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '72%',
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: defaultTheme.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: defaultTheme.border,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: defaultTheme.border,
    marginTop: 10,
    marginBottom: 10,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: defaultTheme.text,
    marginBottom: 10,
  },
  optionList: {
    flexGrow: 0,
  },
  option: {
    minHeight: 52,
    borderBottomWidth: 1,
    borderBottomColor: defaultTheme.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedOption: {
    backgroundColor: defaultTheme.surfaceAlt,
  },
  optionPressed: {
    backgroundColor: defaultTheme.surfaceAlt,
  },
  optionText: {
    color: defaultTheme.text,
    fontSize: 16,
  },
  optionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionFlag: {
    width: 38,
    height: 25,
    marginRight: 10,
    borderRadius: 3,
  },
  selectedText: {
    color: defaultTheme.greenLight,
    fontWeight: '700',
  },
});
