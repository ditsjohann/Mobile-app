import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  const c = useColors();
  return (
    <View style={[styles.box, { borderColor: c.line, backgroundColor: c.surface }]}>
      <Ionicons name="search" size={18} color={c.textSecondary} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={c.textMuted}
        accessibilityLabel="Search"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, { color: c.text }]}
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChange('')} accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={8}>
          <Ionicons name="close-circle" size={18} color={c.textMuted} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, borderWidth: Stroke.bold, borderRadius: Radius.md, paddingHorizontal: Space.md },
  input: { flex: 1, height: 46, fontFamily: Fonts.body, fontSize: 16 },
});
