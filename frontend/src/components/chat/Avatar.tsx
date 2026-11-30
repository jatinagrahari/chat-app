import type { FC } from "react";

interface AvatarProps {
  name: string;
  size?: "sm" | "md";
}

const sizeClasses: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "h-9 w-9 text-sm",
  md: "h-11 w-11 text-base",
};

const Avatar: FC<AvatarProps> = ({ name, size = "md" }) => {
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600 ${sizeClasses[size]}`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

export default Avatar;
