"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { uploadAvatar } from "@/server/upload-avatar";

export function AvatarUploader({ currentAvatar }: { currentAvatar?: string }) {
  const [preview, setPreview] = useState(currentAvatar);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);

    const formData = new FormData();
    formData.append("avatar", file);

    startTransition(() => {
      uploadAvatar(formData)
        .then((res) => {
          if (res?.avatarUrl) {
            setPreview(res.avatarUrl);
          }
        })
        .catch((err) => console.error("Upload error:", err));
    });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {preview && (
        <Image
          src={preview}
          alt="Avatar"
          width={100}
          height={100}
          className="rounded-full"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={isPending}
      />
    </div>
  );
}
