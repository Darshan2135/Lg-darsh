import { useState } from "react";

import EditProfilePage from "./pages/EditProfilePage/EditProfilePage";

import type { ProfileFormValues } from "./components/organisms/EditorFormBuilder/EditorFormBuilder";

function App() {
  // Initial profile data
  const [profileData, setProfileData] = useState<ProfileFormValues>({
    firstName: "Darshan",
    lastName: "Sutagatti",
    email: "darshan@example.com",
    mobilePhone: "+91987**43210",
  });

  // Controls success toast visibility
  const [showSuccess, setShowSuccess] = useState(false);

  // Called after confirming Save in the dialog
  const handleSave = (updatedValues: ProfileFormValues) => {
    // Store updated profile data
    setProfileData(updatedValues);

    // Print updated data in browser console
    console.log("Profile Saved Successfully!");
    console.log("Updated Profile Data:", updatedValues);

    // Show success toast
    setShowSuccess(true);
  };

  // Cancel action
  const handleCancel = () => {
    setShowSuccess(false);
  };

  // Close success toast
  const handleDismissSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <EditProfilePage
      profileData={profileData}
      showSuccess={showSuccess}
      onSave={handleSave}
      onCancel={handleCancel}
      onDismissSuccess={handleDismissSuccess}
    />
  );
}

export default App;
