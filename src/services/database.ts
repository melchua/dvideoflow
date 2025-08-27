import SQLite from 'react-native-sqlite-storage';

// Enable promise API and debugging
SQLite.enablePromise(true);
if (__DEV__) {
  SQLite.DEBUG(true);
}

export interface PracticeSession {
  id?: number;
  date: number;
  startTime?: number;
  endTime?: number;
  style?: string;
  goals?: string;
  notes?: string;
  location?: string;
  energyLevel?: 'full_out' | 'marking' | 'light';
}

export interface Video {
  id: string;
  uri: string;
  sessionId?: number;
  takeNumber?: number;
  isBestTake: boolean;
  isFinalTake: boolean;
  role?: 'leader' | 'follower' | 'solo' | 'both';
  partnerName?: string;
  angle?: 'front' | 'side' | 'back' | 'close_up' | 'wide';
  mirrorMode: boolean;
  speed: number;
  createdAt: number;
}

export interface DanceTag {
  id?: number;
  name: string;
  category: 'style' | 'move' | 'music' | 'choreo' | 'mistake' | 'progress' | 'event';
}

export interface VideoTag {
  videoId: string;
  tagId: number;
}

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async init(): Promise<void> {
    try {
      this.db = await SQLite.openDatabase({
        name: 'dancevault.db',
        location: 'default',
      });

      await this.createTables();
      await this.insertDefaultTags();
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization failed:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const queries = [
      `CREATE TABLE IF NOT EXISTS practice_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date INTEGER NOT NULL,
        start_time INTEGER,
        end_time INTEGER,
        style TEXT,
        goals TEXT,
        notes TEXT,
        location TEXT,
        energy_level TEXT CHECK(energy_level IN ('full_out', 'marking', 'light'))
      )`,

      `CREATE TABLE IF NOT EXISTS videos (
        id TEXT PRIMARY KEY,
        uri TEXT NOT NULL,
        session_id INTEGER,
        take_number INTEGER,
        is_best_take BOOLEAN DEFAULT 0,
        is_final_take BOOLEAN DEFAULT 0,
        role TEXT CHECK(role IN ('leader', 'follower', 'solo', 'both')),
        partner_name TEXT,
        angle TEXT CHECK(angle IN ('front', 'side', 'back', 'close_up', 'wide')),
        mirror_mode BOOLEAN DEFAULT 0,
        speed REAL DEFAULT 1.0,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (session_id) REFERENCES practice_sessions(id)
      )`,

      `CREATE TABLE IF NOT EXISTS dance_tags (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE NOT NULL,
        category TEXT CHECK(category IN ('style', 'move', 'music', 'choreo', 'mistake', 'progress', 'event')) NOT NULL
      )`,

      `CREATE TABLE IF NOT EXISTS video_tags (
        video_id TEXT,
        tag_id INTEGER,
        PRIMARY KEY (video_id, tag_id),
        FOREIGN KEY (video_id) REFERENCES videos(id),
        FOREIGN KEY (tag_id) REFERENCES dance_tags(id)
      )`,
    ];

    for (const query of queries) {
      await this.db.executeSql(query);
    }
  }

  private async insertDefaultTags(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Check if tags already exist
    const [result] = await this.db.executeSql('SELECT COUNT(*) as count FROM dance_tags');
    if (result.rows.item(0).count > 0) return;

    const defaultTags = [
      // Dance Styles
      { name: 'Hip Hop', category: 'style' },
      { name: 'Breaking', category: 'style' },
      { name: 'Contemporary', category: 'style' },
      { name: 'Ballet', category: 'style' },
      { name: 'Jazz', category: 'style' },
      { name: 'Salsa', category: 'style' },
      { name: 'Ballroom', category: 'style' },
      { name: 'Swing', category: 'style' },
      
      // Common Moves
      { name: 'Toprock', category: 'move' },
      { name: 'Footwork', category: 'move' },
      { name: 'Power Move', category: 'move' },
      { name: 'Freeze', category: 'move' },
      { name: 'Pirouette', category: 'move' },
      { name: 'Leap', category: 'move' },
      
      // Progress
      { name: 'Learning', category: 'progress' },
      { name: 'Drilling', category: 'progress' },
      { name: 'Clean', category: 'progress' },
      { name: 'Performance Ready', category: 'progress' },
      
      // Common Issues
      { name: 'Timing Off', category: 'mistake' },
      { name: 'Footwork Issue', category: 'mistake' },
      { name: 'Balance Problem', category: 'mistake' },
    ];

    for (const tag of defaultTags) {
      await this.db.executeSql(
        'INSERT OR IGNORE INTO dance_tags (name, category) VALUES (?, ?)',
        [tag.name, tag.category]
      );
    }
  }

  // Session CRUD operations
  async createSession(session: Omit<PracticeSession, 'id'>): Promise<number> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      `INSERT INTO practice_sessions (date, start_time, end_time, style, goals, notes, location, energy_level) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        session.date,
        session.startTime || null,
        session.endTime || null,
        session.style || null,
        session.goals || null,
        session.notes || null,
        session.location || null,
        session.energyLevel || null,
      ]
    );

    return result.insertId;
  }

  async getSessions(): Promise<PracticeSession[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      'SELECT * FROM practice_sessions ORDER BY date DESC'
    );

    const sessions: PracticeSession[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      const row = result.rows.item(i);
      sessions.push({
        id: row.id,
        date: row.date,
        startTime: row.start_time,
        endTime: row.end_time,
        style: row.style,
        goals: row.goals,
        notes: row.notes,
        location: row.location,
        energyLevel: row.energy_level,
      });
    }

    return sessions;
  }

  // Video CRUD operations
  async saveVideo(video: Video): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.executeSql(
      `INSERT OR REPLACE INTO videos 
       (id, uri, session_id, take_number, is_best_take, is_final_take, role, partner_name, angle, mirror_mode, speed, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        video.id,
        video.uri,
        video.sessionId || null,
        video.takeNumber || null,
        video.isBestTake ? 1 : 0,
        video.isFinalTake ? 1 : 0,
        video.role || null,
        video.partnerName || null,
        video.angle || null,
        video.mirrorMode ? 1 : 0,
        video.speed,
        video.createdAt,
      ]
    );
  }

  async getVideosBySession(sessionId: number): Promise<Video[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      'SELECT * FROM videos WHERE session_id = ? ORDER BY take_number ASC',
      [sessionId]
    );

    return this.mapVideoResults(result);
  }

  async getAllVideos(): Promise<Video[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      'SELECT * FROM videos ORDER BY created_at DESC'
    );

    return this.mapVideoResults(result);
  }

  async markBestTake(videoId: string, sessionId?: number): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // First, unmark all other videos in the session as best take
    if (sessionId) {
      await this.db.executeSql(
        'UPDATE videos SET is_best_take = 0 WHERE session_id = ?',
        [sessionId]
      );
    }

    // Mark this video as best take
    await this.db.executeSql(
      'UPDATE videos SET is_best_take = 1 WHERE id = ?',
      [videoId]
    );
  }

  // Tag operations
  async getTags(): Promise<DanceTag[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      'SELECT * FROM dance_tags ORDER BY category, name'
    );

    const tags: DanceTag[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      const row = result.rows.item(i);
      tags.push({
        id: row.id,
        name: row.name,
        category: row.category,
      });
    }

    return tags;
  }

  async addTagToVideo(videoId: string, tagId: number): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.executeSql(
      'INSERT OR IGNORE INTO video_tags (video_id, tag_id) VALUES (?, ?)',
      [videoId, tagId]
    );
  }

  async getVideoTags(videoId: string): Promise<DanceTag[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [result] = await this.db.executeSql(
      `SELECT dt.* FROM dance_tags dt 
       JOIN video_tags vt ON dt.id = vt.tag_id 
       WHERE vt.video_id = ?`,
      [videoId]
    );

    const tags: DanceTag[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      const row = result.rows.item(i);
      tags.push({
        id: row.id,
        name: row.name,
        category: row.category,
      });
    }

    return tags;
  }

  // Helper method to map video results
  private mapVideoResults(result: SQLite.ResultSet): Video[] {
    const videos: Video[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      const row = result.rows.item(i);
      videos.push({
        id: row.id,
        uri: row.uri,
        sessionId: row.session_id,
        takeNumber: row.take_number,
        isBestTake: Boolean(row.is_best_take),
        isFinalTake: Boolean(row.is_final_take),
        role: row.role,
        partnerName: row.partner_name,
        angle: row.angle,
        mirrorMode: Boolean(row.mirror_mode),
        speed: row.speed,
        createdAt: row.created_at,
      });
    }
    return videos;
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = null;
    }
  }
}

export const databaseService = new DatabaseService();