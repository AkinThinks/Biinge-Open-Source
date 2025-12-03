import { Theme, useMediaQuery } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

const usePagePadding = () => {
  const [width, setWidth] = useState("188px");

  const [isSm] = useMediaQuery(`(max-width: 30em)`);
  const [isMd] = useMediaQuery(`(max-width: 64em)`);
  const [isLg] = useMediaQuery(`(max-width: 75em)`);

  useEffect(() => {
    let newPadding = "188px";

    if (isSm) newPadding = "32px";
    else if (isMd) newPadding = "150px";
    else if (isLg) newPadding = "188px";
    else newPadding = "200px";

    setWidth(newPadding);
  }, [isSm, isMd, isLg]);

  return width;
};

export default usePagePadding;
