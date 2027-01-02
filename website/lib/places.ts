import { useEffect, useEffectEvent, useRef } from "react";

/**
 * Countries and states on the tax coverage page are opened through the address,
 * as in /tax-coverage#kenya, so a link from anywhere can open them too.
 */
export function openPlace(id: string) {
  if (location.hash === `#${id}`) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = id;
}

/**
 * Calls `onPlace` with the name after the # when the page opens and each time
 * it changes. The page should jump to the first one and glide to the others.
 */
export function usePlace(onPlace: (id: string, scroll: ScrollBehavior) => void) {
  const last = useRef("");
  const open = useEffectEvent(onPlace);

  useEffect(() => {
    const read = (scroll: ScrollBehavior) => {
      last.current = location.hash;
      if (location.hash) open(location.hash.slice(1), scroll);
    };
    const onChange = () => read("auto");
    // A page that is kept and shown again should stay where the reader left it.
    if (location.hash !== last.current) read("instant");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
}
