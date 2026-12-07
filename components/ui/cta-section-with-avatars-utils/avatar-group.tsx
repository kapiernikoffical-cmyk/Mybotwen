import { cn } from "@/lib/utils";

interface Avatar {
  imageUrl: string;
  name: string;
}

export function AvatarGroup({
  avatarUrls,
  className,
}: {
  avatarUrls: Avatar[];
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center -space-x-3", className)}>
      {avatarUrls.map((avatar) => (
        <img
          key={avatar.name}
          src={avatar.imageUrl}
          alt={avatar.name}
          title={avatar.name}
          className="size-11 rounded-full border-2 border-background object-cover object-[center_22%]"
        />
      ))}
    </div>
  );
}
