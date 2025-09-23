import { ReactNode } from "react";

interface SecureLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

const SecureLink = ({ 
  href, 
  children, 
  className, 
  external = false, 
  disabled = false,
  onClick 
}: SecureLinkProps) => {
  const handleClick = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    
    if (onClick) {
      onClick();
    }
  };

  // Handle internal navigation links
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className={className}
        onClick={handleClick}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  // Handle external links with security attributes
  if (external) {
    return (
      <a
        href={href}
        className={className}
        onClick={handleClick}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  // Handle disabled placeholder links
  if (disabled || href === "#") {
    return (
      <span
        className={`${className} cursor-not-allowed opacity-60`}
        aria-disabled="true"
        title="Coming soon"
      >
        {children}
      </span>
    );
  }

  // Default internal link
  return (
    <a
      href={href}
      className={className}
      onClick={handleClick}
    >
      {children}
    </a>
  );
};

export default SecureLink;
