import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface UserAvatarProps {
  src?: string
  alt?: string
  fallback: string
  badge?: string
  className?: string
}

export function UserAvatar({
  src,
  alt,
  fallback,
  badge,
  className,
}: UserAvatarProps) {
  return (
    <div className={cn('relative inline-block', className)}>
      <Avatar>
        {src && <AvatarImage src={src} alt={alt} />}
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
      {badge && (
        <Badge
          variant="secondary"
          className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full p-0 text-[10px]"
        >
          {badge}
        </Badge>
      )}
    </div>
  )
}
