import { Platform, Alert } from 'react-native';
import { request, check, PERMISSIONS, RESULTS, PermissionStatus, Permission } from 'react-native-permissions';

export type PermissionType = 'camera' | 'microphone' | 'photoLibrary';

interface PermissionConfig {
  ios: Permission;
  android: Permission;
  title: string;
  message: string;
}

const PERMISSION_MAP: Record<PermissionType, PermissionConfig> = {
  camera: {
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA,
    title: 'Camera Permission',
    message: 'DanceVault needs camera access to record your dance practice videos.',
  },
  microphone: {
    ios: PERMISSIONS.IOS.MICROPHONE,
    android: PERMISSIONS.ANDROID.RECORD_AUDIO,
    title: 'Microphone Permission',
    message: 'DanceVault needs microphone access to record audio with your dance videos.',
  },
  photoLibrary: {
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
    android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
    title: 'Photo Library Permission',
    message: 'DanceVault needs access to your photo library to import existing dance videos.',
  },
};

class PermissionsService {
  async checkPermission(type: PermissionType): Promise<PermissionStatus> {
    const config = PERMISSION_MAP[type];
    const permission = Platform.OS === 'ios' ? config.ios : config.android;
    
    try {
      return await check(permission);
    } catch (error) {
      console.error(`Error checking ${type} permission:`, error);
      return RESULTS.UNAVAILABLE;
    }
  }

  async requestPermission(type: PermissionType): Promise<PermissionStatus> {
    const config = PERMISSION_MAP[type];
    const permission = Platform.OS === 'ios' ? config.ios : config.android;
    
    try {
      // First check if we already have permission
      const currentStatus = await this.checkPermission(type);
      
      if (currentStatus === RESULTS.GRANTED) {
        return RESULTS.GRANTED;
      }
      
      if (currentStatus === RESULTS.BLOCKED) {
        // Show alert to go to settings
        this.showSettingsAlert(config.title, config.message);
        return RESULTS.BLOCKED;
      }

      // Request permission
      const result = await request(permission);
      
      if (result === RESULTS.BLOCKED) {
        this.showSettingsAlert(config.title, config.message);
      }
      
      return result;
    } catch (error) {
      console.error(`Error requesting ${type} permission:`, error);
      return RESULTS.UNAVAILABLE;
    }
  }

  async requestMultiplePermissions(types: PermissionType[]): Promise<Record<PermissionType, PermissionStatus>> {
    const results: Record<string, PermissionStatus> = {};
    
    for (const type of types) {
      results[type] = await this.requestPermission(type);
    }
    
    return results as Record<PermissionType, PermissionStatus>;
  }

  async hasAllPermissions(types: PermissionType[]): Promise<boolean> {
    for (const type of types) {
      const status = await this.checkPermission(type);
      if (status !== RESULTS.GRANTED) {
        return false;
      }
    }
    return true;
  }

  private showSettingsAlert(title: string, message: string): void {
    Alert.alert(
      title,
      `${message} Please enable it in your device settings to continue.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Open Settings', 
          onPress: () => {
            // Could implement opening settings here
            // For now, just show the alert
          }
        },
      ]
    );
  }

  // Convenience methods for common permission scenarios
  async requestCameraPermissions(): Promise<boolean> {
    const results = await this.requestMultiplePermissions(['camera', 'microphone']);
    return results.camera === RESULTS.GRANTED && results.microphone === RESULTS.GRANTED;
  }

  async requestPhotoLibraryPermission(): Promise<boolean> {
    const result = await this.requestPermission('photoLibrary');
    return result === RESULTS.GRANTED;
  }

  async checkCameraPermissions(): Promise<boolean> {
    const cameraStatus = await this.checkPermission('camera');
    const microphoneStatus = await this.checkPermission('microphone');
    return cameraStatus === RESULTS.GRANTED && microphoneStatus === RESULTS.GRANTED;
  }

  async checkPhotoLibraryPermission(): Promise<boolean> {
    const status = await this.checkPermission('photoLibrary');
    return status === RESULTS.GRANTED;
  }
}

export const permissionsService = new PermissionsService();