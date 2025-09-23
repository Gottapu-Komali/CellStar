interface CookieOptions {
  path?: string;
  domain?: string;
  maxAge?: number;
  expires?: Date;
  secure?: boolean;
  sameSite?: "strict" | "lax" | "none";
  httpOnly?: boolean;
}

export const setSecureCookie = (
  name: string,
  value: string,
  options: CookieOptions = {}
) => {
  const {
    path = "/",
    maxAge,
    expires,
    secure = window.location.protocol === "https:",
    sameSite = "lax",
  } = options;

  let cookieString = `${name}=${encodeURIComponent(value)}`;
  
  if (path) cookieString += `; path=${path}`;
  if (maxAge !== undefined) cookieString += `; max-age=${maxAge}`;
  if (expires) cookieString += `; expires=${expires.toUTCString()}`;
  if (secure) cookieString += "; secure";
  if (sameSite) cookieString += `; samesite=${sameSite}`;

  document.cookie = cookieString;
};

export const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const cookieValue = parts.pop()?.split(';').shift();
    return cookieValue ? decodeURIComponent(cookieValue) : null;
  }
  return null;
};

export const deleteCookie = (name: string, path: string = "/") => {
  setSecureCookie(name, "", { 
    path, 
    maxAge: -1,
    expires: new Date(0)
  });
};
