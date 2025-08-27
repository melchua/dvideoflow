import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';

import { SafeScreen } from '@/components/templates';
import { useTheme } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { databaseService, type Video, type PracticeSession } from '@/services/database';
import { permissionsService } from '@/services/permissions';

type ImportVideoScreenNavigationProp = StackNavigationProp<RootStackParamList, Paths.ImportVideo>;

interface PhotoVideo {
  uri: string;
  creationTime: number;
  duration?: number;
  width?: number;
  height?: number;
}

const { width } = Dimensions.get('window');
const itemSize = (width - 48) / 3; // 3 items per row with padding

export function ImportVideo() {
  const { colors, fonts, gutters, layout } = useTheme();
  const navigation = useNavigation<ImportVideoScreenNavigationProp>();
  
  const [videos, setVideos] = useState<PhotoVideo[]>([]);
  const [selectedVideos, setSelectedVideos] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);

  React.useEffect(() => {
    initializeVideos();
  }, []);

  const initializeVideos = async () => {
    await loadVideos();
  };

  const loadVideos = async () => {
    try {
      setLoading(true);
      const result = await CameraRoll.getPhotos({
        first: 100,
        assetType: 'Videos',
        groupTypes: 'All',
      });

      const videoAssets = result.edges.map(edge => ({
        uri: edge.node.image.uri,
        creationTime: new Date(edge.node.timestamp).getTime(),
        duration: edge.node.image.playableDuration,
        width: edge.node.image.width,
        height: edge.node.image.height,
      }));

      // Sort by creation time (newest first)
      videoAssets.sort((a, b) => b.creationTime - a.creationTime);
      
      setVideos(videoAssets);
    } catch (error) {
      console.error('Failed to load videos:', error);
      Alert.alert('Error', 'Failed to load videos from camera roll.');
    } finally {
      setLoading(false);
    }
  };

  const toggleVideoSelection = (uri: string) => {
    setSelectedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(uri)) {
        newSet.delete(uri);
      } else {
        newSet.add(uri);
      }
      return newSet;
    });
  };

  const createSessionFromVideos = async (videos: PhotoVideo[]): Promise<number> => {
    // Group videos by day and find session boundaries
    const sessionStart = Math.min(...videos.map(v => v.creationTime));
    const sessionEnd = Math.max(...videos.map(v => v.creationTime));
    
    // Create a practice session
    const session: Omit<PracticeSession, 'id'> = {
      date: sessionStart,
      startTime: sessionStart,
      endTime: sessionEnd,
      style: 'Practice', // Default style, can be changed later
      notes: `Imported ${videos.length} videos`,
    };

    return await databaseService.createSession(session);
  };

  const importSelectedVideos = async () => {
    if (selectedVideos.size === 0) {
      Alert.alert('No Videos Selected', 'Please select at least one video to import.');
      return;
    }

    try {
      setImporting(true);
      
      const videosToImport = videos.filter(video => selectedVideos.has(video.uri));
      
      // Create session for these videos
      const sessionId = await createSessionFromVideos(videosToImport);
      
      // Save videos to database
      for (let i = 0; i < videosToImport.length; i++) {
        const video = videosToImport[i];
        const videoId = `imported_${Date.now()}_${i}`;
        
        const videoData: Video = {
          id: videoId,
          uri: video.uri,
          sessionId,
          takeNumber: i + 1,
          isBestTake: false,
          isFinalTake: false,
          mirrorMode: false,
          speed: 1.0,
          createdAt: video.creationTime,
        };

        await databaseService.saveVideo(videoData);
      }

      Alert.alert(
        'Import Complete',
        `Successfully imported ${selectedVideos.size} video${selectedVideos.size !== 1 ? 's' : ''} to a new practice session.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );

    } catch (error) {
      console.error('Failed to import videos:', error);
      Alert.alert('Import Failed', 'Failed to import selected videos. Please try again.');
    } finally {
      setImporting(false);
    }
  };

  const formatDuration = (seconds?: number): string => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderVideo = ({ item }: { item: PhotoVideo }) => {
    const isSelected = selectedVideos.has(item.uri);
    
    return (
      <TouchableOpacity
        style={[
          styles.videoItem,
          { 
            borderColor: isSelected ? colors.purple500 : colors.gray200,
            borderWidth: isSelected ? 3 : 1,
          }
        ]}
        onPress={() => toggleVideoSelection(item.uri)}
      >
        <Image
          source={{ uri: item.uri }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        
        {/* Duration overlay */}
        {item.duration && (
          <View style={[
            styles.durationOverlay,
            { backgroundColor: 'rgba(0,0,0,0.7)' }
          ]}>
            <Text style={[fonts.size_12, { color: colors.white }]}>
              {formatDuration(item.duration)}
            </Text>
          </View>
        )}
        
        {/* Selection indicator */}
        {isSelected && (
          <View style={[
            styles.selectionOverlay,
            { backgroundColor: 'rgba(147, 51, 234, 0.8)' }
          ]}>
            <View style={[
              styles.checkmark,
              { backgroundColor: colors.white }
            ]}>
              <Text style={[fonts.size_16, { color: colors.purple500 }]}>✓</Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderHeader = () => (
    <View style={[gutters.paddingHorizontal_16, gutters.paddingVertical_16]}>
      <Text style={[fonts.size_16, { color: colors.gray600 }, gutters.marginBottom_8]}>
        Select videos from your camera roll to import into DanceVault.
      </Text>
      <Text style={[fonts.size_14, { color: colors.gray500 }]}>
        {selectedVideos.size} video{selectedVideos.size !== 1 ? 's' : ''} selected
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeScreen>
        <View style={[layout.flex_1, layout.center]}>
          <Text style={[fonts.size_16, { color: colors.gray600 }]}>
            Loading videos...
          </Text>
        </View>
      </SafeScreen>
    );
  }

  return (
    <SafeScreen>
      <View style={[layout.flex_1, { backgroundColor: colors.gray50 }]}>
        {/* Header */}
        <View style={[
          layout.row, 
          layout.justifyBetween, 
          layout.itemsCenter,
          gutters.paddingHorizontal_16,
          gutters.paddingVertical_16,
          { backgroundColor: colors.white, borderBottomColor: colors.gray200, borderBottomWidth: 1 }
        ]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={[fonts.size_16, { color: colors.purple500 }]}>
              Cancel
            </Text>
          </TouchableOpacity>
          
          <Text style={[fonts.size_18, fonts.bold, { color: colors.gray900 }]}>
            Import Videos
          </Text>
          
          <TouchableOpacity 
            onPress={importSelectedVideos}
            disabled={selectedVideos.size === 0 || importing}
          >
            <Text style={[
              fonts.size_16, 
              fonts.bold,
              { 
                color: selectedVideos.size === 0 || importing 
                  ? colors.gray400 
                  : colors.purple500 
              }
            ]}>
              {importing ? 'Importing...' : 'Import'}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={videos}
          keyExtractor={(item, index) => `${item.uri}_${index}`}
          renderItem={renderVideo}
          numColumns={3}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={gutters.paddingBottom_16}
          columnWrapperStyle={videos.length > 0 ? styles.row : undefined}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  row: {
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginBottom: 4,
  },
  videoItem: {
    width: itemSize,
    height: itemSize,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  durationOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  selectionOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});