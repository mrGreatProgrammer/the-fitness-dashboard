import React from "react";

const TypographyH1: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
      {children}
    </h1>
  );
};

export default TypographyH1;
