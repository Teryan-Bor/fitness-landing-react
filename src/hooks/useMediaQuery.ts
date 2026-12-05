import React, {useState, useEffect} from 'react'

type Props = {}

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    console.log(query, "=> query");
    
    setMatches(media.matches);

    const listener = () => setMatches(media.matches);

    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener)
  }, [query]);

  return matches;
}

export default useMediaQuery