import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { SafeScreen } from '@/components/templates';
import { useTheme } from '@/theme';
import type { RootStackParamList } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { databaseService, type PracticeSession } from '@/services/database';
import { permissionsService } from '@/services/permissions';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, Paths.Home>;

interface SessionWithVideoCount extends PracticeSession {
  videoCount: number;
}

export function Home() {
  const { colors, fonts, gutters, layout } = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  
  const [sessions, setSessions] = useState<SessionWithVideoCount[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      await databaseService.init();
      await loadSessions();
    } catch (error) {
      console.error('App initialization failed:', error);
      Alert.alert('Error', 'Failed to initialize the app. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadSessions = async () => {
    try {
      const allSessions = await databaseService.getSessions();
      
      // Get video count for each session
      const sessionsWithCount = await Promise.all(
        allSessions.map(async (session) => {
          const videos = await databaseService.getVideosBySession(session.id!);
          return {
            ...session,
            videoCount: videos.length,
          };
        })
      );
      
      setSessions(sessionsWithCount);
    } catch (error) {
      console.error('Failed to load sessions:', error);
      Alert.alert('Error', 'Failed to load practice sessions.');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  };

  const handleImportVideo = async () => {
    navigation.navigate(Paths.ImportVideo);
  };

  const handleSessionPress = (sessionId: number) => {
    navigation.navigate(Paths.SessionDetail, { sessionId });
  };

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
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

  const renderSession = ({ item }: { item: SessionWithVideoCount }) => (
    <TouchableOpacity
      style={[
        styles.sessionCard,
        { backgroundColor: colors.gray50, borderColor: colors.gray200 }
      ]}
      onPress={() => handleSessionPress(item.id!)}
    >
      <View style={[layout.row, layout.justifyBetween, gutters.marginBottom_8]}>
        <Text style={[fonts.size_16, fonts.bold, { color: colors.gray900 }]}>
          {item.style || 'Practice Session'}
        </Text>
        <Text style={[fonts.size_14, { color: colors.gray600 }]}>
          {item.videoCount} video{item.videoCount !== 1 ? 's' : ''}
        </Text>
      </View>
      
      <Text style={[fonts.size_14, { color: colors.gray600 }, gutters.marginBottom_4]}>
        {formatDate(item.date)}
      </Text>
      
      {(item.startTime || item.endTime) && (
        <Text style={[fonts.size_12, { color: colors.gray500 }, gutters.marginBottom_8]}>
          {formatTime(item.startTime, item.endTime)}
        </Text>
      )}
      
      {item.goals && (
        <Text style={[fonts.size_14, { color: colors.gray700 }]} numberOfLines={2}>
          {item.goals}
        </Text>
      )}
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={[layout.flex_1, layout.center, gutters.paddingHorizontal_24]}>
      <Text style={[fonts.size_18, fonts.bold, { color: colors.gray900 }, gutters.marginBottom_8]}>
        Welcome to DanceVault!
      </Text>
      <Text style={[fonts.size_16, { color: colors.gray600, textAlign: 'center' }, gutters.marginBottom_24]}>
        Start organizing your dance practice by importing your first videos.
      </Text>
      <TouchableOpacity
        style={[
          styles.importButton,
          { backgroundColor: colors.purple500 }
        ]}
        onPress={handleImportVideo}
      >
        <Text style={[fonts.size_16, fonts.bold, { color: colors.white }]}>
          Import Videos
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <SafeScreen>
        <View style={[layout.flex_1, layout.center]}>
          <Text style={[fonts.size_16, { color: colors.gray600 }]}>
            Loading...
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
          <Text style={[fonts.size_24, fonts.bold, { color: colors.gray900 }]}>
            DanceVault
          </Text>
          <TouchableOpacity
            style={[
              styles.importButtonSmall,
              { backgroundColor: colors.purple500 }
            ]}
            onPress={handleImportVideo}
          >
            <Text style={[fonts.size_14, fonts.bold, { color: colors.white }]}>
              + Import
            </Text>
          </TouchableOpacity>
        </View>

        {/* Sessions List */}
        {sessions.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={sessions}
            keyExtractor={(item) => item.id!.toString()}
            renderItem={renderSession}
            contentContainerStyle={gutters.padding_16}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  sessionCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  importButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  importButtonSmall: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
});