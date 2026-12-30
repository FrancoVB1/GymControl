type AvatarProps = {
  name: string
  className?: string
}

const Avatar = ({name, className = 'size-10 text-sm font-medium'}: AvatarProps) => {

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => word.charAt(0).toUpperCase())
    .join('')

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center
                  shrink-0 rounded-full
                  bg-[var(--gym-primary)]
                  text-[color:var(--gym-primary-foreground)]
                  ${className}`}
    >
        {initials}
    </div>
  )
}

export default Avatar