import { AvatarUploader } from "@/components/forms/avatar-uploader";
import TypographyH1 from "@/components/ui/typography/typography-h1";
import React from "react";

const SettingsPage = () => {
  return (
    <div>
      <TypographyH1>Settings</TypographyH1>
      <AvatarUploader />
    </div>
  );
};

export default SettingsPage;
