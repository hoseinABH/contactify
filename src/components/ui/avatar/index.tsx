// Utilities
import { composeClassNames } from '@utils';
// Types
import type { Nullable } from '@/types/common';

interface AvatarProps {
  avatar: Nullable<string>;
  username: string;
  className?: string;
}

export default function Avatar({ avatar, username, className }: AvatarProps) {
  return (
    <figure className={composeClassNames(['bg-primary/60 size-12 rounded-full', className])}>
      {avatar ? (
        <img src={avatar} alt={`${username}'s avatar`} />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-white">
          {username.charAt(0).toUpperCase()}
        </div>
      )}
    </figure>
  );
}
