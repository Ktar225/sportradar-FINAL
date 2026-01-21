export type UserRole = "user" | "coach" | "business" | "admin";

export interface User {
  id: string;

  firstName: string;
  lastName: string;
  email: string;

  avatarUrl?: string;

  isBusinessUser: boolean;

  // ✅ AJOUT CRUCIAL
  role: UserRole;

  goals: string[];

  badges: Badge[];

  stats: {
    completedActivities: number;
    totalHours: number;
    avgIntensity: number;
    activeStreak: number;
  };
}