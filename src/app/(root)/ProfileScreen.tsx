import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../../components/Header';
import BrickButton from '../../../components/BrickButton';
import { PRIMARY_ORANGE, BRICK_COLORS } from '../../../utils/colors';

// Brick Avatar Component
const BrickAvatar = ({ initials }: { initials: string }) => (
  <View style={styles.avatarContainer}>
    {/* Studs */}
    <View style={styles.avatarStuds}>
      <View style={styles.avatarStud} />
      <View style={styles.avatarStud} />
    </View>
    {/* Body */}
    <View style={styles.avatarBody}>
      <Text style={styles.avatarInitials}>{initials}</Text>
    </View>
    {/* Shadow */}
    <View style={styles.avatarShadow} />
  </View>
);

// Setting Row Component
const SettingRow = ({
  icon,
  title,
  subtitle,
  onPress,
  rightElement,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
}) => (
  <TouchableOpacity
    style={styles.settingRow}
    onPress={onPress}
    disabled={!onPress}
  >
    <View style={styles.settingIcon}>
      <Text style={styles.settingIconText}>{icon}</Text>
    </View>
    <View style={styles.settingContent}>
      <Text style={styles.settingTitle}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {rightElement || (
      onPress && <Text style={styles.settingArrow}>→</Text>
    )}
  </TouchableOpacity>
);

// Stats Card Component
const StatsCard = ({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) => (
  <View style={styles.statsCard}>
    <View style={[styles.statsStuds, { backgroundColor: color }]}>
      <View style={styles.statsStud} />
    </View>
    <View style={[styles.statsBody, { backgroundColor: color }]}>
      <Text style={styles.statsValue}>{value}</Text>
      <Text style={styles.statsLabel}>{label}</Text>
    </View>
  </View>
);

export const ProfileScreen: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [widgetEnabled, setWidgetEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        showLogo={false}
        rightAction={{ icon: '⚙️', onPress: () => {} }}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <BrickAvatar initials="BT" />
          <Text style={styles.userName}>BrickTrends User</Text>
          <Text style={styles.userEmail}>user@bricktrends.app</Text>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatsCard
            value="47"
            label="Trends Followed"
            color={BRICK_COLORS.blue}
          />
          <StatsCard
            value="12"
            label="Days Streak"
            color={BRICK_COLORS.orange}
          />
          <StatsCard
            value="156"
            label="Bricks Collected"
            color={BRICK_COLORS.green}
          />
        </View>

        {/* Achievements Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsRow}>
            <View style={styles.achievement}>
              <Text style={styles.achievementIcon}>🏆</Text>
              <Text style={styles.achievementLabel}>Trend Spotter</Text>
            </View>
            <View style={styles.achievement}>
              <Text style={styles.achievementIcon}>🔥</Text>
              <Text style={styles.achievementLabel}>7-Day Streak</Text>
            </View>
            <View style={[styles.achievement, styles.achievementLocked]}>
              <Text style={styles.achievementIcon}>🌟</Text>
              <Text style={styles.achievementLabel}>Top Builder</Text>
            </View>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsCard}>
            <SettingRow
              icon="🔔"
              title="Notifications"
              subtitle="Get alerts for trending topics"
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: '#E5E7EB', true: '#FDBA74' }}
                  thumbColor={notificationsEnabled ? PRIMARY_ORANGE : '#F3F4F6'}
                />
              }
            />
            <SettingRow
              icon="📱"
              title="iOS Widget"
              subtitle="Show trends on home screen"
              rightElement={
                <Switch
                  value={widgetEnabled}
                  onValueChange={setWidgetEnabled}
                  trackColor={{ false: '#E5E7EB', true: '#FDBA74' }}
                  thumbColor={widgetEnabled ? PRIMARY_ORANGE : '#F3F4F6'}
                />
              }
            />
            <SettingRow
              icon="🌙"
              title="Dark Mode"
              subtitle="Switch to dark theme"
              rightElement={
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: '#E5E7EB', true: '#FDBA74' }}
                  thumbColor={darkMode ? PRIMARY_ORANGE : '#F3F4F6'}
                />
              }
            />
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsCard}>
            <SettingRow
              icon="🧱"
              title="My Categories"
              subtitle="Manage followed categories"
              onPress={() => {}}
            />
            <SettingRow
              icon="⭐"
              title="Saved Trends"
              subtitle="View bookmarked trends"
              onPress={() => {}}
            />
            <SettingRow
              icon="📊"
              title="Analytics"
              subtitle="Your trend insights"
              onPress={() => {}}
            />
            <SettingRow
              icon="🔒"
              title="Privacy"
              subtitle="Manage your data"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.settingsCard}>
            <SettingRow
              icon="❓"
              title="Help Center"
              onPress={() => {}}
            />
            <SettingRow
              icon="💬"
              title="Send Feedback"
              onPress={() => {}}
            />
            <SettingRow
              icon="⭐"
              title="Rate the App"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.signOutSection}>
          <BrickButton
            title="Sign Out"
            onPress={() => {}}
            variant="outline"
            color="red"
            fullWidth
          />
        </View>

        {/* Version */}
        <Text style={styles.version}>BrickTrends v1.0.0</Text>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarStuds: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: PRIMARY_ORANGE,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  avatarStud: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EA580C',
  },
  avatarBody: {
    width: 80,
    height: 60,
    backgroundColor: PRIMARY_ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  avatarShadow: {
    width: 80,
    height: 6,
    backgroundColor: '#EA580C',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  editButton: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#FFF7ED',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_ORANGE,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
    gap: 12,
  },
  statsCard: {
    flex: 1,
    alignItems: 'center',
  },
  statsStuds: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  statsStud: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  statsBody: {
    width: '100%',
    padding: 12,
    alignItems: 'center',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  statsValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  statsLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  achievementsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  achievement: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  achievementLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textAlign: 'center',
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingIconText: {
    fontSize: 18,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  signOutSection: {
    paddingHorizontal: 16,
    marginTop: 32,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 24,
  },
  bottomPadding: {
    height: 100,
  },
});

export default ProfileScreen;
