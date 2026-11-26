import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateProfile, changePassword } from "@/store/slice/authSlice";
import type { RootState } from "@/store";

export default function Profile() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state: RootState) => state.auth);

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    location: user?.location || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleProfileUpdate = async () => {
    if (!user?.id) return;
    try {
      const resultAction = await dispatch(updateProfile({
        id: user.id,
        name: profileData.name,
        phone: profileData.phone,
        location: profileData.location
      }));
      if (updateProfile.fulfilled.match(resultAction)) {
        alert("Profile updated successfully!");
      } else {
        alert(resultAction.payload || "Failed to update profile");
      }
    } catch (err) {
      alert("Something went wrong.");
    }
  };

  const handlePasswordUpdate = async () => {
    if (!user?.id) return;
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    try {
      const resultAction = await dispatch(changePassword({
        id: user.id,
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      }));
      if (changePassword.fulfilled.match(resultAction)) {
        alert("Password updated successfully!");
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        alert(resultAction.payload || "Failed to update password");
      }
    } catch (err) {
      alert("Something went wrong.");
    }
  };

  if (!user) {
    return <div className="p-8">Loading profile...</div>;
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col md:flex-row gap-6 p-8 bg-gradient-to-br from-green-50 via-white to-green-100">
      <Card className="w-full md:w-1/3 h-fit rounded-2xl shadow-xl">
        <CardHeader className="flex flex-col items-center gap-2">
          <Avatar className="w-24 h-24 border-4 border-green-200 shadow">
            <AvatarImage src={`https://ui-avatars.com/api/?name=${user.name.replace(" ", "+")}&background=22c55e&color=fff&size=128`} alt={user.name} />
            <AvatarFallback>{user.name[0]?.toUpperCase()}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-green-700 text-2xl">
            {user.name}
          </CardTitle>
          <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200 capitalize">
            {user.role}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 text-sm text-center text-gray-600 mt-2">
            <p>{user.email}</p>
            {user.phone && <p>{user.phone}</p>}
            {user.location && <p>{user.location}</p>}
          </div>
        </CardContent>
      </Card>

      <Card className="w-full md:w-2/3 shadow-xl rounded-2xl border-none">
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
          <CardDescription>Manage your profile and security credentials.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="profile">Profile Details</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
            
            <TabsContent value="profile">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={user.email} disabled className="bg-gray-100 text-gray-500" />
                  <p className="text-xs text-gray-400">Email cannot be changed.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} placeholder="+91 9876543210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" value={profileData.location} onChange={(e) => setProfileData({...profileData, location: e.target.value})} placeholder="Punjab, India" />
                </div>
                <Button className="mt-4" onClick={handleProfileUpdate}>Save Changes</Button>
              </div>
            </TabsContent>
            
            <TabsContent value="security">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} />
                </div>
                <Button className="mt-4" onClick={handlePasswordUpdate}>Update Password</Button>
              </div>
            </TabsContent>

          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
