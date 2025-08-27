import React, { useEffect, useState } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RouteProp } from '@react-navigation/native';

import { SafeScreen } from '@/components/templates';
import { useTheme } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { databaseService, type Video, type PracticeSession } from '@/services/database';

type SessionDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, Paths.SessionDetail>;
type SessionDetailScreenRouteProp = RouteProp<RootStackParamList, Paths.SessionDetail>;

const { width } = Dimensions.get('window');
const itemSize = (width - 48) / 2; // 2 items per row with padding

export function SessionDetail() {
  const { colors, fonts, gutters, layout } = useTheme();
  const navigation = useNavigation<SessionDetailScreenNavigationProp>();
  const route = useRoute<SessionDetailScreenRouteProp>();
  
  const { sessionId } = route.params;
  
  const [session, setSession] = useState<PracticeSession | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSessionData();
  }, [sessionId]);

  const loadSessionData = async () => {
    try {
      setLoading(true);
      
      // Load session details
      const sessions = await databaseService.getSessions();
      const currentSession = sessions.find(s => s.id === sessionId);
      setSession(currentSession || null);
      
      // Load session videos
      const sessionVideos = await databaseService.getVideosBySession(sessionId);
      setVideos(sessionVideos);
      
    } catch (error) {
      console.error('Failed to load session data:', error);
      Alert.alert('Error', 'Failed to load session details.');
    } finally {
      setLoading(false);
    }
  };

  const handleVideoPress = (videoId: string) => {
    navigation.navigate(Paths.VideoPlayer, { videoId, sessionId });
  };

  const handleMarkBestTake = async (videoId: string) => {
    try {
      await databaseService.markBestTake(videoId, sessionId);
      await loadSessionData(); // Refresh the data
      
      Alert.alert('Success', 'Video marked as best take!');
    } catch (error) {
      console.error('Failed to mark best take:', error);
      Alert.alert('Error', 'Failed to mark video as best take.');
    }
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (startTime?: number, endTime?: number): string => {
    if (!startTime && !endTime) return '';
    
    const format = (time: number) => 
      new Date(time).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

    if (startTime && endTime) {
      return `${format(startTime)} - ${format(endTime)}`;
    } else if (startTime) {
      return `Started ${format(startTime)}`;
    }
    return '';
  };

  const renderVideo = ({ item, index }: { item: Video; index: number }) => (
    <TouchableOpacity
      style={[
        styles.videoItem,
        { 
          backgroundColor: colors.white,
          borderColor: item.isBestTake ? colors.yellow400 : colors.gray200,
          borderWidth: item.isBestTake ? 3 : 1,
        }
      ]}
      onPress={() => handleVideoPress(item.id)}
    >
      <View style={styles.thumbnail}>
        <Image
          source={{ uri: item.uri }}
          style={styles.thumbnailImage}
          resizeMode="cover"
        />
        
        {/* Best take indicator */}
        {item.isBestTake && (
          <View style={[
            styles.bestTakeOverlay,
            { backgroundColor: 'rgba(251, 191, 36, 0.9)' }
          ]}>
            <Text style={[fonts.size_12, fonts.bold, { color: colors.white }]}>
              ⭐ BEST
            </Text>
          </View>
        )}
        
        {/* Take number */}
        <View style={[
          styles.takeNumber,
          { backgroundColor: 'rgba(0,0,0,0.7)' }
        ]}>
          <Text style={[fonts.size_12, { color: colors.white }]}>
            Take {item.takeNumber || index + 1}
          </Text>
        </View>
      </View>
      
      {/* Video actions */}
      <View style={[layout.row, layout.justifyBetween, layout.itemsCenter, gutters.padding_8]}>
        <Text style={[fonts.size_12, { color: colors.gray600 }]} numberOfLines={1}>
          {new Date(item.createdAt).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          })}
        </Text>
        
        {!item.isBestTake && (
          <TouchableOpacity
            onPress={() => handleMarkBestTake(item.id)}
            style={[
              styles.markBestButton,
              { borderColor: colors.gray300 }
            ]}
          >
            <Text style={[fonts.size_12, { color: colors.gray600 }]}>
              Mark Best
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={[gutters.padding_16]}>
      {session && (
        <>
          <Text style={[fonts.size_24, fonts.bold, { color: colors.gray900 }, gutters.marginBottom_8]}>
            {session.style || 'Practice Session'}
          </Text>
          
          <Text style={[fonts.size_16, { color: colors.gray600 }, gutters.marginBottom_4]}>
            {formatDate(session.date)}
          </Text>
          
          {(session.startTime || session.endTime) && (
            <Text style={[fonts.size_14, { color: colors.gray500 }, gutters.marginBottom_12]}>
              {formatTime(session.startTime, session.endTime)}
            </Text>
          )}
          
          {session.goals && (
            <View style={gutters.marginBottom_12}>
              <Text style={[fonts.size_14, fonts.bold, { color: colors.gray700 }, gutters.marginBottom_4]}>
                Goals:
              </Text>
              <Text style={[fonts.size_14, { color: colors.gray700 }]}>
                {session.goals}
              </Text>
            </View>
          )}
          
          {session.notes && (
            <View style={gutters.marginBottom_12}>
              <Text style={[fonts.size_14, fonts.bold, { color: colors.gray700 }, gutters.marginBottom_4]}>
                Notes:
              </Text>
              <Text style={[fonts.size_14, { color: colors.gray700 }]}>
                {session.notes}
              </Text>
            </View>
          )}
        </>
      )}
      
      <Text style={[fonts.size_18, fonts.bold, { color: colors.gray900 }, gutters.marginBottom_12]}>
        Videos ({videos.length})
      </Text>
    </View>
  );

  const renderEmptyState = () => (
    <View style={[layout.center, gutters.padding_24]}>
      <Text style={[fonts.size_16, { color: colors.gray500, textAlign: 'center' }]}>
        No videos in this practice session yet.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeScreen>
        <View style={[layout.flex_1, layout.center]}>
          <Text style={[fonts.size_16, { color: colors.gray600 }]}>
            Loading session...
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
              ← Back
            </Text>
          </TouchableOpacity>
          
          <Text style={[fonts.size_18, fonts.bold, { color: colors.gray900 }]}>
            Practice Session
          </Text>
          
          <View style={{ width: 60 }} /> {/* Spacer for center alignment */}
        </View>

        <FlatList
          data={videos}
          keyExtractor={(item) => item.id}
          renderItem={renderVideo}
          numColumns={2}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={videos.length === 0 ? layout.flex_1 : gutters.paddingBottom_16}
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
    marginBottom: 12,
  },
  videoItem: {
    width: itemSize,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  thumbnail: {
    width: '100%',
    height: itemSize * 0.75,
    position: 'relative',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  bestTakeOverlay: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  takeNumber: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  markBestButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});