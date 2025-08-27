# Product Requirements Document: DanceVault - Dance Video Organizer

## Executive Summary

DanceVault is a React Native mobile application specifically designed for dancers to organize, tag, and track their dance practice videos. Unlike generic photo apps that treat all videos the same, DanceVault understands the unique needs of dancers - from tracking choreography progress to comparing technique improvements across different takes and sessions.

## Problem Statement

Dancers face unique video organization challenges that generic gallery apps can't solve:

### Solo Dancer Pain Points

- **Can't find specific practice videos**: "Which take was the clean one?"
- **No progress tracking**: Can't easily compare week 1 vs week 8 of learning a piece
- **Lost choreography**: "I know I recorded that combo but where is it?"
- **No move-specific organization**: Can't group all windmill attempts together
- **Practice session chaos**: 50 videos from one session all look the same
- **Tutorial reference mess**: Screenshots and videos mixed with no organization

### Partner/Group Dancer Additional Pain Points

- **Formation tracking**: Can't note positions or spacing issues
- **Partner synchronization**: No way to mark sync problems to review
- **Role-specific practice**: Lead vs follow practice videos mixed together
- **Multiple angles**: Videos from different angles not grouped
- **Team feedback**: No way to mark sections that need work

## Target Users

### Primary Personas

**Solo Freestyle Dancer (Hip Hop/Breaking)**

- Records 20-30 videos per practice session
- Practices specific moves repeatedly
- Posts progress videos on social media
- Needs to track which moves are "clean"
- References tutorial videos while practicing

**Choreography Dancer (Contemporary/Jazz)**

- Learning multiple pieces simultaneously
- Records full runs and section practice
- Needs to track progress on each piece
- Preparing for auditions/performances
- Reviews videos with instructors

**Partner Dancer (Ballroom/Latin/Swing)**

- Records both solo practice and partner work
- Needs to track lead vs follow parts
- Reviews synchronization issues
- Multiple angles of same routine
- Competition preparation tracking

**Dance Instructor**

- Records student progress
- Creates reference videos for students
- Documents choreography for different classes
- Tracks student-specific corrections
- Organizes by class/level/style

## Core Features

### 1. Dance-Specific Video Organization

#### 1.1 Smart Session Detection

- **Description**: Automatically group videos from the same practice session
- **Acceptance Criteria**:
  - Auto-detect practice sessions based on timestamp gaps
  - Manual session creation option
  - Session summary (duration, take count, best takes)
  - Session goals and notes
  - Quick "Start New Session" button

#### 1.2 Dance Style Categorization

- **Description**: Pre-configured categories for different dance styles
- **Acceptance Criteria**:

  ```
  Solo Styles:
  ├── Hip Hop
  │   ├── Popping
  │   ├── Locking
  │   ├── Waacking
  │   └── House
  ├── Breaking
  │   ├── Toprock
  │   ├── Footwork
  │   ├── Power Moves
  │   └── Freezes
  ├── Contemporary/Modern
  ├── Ballet
  ├── Jazz
  └── Cultural
      ├── Afrobeats
      ├── Dancehall
      ├── K-pop
      └── Bollywood

  Partner Styles:
  ├── Ballroom
  │   ├── Waltz
  │   ├── Tango
  │   ├── Foxtrot
  │   └── Quickstep
  ├── Latin
  │   ├── Salsa
  │   ├── Bachata
  │   ├── Cha-cha
  │   └── Rumba
  ├── Swing
  │   ├── Lindy Hop
  │   ├── West Coast Swing
  │   └── East Coast Swing
  └── Social
      ├── Zouk
      ├── Kizomba
      └── Argentine Tango
  ```

#### 1.3 Take Management

- **Description**: Track multiple takes of the same choreography/move
- **Acceptance Criteria**:
  - Number takes automatically (Take 1, 2, 3...)
  - Mark best take with star
  - Quick comparison view between takes
  - "Final take" marking
  - Take notes (what to fix next time)

### 2. Progress Tracking System

#### 2.1 Move Progress Tracker

- **Description**: Track improvement on specific moves
- **Acceptance Criteria**:
  - Progress stages: Learning → Drilling → Clean → Performance Ready
  - Date first attempted
  - Date mastered
  - Link tutorial source
  - Common mistakes notes
  - Side-by-side progress comparison

#### 2.2 Choreography Progress

- **Description**: Track progress on full pieces
- **Acceptance Criteria**:
  - Section breakdown (Intro, Verse 1, Chorus, etc.)
  - Percentage learned indicator
  - Section-specific status (learned, needs work, polished)
  - Performance deadline tracking
  - Formation notes (for groups)
  - Music mapping (timestamp specific sections)

#### 2.3 Before/After Compilations

- **Description**: Automatic progress video creation
- **Acceptance Criteria**:
  - Select first attempt vs current
  - Split-screen comparison
  - Time-lapse of improvement
  - Export for social media
  - Add progress text overlays

### 3. Partner/Group Dance Features

#### 3.1 Role Management

- **Description**: Organize by dance role
- **Acceptance Criteria**:
  - Tag as Leader/Follower role
  - Both roles practice tracking
  - Switch role practice videos
  - Partner identification tags
  - Solo vs partnered practice

#### 3.2 Synchronization Review

- **Description**: Tools for reviewing partner synchronization
- **Acceptance Criteria**:
  - Mark sync issues with timestamp
  - Connection points tracking
  - Formation spacing notes
  - Mirror mode for opposite role learning
  - Multiple angle grouping

#### 3.3 Competition Prep

- **Description**: Competition-specific organization
- **Acceptance Criteria**:
  - Competition/event tags
  - Costume test videos
  - Judge's feedback integration
  - Score tracking
  - Multi-dance tracking (for ballroom competitions)

### 4. Dance-Specific Tagging

#### 4.1 Quick Tag System

- **Description**: Optimized tagging for practice workflow
- **Acceptance Criteria**:
  - One-tap common tags during practice
  - Move name tags with autocomplete
  - Combo tags (multiple moves)
  - Energy level (full out, marking, half)
  - Mistake tags (footwork, timing, spacing)

#### 4.2 Choreographer Credits

- **Description**: Track choreography sources
- **Acceptance Criteria**:
  - Choreographer name field
  - Studio/class source
  - YouTube/TikTok tutorial links
  - Workshop/intensive tracking
  - Original choreography flag

### 5. Music Integration

#### 5.1 Song Tracking

- **Description**: Connect videos to music
- **Acceptance Criteria**:
  - Song title and artist
  - BPM detection/manual entry
  - Timestamp mapping
  - Speed practice (0.5x, 0.75x, 1x)
  - Music-only reference storage

#### 5.2 Count Mapping

- **Description**: Map choreography to counts
- **Acceptance Criteria**:
  - 8-count markers
  - Section timestamps
  - Count-specific notes
  - Music structure mapping

### 6. Practice Tools

#### 6.1 Mirror Mode

- **Description**: Flip videos for learning
- **Acceptance Criteria**:
  - One-tap mirror toggle
  - Save mirror preference per video
  - Side-by-side mirror comparison
  - "Learning" vs "Performance" orientation

#### 6.2 Loop Sections

- **Description**: Loop specific parts for practice
- **Acceptance Criteria**:
  - Set in/out points
  - Auto-loop playback
  - Slow-motion section review
  - Section-specific notes

#### 6.3 Practice Timer

- **Description**: Track practice time
- **Acceptance Criteria**:
  - Session timer
  - Daily/weekly practice goals
  - Style-specific time tracking
  - Rest reminder notifications

### 7. Social & Sharing

#### 7.1 Progress Reels

- **Description**: Create social media content
- **Acceptance Criteria**:
  - Auto-generate progress compilations
  - Add music overlay
  - Text/sticker overlays
  - Watermark option
  - Direct share to Instagram/TikTok

#### 7.2 Instructor Sharing

- **Description**: Share with teachers for feedback
- **Acceptance Criteria**:
  - Create shareable links
  - Feedback comment system
  - Timestamp-specific notes
  - Private sharing options

## User Interface

### Main Screen - Session View

```
┌─────────────────────────────────┐
│  DanceVault    [+New Session]   │
├─────────────────────────────────┤
│ Today's Practice - Hip Hop      │
│ 2:30pm-4:00pm | 23 videos       │
│                                  │
│ [Windmill]  [Toprock]  [6-step] │ ← Quick tags
│                                  │
│ Takes: ████████░░ 8/10 marked   │
├─────────────────────────────────┤
│ Yesterday - Choreography         │
│ "Smooth Criminal" | 12 videos   │
│ Progress: ███████░░░ 70%        │
├─────────────────────────────────┤
│ Quick Access:                   │
│ [🎯 To Work On] [⭐ Best Takes] │
│ [📈 Progress]   [🎵 By Song]    │
└─────────────────────────────────┘
```

### Video Detail - Dance Specific

```
┌─────────────────────────────────┐
│        [Video Player]            │
│     [Mirror] [0.75x] [Loop]     │
├─────────────────────────────────┤
│ Choreography: "Smooth Criminal" │
│ Section: Chorus 1                │
│ Take: 3 of 5    ⭐ Best Take    │
├─────────────────────────────────┤
│ Progress: [Learning] → [Clean]  │
│                                  │
│ Tags:                           │
│ [Michael Jackson] [Choreography]│
│ [Performance Ready] [No Mistakes]│
├─────────────────────────────────┤
│ Notes:                          │
│ "Nailed the lean! Remember to   │
│  spot on the turn at count 6"   │
├─────────────────────────────────┤
│ [Compare Takes] [Add to Reel]   │
└─────────────────────────────────┘
```

### Partner Dance View

```
┌─────────────────────────────────┐
│     Partner Practice - Salsa    │
├─────────────────────────────────┤
│ Partner: Sarah                  │
│ Role: [Leader] Follower         │
│                                  │
│ [Video: Front View]              │
│ Also recorded: Side, Close-up   │
├─────────────────────────────────┤
│ Sync Issues:                    │
│ • 0:23 - Cross body lead timing │
│ • 0:45 - Hand connection lost   │
├─────────────────────────────────┤
│ [Solo Practice] [Both Roles]    │
└─────────────────────────────────┘
```

## Database Schema

```sql
-- Core dance-specific tables
practice_sessions (
  id INTEGER PRIMARY KEY,
  date INTEGER NOT NULL,
  start_time INTEGER,
  end_time INTEGER,
  style TEXT,
  goals TEXT,
  notes TEXT,
  location TEXT,
  energy_level TEXT CHECK(energy_level IN ('full_out', 'marking', 'light'))
)

videos (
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
  FOREIGN KEY (session_id) REFERENCES practice_sessions(id)
)

choreographies (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  choreographer TEXT,
  song_title TEXT,
  song_artist TEXT,
  bpm INTEGER,
  style TEXT,
  difficulty TEXT CHECK(difficulty IN ('beginner', 'intermediate', 'advanced', 'pro')),
  source TEXT, -- YouTube link, class name, etc
  total_sections INTEGER,
  learned_sections INTEGER,
  performance_date INTEGER,
  competition_name TEXT
)

video_choreography (
  video_id TEXT,
  choreography_id INTEGER,
  section TEXT, -- 'intro', 'verse1', 'chorus', etc
  section_status TEXT CHECK(section_status IN ('learning', 'drilling', 'clean', 'performance_ready')),
  PRIMARY KEY (video_id, choreography_id)
)

moves (
  id INTEGER PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  style TEXT,
  difficulty TEXT,
  category TEXT, -- 'power_move', 'footwork', 'freeze', etc
  first_attempted INTEGER,
  date_mastered INTEGER,
  tutorial_link TEXT
)

video_moves (
  video_id TEXT,
  move_id INTEGER,
  status TEXT CHECK(status IN ('attempting', 'improving', 'clean', 'teaching')),
  PRIMARY KEY (video_id, move_id)
)

dance_tags (
  id INTEGER PRIMARY KEY,
  name TEXT UNIQUE,
  category TEXT CHECK(category IN ('style', 'move', 'music', 'choreo', 'mistake', 'progress', 'event'))
)

progress_tracking (
  id INTEGER PRIMARY KEY,
  type TEXT CHECK(type IN ('move', 'choreography', 'style')),
  item_id INTEGER, -- References move_id or choreography_id
  video_id TEXT,
  recorded_date INTEGER,
  progress_stage TEXT,
  notes TEXT
)

sync_issues (
  id INTEGER PRIMARY KEY,
  video_id TEXT,
  timestamp REAL,
  issue_type TEXT CHECK(issue_type IN ('timing', 'spacing', 'connection', 'formation')),
  description TEXT,
  FOREIGN KEY (video_id) REFERENCES videos(id)
)
```

## Technical Stack

```javascript
{
  // Core (same as before)
  "framework": "React Native 0.73+",
  "language": "JavaScript/TypeScript",
  "navigation": "@react-navigation/native v6",

  // Dance-Specific Additions
  "videoComparison": "react-native-video-compare", // Side-by-side playback
  "musicAnalysis": "react-native-audio-toolkit", // BPM detection
  "videoExport": "react-native-video-editor", // Creating compilations

  // Storage
  "database": "react-native-sqlite-storage",
  "videoCache": "react-native-fast-image",

  // Sharing
  "socialShare": "react-native-share",
  "deepLinking": "react-native-branch", // Share specific videos
}
```

## Development Phases

### Phase 1: Core Dance Features (Weeks 1-4)

- [ ] Session-based video organization
- [ ] Basic dance style categories
- [ ] Take numbering and best take marking
- [ ] Simple progress tracking (learning → clean)
- [ ] Mirror mode for videos

### Phase 2: Advanced Organization (Weeks 5-8)

- [ ] Choreography tracking with sections
- [ ] Move-specific organization
- [ ] Partner dance features (role tracking)
- [ ] Music integration (song tracking)
- [ ] Practice timer and goals

### Phase 3: Progress & Sharing (Weeks 9-10)

- [ ] Before/after comparisons
- [ ] Progress compilation generation
- [ ] Social media export
- [ ] Instructor sharing features
- [ ] Competition prep tools

### Phase 4: Polish & Launch (Weeks 11-12)

- [ ] Performance optimizations
- [ ] Onboarding for different dance styles
- [ ] Dance-specific templates
- [ ] App store preparation

## Success Metrics

### Launch Goals

- 1,000 dancers in first month
- Average 50+ videos organized per user
- 70% weekly retention rate
- 4.5+ app store rating

### Engagement Metrics

- Daily active practice sessions logged
- Average 3+ choreographies tracked per user
- 5+ progress videos shared per user
- 80% of users use mirror mode feature

## Marketing Strategy

### Target Communities

1. **TikTok Dance Community**
   - Progress video features appeal to content creators
   - Partner with dance influencers

2. **Dance Studios**
   - Instructor tools for student tracking
   - Bulk licenses for studios

3. **Competition Dancers**
   - Competition prep features
   - Partner with competition organizers

4. **Online Dance Classes**
   - Tutorial organization features
   - Partner with online instructors (STEEZY, CLI Studios)

### App Store Positioning

**Name**: DanceVault - Dance Video Organizer

**Tagline**: "Organize Your Dance Journey"

**Keywords**: dance video organizer, dance practice tracker, choreography manager, dance progress, ballet organizer, hip hop practice

**Key Features to Highlight**:

- 📹 Organize practice videos by session
- 🔄 Mirror mode for learning
- 📈 Track choreography progress
- 👯 Partner dance tools
- 🎯 Mark best takes instantly
- 🎵 Connect videos to music
- 📱 Create progress reels

## Monetization Strategy

### Freemium Model

**Free Tier**:

- 3 active choreographies
- Basic tagging
- 30-day video history
- 5 progress compilations/month

**Pro Tier ($4.99/month)**:

- Unlimited choreographies
- Advanced progress tracking
- Unlimited history
- Unlimited exports
- Instructor sharing tools
- Competition prep features

**Studio Tier ($19.99/month)**:

- Multiple dancer profiles
- Student progress tracking
- Class organization
- Bulk exports

## Future Enhancements

### Version 2.0

- AI move detection
- Automatic sync issue detection
- Formation visualization for groups
- Music beat mapping
- Virtual practice partner (shadow overlay)

### Version 3.0

- Community features (share choreographies)
- Virtual battles/competitions
- Online coaching integration
- AR formation practice

---

**Document Version**: 1.0 - Dance Specific
**Last Updated**: Current Date  
**Status**: Ready for Development  
**Owner**: DanceVault Team

This PRD is specifically optimized for dancers' needs, addressing both solo and partner dance requirements with features that no generic video organizer offers.
