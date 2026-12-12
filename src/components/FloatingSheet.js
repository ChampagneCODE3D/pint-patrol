import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrideAccent } from './PrideAccent';

export function FloatingSheet({ visible, title, theme, onClose, onDismiss, closeLabel = 'Close sheet', children, footer }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} onDismiss={onDismiss}>
      <SafeAreaView style={styles.overlay}>
        <View style={[styles.sheet, { backgroundColor: theme.surface, borderColor: theme.border }]} accessibilityViewIsModal>
          <PrideAccent theme={theme} backgroundColor={theme.surface} borderRadius={16} />
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={[styles.title, { color: theme.brand }]}>{title}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={closeLabel} onPress={onClose} style={styles.close}>
              <Ionicons name="close" size={22} color={theme.brand} accessible={false} />
            </Pressable>
          </View>
          {children}
          {footer}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { width: '100%', maxWidth: 560, maxHeight: '85%', borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingBottom: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 18, fontWeight: '700', flexShrink: 1 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
