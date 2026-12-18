// A tiny page router using the part of the address after "#", e.g. #/components/button.
// Hash links work on GitHub Pages without any server setup.
import * as React from "react";

const read = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return "/";
  // Old one-page links like #button still open the component page.
  return h.startsWith("/") ? h : `/components/${h}`;
};

export function useRoute() {
  const [path, setPath] = React.useState(read);
  React.useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return path;
}

export const href = (path: string) => `#${path}`;
