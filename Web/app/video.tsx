import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { useRouter } from "expo-router";

export default function VideoPlayerPage() {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<any>({});
  const router = useRouter();

  return (
    <View className="flex-1 bg-white items-center pt-12 px-4">
      <Text className="text-2xl font-bold text-gray-800 mb-4">
        🎥 HLS Video Player
      </Text>

      {/* Video Box */}
      <View className="w-full h-64 bg-black rounded-2xl overflow-hidden mb-5">
        <Video
          ref={videoRef}
          style={{ width: "100%", height: "100%" }}
          source={{
            uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
          }}
          useNativeControls
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay
          onPlaybackStatusUpdate={(status) => setStatus(() => status)}
        />
      </View>

      {/* Playback Buttons */}
      <View className="flex-row justify-around w-full mb-5">
        <TouchableOpacity
          className="bg-blue-600 px-5 py-3 rounded-2xl"
          onPress={() => videoRef.current?.playAsync()}
        >
          <Text className="text-white font-semibold">▶️ Play</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-orange-500 px-5 py-3 rounded-2xl"
          onPress={() => videoRef.current?.pauseAsync()}
        >
          <Text className="text-white font-semibold">⏸ Pause</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-gray-700 px-5 py-3 rounded-2xl"
          onPress={() => videoRef.current?.presentFullscreenPlayer()}
        >
          <Text className="text-white font-semibold">⛶ Fullscreen</Text>
        </TouchableOpacity>
      </View>

      {/* Back Button */}
      <TouchableOpacity
        className="bg-green-600 w-4/5 py-3 rounded-2xl mt-auto mb-10"
        onPress={() => router.push("/")}
      >
        <Text className="text-white text-base font-semibold text-center">
          ⬅️ Back to WebView
        </Text>
      </TouchableOpacity>
    </View>
  );
}
