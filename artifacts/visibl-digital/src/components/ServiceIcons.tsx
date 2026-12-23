import type { SVGProps } from 'react';

type ServiceIconProps = SVGProps<SVGSVGElement>;

export function SocialMediaIcon(props: ServiceIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 4C9.5 4 7.2 4.8 5.5 6M18.5 6C16.8 4.8 14.5 4 12 4M21 9C18.6 7 15.4 6 12 6C8.6 6 5.4 7 3 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M7.5 13C7.5 11.067 9.067 9.5 11 9.5H13C14.933 9.5 16.5 11.067 16.5 13C16.5 14.933 14.933 16.5 13 16.5H11C9.6 16.5 8.4 15.65 7.85 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11 16.5V19.5L8.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function SeoCopyIcon(props: ServiceIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2"/>
      <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M7 10L14 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 13L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9 7L12 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function GoogleBusinessIcon(props: ServiceIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2Z" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 11.5L10.5 12.5L11 10.5L9.5 9H11.5L12 7L12.5 9H14.5L13 10.5L13.5 12.5L12 11.5Z" fill="currentColor"/>
    </svg>
  );
}
