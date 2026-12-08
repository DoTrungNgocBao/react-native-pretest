
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  StatusBar,
  ScrollView,
} from 'react-native';

export default function App() {
  const [noiDung, setNoiDung] = useState('');
  const [daLuu, setDaLuu] = useState('');

  // Lưu nội dung
  const handleLuu = () => {
    const giaTri = noiDung.trim();

    if (giaTri !== '') {
      setDaLuu(giaTri);
      Keyboard.dismiss();
    }
  };

  // Xóa nội dung
  const handleXoa = () => {
    setNoiDung('');
    setDaLuu('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView keyboardShouldPersistTaps="handled">

        {/* Tiêu đề */}
        <View style={styles.header}>
          <Text style={styles.icon}>📝</Text>
          <Text style={styles.title}>
            Ghi nhớ nhanh
          </Text>
          <Text style={styles.subtitle}>
            Lưu lại những điều quan trọng.
          </Text>
        </View>

        {/* Nhập nội dung */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>
            Nội dung ghi chú
          </Text>

          <Text style={styles.counter}>
            {noiDung.length} ký tự
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Bạn muốn ghi nhớ điều gì?"
          placeholderTextColor="#929992"
          value={noiDung}
          onChangeText={setNoiDung}
          multiline
          textAlignVertical="top"
        />

        {/* Các nút chức năng */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleLuu}
          >
            <Text style={styles.saveText}>
              Lưu ghi chú
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleXoa}
          >
            <Text style={styles.deleteText}>
              Xóa
            </Text>
          </TouchableOpacity>
        </View>

        {/* Hiển thị kết quả */}
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>
            Ghi chú đã lưu
          </Text>

          <View style={styles.line} />

          <Text style={styles.resultText}>
            {daLuu
              ? `Nội dung đã lưu: ${daLuu}`
              : 'Chưa lưu nội dung'}
          </Text>
        </View>

        {/* Chân trang */}
        <Text style={styles.footer}>
          MINI NOTES • REACT NATIVE
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5ED',
    padding: 20,
    paddingTop: 55,
  },

  header: {
    backgroundColor: '#244B3B',
    borderRadius: 18,
    padding: 24,
    marginBottom: 28,
  },

  icon: {
    fontSize: 35,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    color: '#C7DFD0',
    fontSize: 14,
    marginTop: 8,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#244B3B',
  },

  counter: {
    fontSize: 12,
    color: '#829186',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8DDD3',
    borderRadius: 12,
    padding: 16,
    minHeight: 130,
    fontSize: 16,
    color: '#244B3B',
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },

  saveButton: {
    flex: 2,
    backgroundColor: '#244B3B',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },

  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#EADFD5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },

  deleteText: {
    color: '#99523D',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#DFDFD3',
  },

  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#244B3B',
  },

  line: {
    height: 1,
    backgroundColor: '#E0E5DE',
    marginVertical: 15,
  },

  resultText: {
    fontSize: 16,
    color: '#52645A',
    lineHeight: 24,
  },

  footer: {
    textAlign: 'center',
    color: '#829186',
    fontSize: 11,
    letterSpacing: 1,
    marginTop: 35,
    marginBottom: 20,
  },
});
