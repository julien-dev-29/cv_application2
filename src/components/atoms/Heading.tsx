export const Heading = ({ level, title }: { level: number; title: string }) => {
  switch (level) {
    case 1:
      return <h1>{title}</h1>;
    case 2:
      return <h2>{title}</h2>;
    default:
      return <h1>{title}</h1>;
  }
};
