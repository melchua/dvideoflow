import type { Paths } from '@/navigation/paths';
import type { StackScreenProps } from '@react-navigation/stack';

export type RootScreenProps<
  S extends keyof RootStackParamList = keyof RootStackParamList,
> = StackScreenProps<RootStackParamList, S>;

export type RootStackParamList = {
  [Paths.Startup]: undefined;
  [Paths.Home]: undefined;
  [Paths.SessionDetail]: { sessionId: number };
  [Paths.VideoPlayer]: { videoId: string; sessionId?: number };
  [Paths.ImportVideo]: undefined;
  [Paths.Example]: undefined;
};
