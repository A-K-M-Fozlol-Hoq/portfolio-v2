import { profile, ventures } from "@/data/site";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="container-page flex flex-col gap-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          © {currentYear} {profile.name}
        </p>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {ventures.map((venture) => (
            <li key={venture.id}>
              <a
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {venture.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="transition-colors hover:text-foreground">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
