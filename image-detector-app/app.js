import React, { useState } from 'react';
import { View, Button, Image, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

export default function App() {
  const [image, setImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permission needed!");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      base64: false,
    });

    if (!result.cancelled) {
      setImage(result);
      setResultImage(null);
    }
  };

  const detectObjects = async () => {
    if (!image) return;

    setLoading(true);

    const formData = new FormData();
    formData.append('file', {
      uri: image.uri,
      name: 'image.jpg',
      type: 'image/jpeg',
    });

    try {
      const response = await axios.post('http://100.64.216.246:8000/detect/?tts=true', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        responseType: 'blob',
      });

      const blob = response.data;
      const resultUri = URL.createObjectURL(blob);
      setResultImage(resultUri);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Detection failed.");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Button title="Pick an image" onPress={pickImage} />
      {image && (
        <>
          <Image source={{ uri: image.uri }} style={styles.image} />
          <Button title="Detect Objects" onPress={detectObjects} />
        </>
      )}
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      {resultImage && <Image source={{ uri: resultImage }} style={styles.image} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    marginTop: 20,
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
});
