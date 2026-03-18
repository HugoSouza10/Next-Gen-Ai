import Link from "next/link";

//SSG: Renderizado no servidor
type NavLinksProps = {
    onClick?: () => void;
}
export const NavLinks = ({ onClick }: NavLinksProps) => {
  return (
    <>
      <Link href="/" onClick={onClick}>
        Home
      </Link>
      <Link href="/" onClick={onClick}>
        Schedule
      </Link>
      <Link href="/" onClick={onClick}>
        Speakers
      </Link>
      <Link href="/" onClick={onClick}>
        Tickets
      </Link>
      <Link href="/" onClick={onClick}>
        Venue
      </Link>
      <Link href="/" onClick={onClick}>
        Sponsors
      </Link>
    </>
  );
};
