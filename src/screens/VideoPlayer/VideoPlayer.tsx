import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';
import Video from 'react-native-video';

import { useTheme } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { databaseService, type Video as VideoData } from '@/services/database';

type VideoPlayerScreenNavigationProp = StackNavigationProp<RootStackParamList, Paths.VideoPlayer>;
type VideoPlayerScreenRouteProp = RouteProp<RootStackParamList, Paths.VideoPlayer>;

const { width, height } = Dimensions.get('window');

export function VideoPlayer() {
  const { colors, fonts, layout } = useTheme();
  const navigation = useNavigation<VideoPlayerScreenNavigationProp>();
  const route = useRoute<VideoPlayerScreenRouteProp>();
  
  const { videoId, sessionId } = route.params;
  
  const [video, setVideo] = useState<VideoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    loadVideo();
  }, [videoId]);

  useEffect(() => {
    // Hide status bar when video loads
    StatusBar.setHidden(true);
    
    return () => {
      // Show status bar when leaving
      StatusBar.setHidden(false);
    };
  }, []);

  const loadVideo = async () => {
    try {
      setLoading(true);
      
      // Get all videos and find the current one
      const allVideos = await databaseService.getAllVideos();
      const currentVideo = allVideos.find(v => v.id === videoId);
      
      if (!currentVideo) {
        Alert.alert('Error', 'Video not found.');
        navigation.goBack();
        return;
      }
      
      setVideo(currentVideo);
      
    } catch (error) {
      console.error('Failed to load video:', error);
      Alert.alert('Error', 'Failed to load video.');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleMarkBestTake = async () => {
    if (!video) return;
    
    try {
      await databaseService.markBestTake(video.id, sessionId);
      
      // Update local state
      setVideo(prev => prev ? { ...prev, isBestTake: true } : null);
      
      Alert.alert('Success', 'Video marked as best take!');
    } catch (error) {
      console.error('Failed to mark best take:', error);
      Alert.alert('Error', 'Failed to mark video as best take.');
    }
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const togglePlayPause = () => {
    setPaused(!paused);
  };

  if (loading || !video) {
    return (
      <View style={[layout.flex_1, layout.center, { backgroundColor: colors.black }]}>
        <Text style={[fonts.size_16, { color: colors.white }]}>
          Loading video...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.videoContainer} 
        onPress={toggleControls}
        activeOpacity={1}
      >
        <Video
          source={{ uri: video.uri }}
          style={styles.video}
          controls={false}
          resizeMode="contain"
          paused={paused}
          repeat={true}
          onError={(error) => {
            console.error('Video playback error:', error);
            Alert.alert('Playback Error', 'Failed to play video.');
          }}
        />
        
        {/* Controls overlay */}
        {showControls && (
          <View style={styles.controlsOverlay}>
            {/* Top controls */}
            <View style={[styles.topControls, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backButton}
              >
                <Text style={[fonts.size_16, { color: colors.white }]}>
                  ← Back
                </Text>
              </TouchableOpacity>
              
              <View style={layout.flex_1} />
              
              {video.isBestTake && (
                <View style={[
                  styles.bestTakeBadge,
                  { backgroundColor: 'rgba(251, 191, 36, 0.9)' }
                ]}>
                  <Text style={[fonts.size_12, fonts.bold, { color: colors.white }]}>
                    ⭐ BEST TAKE
                  </Text>
                </View>
              )}
            </View>
            
            {/* Center play/pause button */}
            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
              onPress={togglePlayPause}
            >
              <Text style={[fonts.size_32, { color: colors.white }]}>
                {paused ? '▶️' : '⏸️'}
              </Text>
            </TouchableOpacity>
            
            {/* Bottom controls */}
            <View style={[styles.bottomControls, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
              <View style={styles.videoInfo}>
                <Text style={[fonts.size_14, fonts.bold, { color: colors.white }]}>
                  Take {video.takeNumber || 1}
                </Text>
                <Text style={[fonts.size_12, { color: colors.gray300 }]}>
                  {new Date(video.createdAt).toLocaleString()}
                </Text>
              </View>
              
              <View style={layout.flex_1} />
              
              {!video.isBestTake && (
                <TouchableOpacity
                  onPress={handleMarkBestTake}
                  style={[
                    styles.markBestButton,
                    { backgroundColor: colors.yellow500 }
                  ]}
                >
                  <Text style={[fonts.size_12, fonts.bold, { color: colors.black }]}>
                    Mark as Best Take
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  video: {
    width: width,
    height: height,
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50, // Account for status bar
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  bestTakeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -35 }, { translateY: -35 }],
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 50, // Account for home indicator
  },
  videoInfo: {
    flex: 1,
  },
  markBestButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
});