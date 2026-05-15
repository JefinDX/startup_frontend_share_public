import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const HomePageLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow h-32">
        <div className="container mx-auto">{children}</div>
      </main>
    </div>
  );
};

export default HomePageLayout;
