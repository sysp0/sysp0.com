import { PathBar } from "./PathBar";

type Props = { path: string; title: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode };

/** The top of every inner page: its path, its title, one short introduction and sometimes a picture beside them. */
export function PageHead({ path, title, children, aside }: Props) {
  return (
    <header className={`page-head ${aside ? "page-head-split" : ""}`}>
      <PathBar path={path} />
      <div className="page-head-text">
        <h1 className="display display-page">{title}</h1>
        {children}
      </div>
      {aside}
    </header>
  );
}
