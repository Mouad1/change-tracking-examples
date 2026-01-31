import { DocumentChangeParser, ChangeBuilder } from "@mbmj/change-tracking";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  settings?: any;
}

class UserProfileService {
  private readonly profiles: Map<string, UserProfile> = new Map();
  private readonly changeHistory: Map<string, any[]> = new Map();

  constructor() {
    // Initialize with some sample data
    this.profiles.set("user123", {
      id: "user123",
      name: "John Doe",
      email: "john@example.com",
      settings: { theme: "light", notifications: true }
    });
  }

  async getProfile(userId: string): Promise<UserProfile> {
    const profile = this.profiles.get(userId);
    if (!profile) {
      throw new Error(`Profile not found for user ${userId}`);
    }
    return profile;
  }

  async saveProfile(userId: string, profile: UserProfile): Promise<void> {
    this.profiles.set(userId, profile);
  }

  async saveChangeHistory(userId: string, changeRecord: any): Promise<void> {
    if (!this.changeHistory.has(userId)) {
      this.changeHistory.set(userId, []);
    }
    this.changeHistory.get(userId)!.push(changeRecord);
  }

  async updateProfile(userId: string, updates: any) {
    // Fetch current profile
    const currentProfile = await this.getProfile(userId);
    
    console.log("Current profile:", currentProfile);
    console.log("Updates to apply:", updates);
    
    // Build change record
    const builder = new ChangeBuilder();
    
    if (updates.name) {
      builder.updateString("name", updates.name);
    }
    if (updates.email) {
      builder.updateString("email", updates.email);
    }
    if (updates.settings) {
      builder.updateObject("settings", updates.settings);
    }
    
    const changeRecord = builder.build({
      createdBy: userId
    });
    
    // Apply changes
    const updatedProfile = DocumentChangeParser.getCopyWithChanges(
      currentProfile,
      [changeRecord]
    );
    
    // Save to database
    await this.saveProfile(userId, updatedProfile);
    
    // Save change history for audit
    await this.saveChangeHistory(userId, changeRecord);
    
    console.log("Updated profile:", updatedProfile);
    console.log("Change record saved:", changeRecord);
    
    return updatedProfile;
  }

  getChangeHistory(userId: string): any[] {
    return this.changeHistory.get(userId) || [];
  }
}

// Usage example
async function demo() {
  const service = new UserProfileService();
  
  await service.updateProfile("user123", {
    name: "Jane Doe",
    email: "jane@example.com",
    settings: { theme: "dark", notifications: false }
  });
  
  console.log("\n=== Change History ===");
  const history = service.getChangeHistory("user123");
  console.log(JSON.stringify(history, null, 2));
}

demo().catch(console.error);
